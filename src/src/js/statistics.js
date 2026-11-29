/** Cálculos sobre todas las citas (los filtros de la tabla no los afectan). */
import { puedeAtenderse } from './appointments.js';

/** Valores de las cuatro tarjetas KPI. */
export function calcularIndicadores(citas) {
  const contar = (estado) => citas.filter((c) => c.estado === estado).length;

  return {
    total: citas.length,
    atendidas: contar('Atendida'),
    pendientes: citas.filter(puedeAtenderse).length,
    canceladas: contar('Cancelada'),
  };
}

/**
 * Citas pendientes (Programada y En atención) por especialidad,
 * de mayor a menor y alfabéticamente en caso de empate.
 */
export function contarPendientesPorEspecialidad(citas) {
  const conteo = new Map();

  citas
    .filter(puedeAtenderse)
    .forEach((c) => conteo.set(c.especialidad, (conteo.get(c.especialidad) ?? 0) + 1));

  return [...conteo]
    .map(([especialidad, cantidad]) => ({ especialidad, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad || a.especialidad.localeCompare(b.especialidad, 'es'));
}