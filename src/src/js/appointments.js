/** Reglas de negocio de las citas. */

// Estados desde los que una cita puede marcarse como atendida
const ESTADOS_PENDIENTES = ['Programada', 'En atención'];

/** Devuelve una copia ordenada por hora, con las canceladas al final. */
export function ordenarCitas(citas) {
  return [...citas].sort((a, b) => {
    const diferencia = (a.estado === 'Cancelada') - (b.estado === 'Cancelada');
    return diferencia || a.hora.localeCompare(b.hora); // formato HH:mm
  });
}

export function buscarCita(citas, id) {
  return citas.find((cita) => cita.id === id);
}

export function puedeAtenderse(cita) {
  return ESTADOS_PENDIENTES.includes(cita.estado);
}

/** Solo se cancela lo que aún no ha empezado. */
export function puedeCancelarse(cita) {
  return cita.estado === 'Programada';
}

/** Cambia el estado solo en memoria. Devuelve false si no es válido. */
export function marcarComoAtendida(cita) {
  if (!puedeAtenderse(cita)) return false;
  cita.estado = 'Atendida';
  return true;
}

/** Cambia el estado solo en memoria. Devuelve false si no es válido. */
export function cancelarCita(cita) {
  if (!puedeCancelarse(cita)) return false;
  cita.estado = 'Cancelada';
  return true;
}