/** Cálculos sobre todas las citas (los filtros de la tabla no los afectan). */

/** Valores de las cuatro tarjetas KPI. */
export function calcularIndicadores(citas) {
  const contar = (estado) => citas.filter((c) => c.estado === estado).length;

  return {
    total: citas.length,
    atendidas: contar('Atendida'),
    pendientes: contar('Programada') + contar('En atención'),
    canceladas: contar('Cancelada'),
  };
}

/**
 * Citas no canceladas por especialidad,
 * de mayor a menor y alfabéticamente en caso de empate.
 */
export function contarPorEspecialidad(citas) {
  const conteo = new Map();

  citas
    .filter((c) => c.estado !== 'Cancelada')
    .forEach((c) => conteo.set(c.especialidad, (conteo.get(c.especialidad) ?? 0) + 1));

  return [...conteo]
    .map(([especialidad, cantidad]) => ({ especialidad, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad || a.especialidad.localeCompare(b.especialidad, 'es'));
}