/**
 * Punto de entrada: guarda el estado de la sesión, conecta los módulos
 * y registra los eventos. No calcula ni dibuja directamente.
 */
import { cargarCitas } from './data.js';
import {
  ordenarCitas, buscarCita, puedeAtenderse, puedeCancelarse, marcarComoAtendida, cancelarCita,
} from './appointments.js';
import { calcularIndicadores, contarPendientesPorEspecialidad } from './statistics.js';
import { dibujarGraficoEspecialidades } from './charts.js';
import { dibujarMedicos, iniciarMedicos } from './doctors.js';
import { FILTROS_INICIALES, filtrarCitas, obtenerEspecialidades } from './filters.js';
import {
  mostrarFecha, mostrarIndicadores, mostrarEspecialidades, mostrarCitas, marcarEstadoActivo,
  mostrarDetalle, abrirPanel, cerrarPanel, abrirConfirmacion, cerrarConfirmacion,
  mostrarAviso, alternarMenu,
} from './ui.js';

const $ = (id) => document.getElementById(id);

// Estado en memoria: se pierde al recargar la página
let citas = [];
let filtros = { ...FILTROS_INICIALES };
let citaSeleccionada = null;

/** Indicadores, gráfico y médicos: todo lo que depende de los estados. */
function actualizarResumen() {
  mostrarIndicadores(calcularIndicadores(citas));
  dibujarGraficoEspecialidades(contarPendientesPorEspecialidad(citas));
  dibujarMedicos(citas);
}

/** Vuelve a pintar el listado según los filtros actuales. */
function actualizarListado() {
  mostrarCitas(ordenarCitas(filtrarCitas(citas, filtros)));
  marcarEstadoActivo(filtros.estado);
}

/** Dibuja el panel con los botones que permite el estado de la cita. */
function actualizarDetalle() {
  mostrarDetalle(citaSeleccionada, {
    atender: puedeAtenderse(citaSeleccionada),
    cancelar: puedeCancelarse(citaSeleccionada),
  });
}

/** Abre el detalle a partir de una fila o tarjeta (ambas usan data-id). */
function seleccionarCita(origen) {
  const elemento = origen.closest('[data-id]');
  if (!elemento) return;

  citaSeleccionada = buscarCita(citas, Number(elemento.dataset.id));
  actualizarDetalle();
  abrirPanel();
}

/** Refresca toda la interfaz después de cambiar un estado. */
function reflejarCambio(mensaje, tipo) {
  actualizarResumen();
  actualizarListado();
  actualizarDetalle();
  $('cerrar-detalle').focus(); // el botón usado ya no es visible
  mostrarAviso(mensaje, tipo);
}

function atenderCita() {
  if (marcarComoAtendida(citaSeleccionada)) {
    reflejarCambio('Cita marcada como atendida.', 'atendida');
  }
}

function confirmarCancelacion() {
  cerrarConfirmacion();
  if (cancelarCita(citaSeleccionada)) {
    reflejarCambio('Cita cancelada.', 'cancelada');
  }
}

function cerrarMenu() {
  alternarMenu(false);
  $('boton-menu').focus();
}

function registrarEventosFiltros() {
  // Delegación: un solo evento para todos los botones de estado
  $('filtros-estado').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-estado]');
    if (!boton) return;
    filtros.estado = boton.dataset.estado;
    actualizarListado();
  });

  $('filtro-especialidad').addEventListener('change', (e) => {
    filtros.especialidad = e.target.value;
    actualizarListado();
  });

  $('busqueda').addEventListener('input', (e) => {
    filtros.texto = e.target.value;
    actualizarListado();
  });

  $('limpiar-filtros').addEventListener('click', () => {
    filtros = { ...FILTROS_INICIALES };
    $('busqueda').value = filtros.texto;
    $('filtro-especialidad').value = filtros.especialidad;
    actualizarListado();
    $('busqueda').focus();
  });
}

function registrarEventosDetalle() {
  $('cuerpo-tabla').addEventListener('click', (e) => seleccionarCita(e.target));
  // Las tarjetas son <button>: Enter ya genera un clic
  $('lista-tarjetas').addEventListener('click', (e) => seleccionarCita(e.target));

  // Las filas no son botones, por eso Enter se maneja aparte
  $('cuerpo-tabla').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    seleccionarCita(e.target);
  });

  $('cerrar-detalle').addEventListener('click', cerrarPanel);
  $('boton-atender').addEventListener('click', atenderCita);

  // Cancelación en dos pasos
  $('boton-cancelar').addEventListener('click', () => abrirConfirmacion(citaSeleccionada));
  $('volver-cancelacion').addEventListener('click', cerrarConfirmacion);
  $('confirmar-si').addEventListener('click', confirmarCancelacion);
  $('confirmar-cancelacion').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) cerrarConfirmacion();
  });

  // Un clic en el fondo oscuro tiene como destino el propio <dialog>
  $('panel-detalle').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) cerrarPanel();
  });

  // Devuelve el foco a la fila o tarjeta visible; si ya no está, al buscador
  $('panel-detalle').addEventListener('close', () => {
    const coincidencias = [...document.querySelectorAll(`[data-id="${citaSeleccionada.id}"]`)];
    const visible = coincidencias.find((el) => el.offsetParent !== null);
    (visible ?? $('busqueda')).focus();
  });
}

function registrarEventosMenu() {
  $('boton-menu').addEventListener('click', () => alternarMenu(true));
  $('cerrar-menu').addEventListener('click', cerrarMenu);
  $('fondo-menu').addEventListener('click', cerrarMenu);

  const menuAbierto = () => $('boton-menu').getAttribute('aria-expanded') === 'true';

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuAbierto()) cerrarMenu();
  });

  $('barra-lateral').addEventListener('click', (e) => {
    const enlace = e.target.closest('a');
    if (!enlace) return;
    if (enlace.hasAttribute('data-sin-destino')) e.preventDefault();
    else if (menuAbierto()) cerrarMenu();
  });

  // Si la pantalla crece con el menú abierto, se restablece la página
  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches) alternarMenu(false);
  });
}

/** Arranque de la aplicación. */
async function iniciar() {
  mostrarFecha();
  registrarEventosMenu();

  try {
    citas = await cargarCitas();
    iniciarMedicos();
    actualizarResumen();
    mostrarEspecialidades(obtenerEspecialidades(citas));
    registrarEventosFiltros();
    registrarEventosDetalle();
    actualizarListado();
  } catch (error) {
    console.error(error);
    $('mensaje-error').textContent = 'No fue posible cargar las citas.';
    $('mensaje-error').hidden = false;
  }
}

iniciar();