/** Filtros combinables y búsqueda. */

// Valores a los que regresa "Limpiar filtros"
export const FILTROS_INICIALES = { estado: 'Todas', especialidad: 'Todas', texto: '' };

// NFD separa letra y tilde para poder eliminarla: "José" -> "jose"
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/** Una cita debe cumplir a la vez estado, especialidad y texto. */
export function filtrarCitas(citas, { estado, especialidad, texto }) {
  const buscado = normalizar(texto);

  return citas.filter((c) =>
    (estado === 'Todas' || c.estado === estado) &&
    (especialidad === 'Todas' || c.especialidad === especialidad) &&
    (normalizar(c.paciente).includes(buscado) || normalizar(c.medico).includes(buscado))
  );
}

/** Especialidades sin repetir y en orden alfabético. */
export function obtenerEspecialidades(citas) {
  return [...new Set(citas.map((c) => c.especialidad))].sort((a, b) => a.localeCompare(b, 'es'));
}