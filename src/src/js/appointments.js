const ESTADOS_PENDIENTES = ['Programada', 'En atención'];

// Orden por hora, con las canceladas siempre al final
export function ordenarCitas(citas) {
  return [...citas].sort((a, b) => {
    const diferencia = (a.estado === 'Cancelada') - (b.estado === 'Cancelada');
    return diferencia || a.hora.localeCompare(b.hora);
  });
}

export function buscarCita(citas, id) {
  return citas.find((cita) => cita.id === id);
}

export function puedeAtenderse(cita) {
  return ESTADOS_PENDIENTES.includes(cita.estado);
}

// Actualiza la cita solo en memoria
export function marcarComoAtendida(cita) {
  if (!puedeAtenderse(cita)) return false;
  cita.estado = 'Atendida';
  return true;
}