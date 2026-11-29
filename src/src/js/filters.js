export const FILTROS_INICIALES = { estado: 'Todas', especialidad: 'Todas', texto: '' };

// Quita tildes y mayúsculas: "José" -> "jose"
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function filtrarCitas(citas, { estado, especialidad, texto }) {
  const buscado = normalizar(texto);

  return citas.filter((c) =>
    (estado === 'Todas' || c.estado === estado) &&
    (especialidad === 'Todas' || c.especialidad === especialidad) &&
    (normalizar(c.paciente).includes(buscado) || normalizar(c.medico).includes(buscado))
  );
}

export function obtenerEspecialidades(citas) {
  return [...new Set(citas.map((c) => c.especialidad))].sort((a, b) => a.localeCompare(b, 'es'));
}