/**
 * Iconos de identificación de pacientes.
 * El color es aleatorio, pero se conserva para cada cita durante la sesión.
 */

// Solo colores institucionales; se evitan los de estado para no confundir
const VARIANTES = [
  'bg-primario text-white',
  'bg-acento text-tinta',
  'bg-tinta text-white',
  'bg-secundario text-white',
  'bg-primario/15 text-primario',
  'bg-acento/25 text-tinta',
];

// "grande" se usa en el panel y "pequeno" en la tabla y las tarjetas
const TAMANOS = {
  grande: 'h-14 w-14 text-lg',
  pequeno: 'h-9 w-9 text-xs',
};

const asignados = new Map(); // id de la cita -> clases de color

function colorDe(id) {
  if (!asignados.has(id)) {
    asignados.set(id, VARIANTES[Math.floor(Math.random() * VARIANTES.length)]);
  }
  return asignados.get(id);
}

/** Círculo con las iniciales del paciente. */
export function crearAvatar({ id, paciente }, tamano = 'grande') {
  const iniciales = paciente.split(' ').slice(0, 2).map((parte) => parte[0]).join('');

  return `<span class="shrink-0 rounded-full bg-white p-0.5 shadow" aria-hidden="true">
    <span class="flex items-center justify-center rounded-full font-bold ${TAMANOS[tamano]} ${colorDe(id)}">${iniciales}</span>
  </span>`;
}