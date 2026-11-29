// Orden por hora, con las canceladas siempre al final
export function ordenarCitas(citas) {
  return [...citas].sort((a, b) => {
    const diferencia = (a.estado === 'Cancelada') - (b.estado === 'Cancelada');
    return diferencia || a.hora.localeCompare(b.hora);
  });
}