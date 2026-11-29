/** Cálculo de indicadores a partir de todas las citas (sin filtros). */
export function calcularIndicadores(citas) {
  const contar = (estado) => citas.filter((c) => c.estado === estado).length;

  return {
    total: citas.length,
    atendidas: contar('Atendida'),
    pendientes: contar('Programada') + contar('En atención'),
    canceladas: contar('Cancelada'),
  };
}