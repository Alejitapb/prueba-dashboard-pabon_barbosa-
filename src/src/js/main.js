import { cargarCitas } from './data.js';
import { ordenarCitas, buscarCita, puedeAtenderse, marcarComoAtendida } from './appointments.js';
import { calcularIndicadores } from './statistics.js';
import { FILTROS_INICIALES, filtrarCitas, obtenerEspecialidades } from './filters.js';
import {
  mostrarIndicadores, mostrarEspecialidades, mostrarCitas, marcarEstadoActivo,
  mostrarDetalle, abrirPanel, cerrarPanel, mostrarAviso,
} from './ui.js';

const $ = (id) => document.getElementById(id);
let citas = [];
let filtros = { ...FILTROS_INICIALES };
let citaSeleccionada = null;

function actualizarTabla() {
  mostrarCitas(ordenarCitas(filtrarCitas(citas, filtros)));
  marcarEstadoActivo(filtros.estado);
}

function seleccionarCita(elemento) {
  const fila = elemento.closest('tr[data-id]');
  if (!fila) return;

  citaSeleccionada = buscarCita(citas, Number(fila.dataset.id));
  mostrarDetalle(citaSeleccionada, puedeAtenderse(citaSeleccionada));
  abrirPanel();
}

function atenderCita() {
  if (!marcarComoAtendida(citaSeleccionada)) return;

  mostrarIndicadores(calcularIndicadores(citas));
  actualizarTabla();
  mostrarDetalle(citaSeleccionada, false);
  $('cerrar-detalle').focus();
  mostrarAviso();
}

function registrarEventosFiltros() {
  $('filtros-estado').addEventListener('click', (e) => {
    const boton = e.target.closest('[data-estado]');
    if (!boton) return;
    filtros.estado = boton.dataset.estado;
    actualizarTabla();
  });

  $('filtro-especialidad').addEventListener('change', (e) => {
    filtros.especialidad = e.target.value;
    actualizarTabla();
  });

  $('busqueda').addEventListener('input', (e) => {
    filtros.texto = e.target.value;
    actualizarTabla();
  });

  $('limpiar-filtros').addEventListener('click', () => {
    filtros = { ...FILTROS_INICIALES };
    $('busqueda').value = filtros.texto;
    $('filtro-especialidad').value = filtros.especialidad;
    actualizarTabla();
    $('busqueda').focus();
  });
}

function registrarEventosDetalle() {
  $('cuerpo-tabla').addEventListener('click', (e) => seleccionarCita(e.target));

  $('cuerpo-tabla').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    seleccionarCita(e.target);
  });

  $('cerrar-detalle').addEventListener('click', cerrarPanel);
  $('boton-atender').addEventListener('click', atenderCita);

  // Un clic sobre el fondo oscuro tiene como destino el propio <dialog>
  $('panel-detalle').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) cerrarPanel();
  });

  // Devuelve el foco a la fila, o al buscador si el filtro ya la oculta
  $('panel-detalle').addEventListener('close', () => {
    const fila = document.querySelector(`tr[data-id="${citaSeleccionada.id}"]`);
    (fila ?? $('busqueda')).focus();
  });
}

async function iniciar() {
  try {
    citas = await cargarCitas();
    mostrarIndicadores(calcularIndicadores(citas));
    mostrarEspecialidades(obtenerEspecialidades(citas));
    registrarEventosFiltros();
    registrarEventosDetalle();
    actualizarTabla();
  } catch (error) {
    console.error(error);
    $('mensaje-error').textContent = 'No fue posible cargar las citas.';
    $('mensaje-error').hidden = false;
  }
}

iniciar();