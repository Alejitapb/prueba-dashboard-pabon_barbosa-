/**
 * Iconos de identificación de pacientes.
 * El color es aleatorio, pero se conserva para cada cita durante la sesión.
 */

// Solo colores institucionales; se evitan rojo, verde, etc. para no confundir con estados
const VARIANTES = [
  'bg-primario text-white',
  'bg-acento text-tinta',
  'bg-tinta text-white',
  'bg-secundario text-white',
  'bg-primario/15 text-primario',
  'bg-acento/25 text-tinta',
];

const asignados = new Map(); // id de la cita -> clases de color

function colorDe(id) {
  if (!asignados.has(id)) {
    asignados.set(id, VARIANTES[Math.floor(Math.random() * VARIANTES.length)]);
  }
  return asignados.get(id);
}

/** Círculo con las iniciales. El borde blanco lo separa del fondo azul. */
export function crearAvatar({ id, paciente }) {
  const iniciales = paciente.split(' ').slice(0, 2).map((parte) => parte[0]).join('');

  return `<span class="shrink-0 rounded-full bg-white p-1 shadow-lg" aria-hidden="true">
    <span class="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ${colorDe(id)}">${iniciales}</span>
  </span>`;
}