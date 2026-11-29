import { cargarCitas } from './data.js';
import { ordenarCitas } from './appointments.js';
import { calcularIndicadores } from './statistics.js';
import { FILTROS_INICIALES, filtrarCitas, obtenerEspecialidades } from './filters.js';
import { mostrarIndicadores, mostrarEspecialidades, mostrarCitas, marcarEstadoActivo } from './ui.js';

const $ = (id) => document.getElementById(id);
let citas = [];
let filtros = { ...FILTROS_INICIALES };

function actualizarTabla() {
  mostrarCitas(ordenarCitas(filtrarCitas(citas, filtros)));
  marcarEstadoActivo(filtros.estado);
}

function registrarEventos() {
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

async function iniciar() {
  try {
    citas = await cargarCitas();
    mostrarIndicadores(calcularIndicadores(citas));
    mostrarEspecialidades(obtenerEspecialidades(citas));
    registrarEventos();
    actualizarTabla();
  } catch (error) {
    console.error(error);
    $('mensaje-error').textContent = 'No fue posible cargar las citas.';
    $('mensaje-error').hidden = false;
  }
}

iniciar();