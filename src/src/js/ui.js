/**
 * Manipulación de la interfaz. Recibe datos ya procesados y los dibuja.
 * Nota: se usa innerHTML porque los datos son locales y controlados;
 * con datos externos habría que escaparlos.
 */
import { crearAvatar } from './avatars.js';

const $ = (id) => document.getElementById(id);

// Para agregar un estado nuevo, defina aquí sus colores
const ESTILOS_ESTADO = {
  'Programada': { fondo: 'bg-programada/10', punto: 'bg-programada', borde: 'border-l-programada' },
  'En atención': { fondo: 'bg-atencion/10', punto: 'bg-atencion', borde: 'border-l-atencion' },
  'Atendida': { fondo: 'bg-atendida/10', punto: 'bg-atendida', borde: 'border-l-atendida' },
  'Cancelada': { fondo: 'bg-cancelada/10', punto: 'bg-cancelada', borde: 'border-l-cancelada' },
};

const PASOS = ['Programada', 'En atención', 'Atendida'];
let temporizadorAviso;

/** Saludo según la hora y fecha en español. */
export function mostrarFecha() {
  const hoy = new Date();
  const hora = hoy.getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';

  $('saludo').textContent = `${saludo} 👋`;
  $('fecha-actual').textContent = hoy.toLocaleDateString('es-CO', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  $('fecha-actual').dateTime = hoy.toLocaleDateString('en-CA'); // AAAA-MM-DD
}

/** Abre o cierra el menú móvil. */
export function alternarMenu(abierto) {
  $('barra-lateral').classList.toggle('invisible', !abierto);
  $('barra-lateral').classList.toggle('-translate-x-full', !abierto);
  $('fondo-menu').hidden = !abierto;
  $('contenido').inert = abierto; // impide enfocar lo que queda detrás
  $('boton-menu').setAttribute('aria-expanded', abierto);
  document.body.classList.toggle('overflow-hidden', abierto);
  if (abierto) $('cerrar-menu').focus();
}

/** Etiqueta de color. El texto queda oscuro para mantener el contraste. */
function etiquetaEstado(estado) {
  const { fondo, punto } = ESTILOS_ESTADO[estado];
  return `<span class="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${fondo}">
    <span class="h-2 w-2 rounded-full ${punto}" aria-hidden="true"></span>${estado}
  </span>`;
}

/** Las claves del objeto coinciden con los id "kpi-..." del HTML. */
export function mostrarIndicadores(indicadores) {
  Object.entries(indicadores).forEach(([nombre, valor]) => {
    $(`kpi-${nombre}`).textContent = valor;
  });
}

export function mostrarEspecialidades(especialidades) {
  especialidades.forEach((nombre) => $('filtro-especialidad').add(new Option(nombre, nombre)));
}

// Las canceladas se atenúan; su texto va oscuro para que siga siendo legible
const estiloCita = (cita) => cita.estado === 'Cancelada'
  ? { opacidad: 'opacity-70', detalle: 'text-tinta' }
  : { opacidad: '', detalle: 'text-gray-600' };

/** Fila de la tabla. La franja izquierda repite el color del estado. */
function filaCita(c) {
  const { opacidad, detalle } = estiloCita(c);
  const { borde } = ESTILOS_ESTADO[c.estado];

  return `
    <tr data-id="${c.id}" tabindex="0" aria-haspopup="dialog"
      class="cursor-pointer transition-colors even:bg-fondo/60 hover:bg-acento/10 focus-visible:-outline-offset-2 ${opacidad}">
      <td class="border-l-4 px-4 py-3 ${borde}">
        <span class="rounded-lg bg-primario/10 px-2.5 py-1 font-bold text-primario">${c.hora}</span>
      </td>
      <td class="px-4 py-3">
        <div class="flex items-center gap-3">
          ${crearAvatar(c, 'pequeno')}
          <div><span class="block font-semibold">${c.paciente}</span><span class="block text-xs ${detalle}">${c.edad} años</span></div>
        </div>
      </td>
      <td class="px-4 py-3">${c.medico}</td>
      <td class="px-4 py-3">${c.especialidad}</td>
      <td class="px-4 py-3"><span class="whitespace-nowrap rounded-lg border border-gray-200 bg-white px-2 py-1 font-medium">${c.consultorio}</span></td>
      <td class="px-4 py-3">${etiquetaEstado(c.estado)}</td>
    </tr>`;
}

/** Tarjeta para móvil, con la misma información que la fila. */
function tarjetaCita(c) {
  const { opacidad, detalle } = estiloCita(c);
  const { borde } = ESTILOS_ESTADO[c.estado];

  return `
    <li>
      <button type="button" data-id="${c.id}" aria-haspopup="dialog"
        class="block w-full rounded-2xl border border-l-4 border-gray-200 bg-white p-4 text-left text-sm shadow-sm ${borde} ${opacidad}">
        <span class="mb-3 flex items-center justify-between gap-2">
          <span class="text-xl font-bold tabular-nums text-primario">${c.hora}</span>
          ${etiquetaEstado(c.estado)}
        </span>
        <span class="flex items-center gap-3">
          ${crearAvatar(c, 'pequeno')}
          <span><span class="block text-base font-semibold">${c.paciente}</span><span class="block ${detalle}">${c.edad} años</span></span>
        </span>
        <span class="mt-3 block border-t border-gray-100 pt-3 font-medium">${c.medico}</span>
        <span class="block ${detalle}">${c.especialidad} · Consultorio ${c.consultorio}</span>
      </button>
    </li>`;
}

/** Pinta tabla y tarjetas, o el mensaje de "sin resultados". */
export function mostrarCitas(citas) {
  $('cuerpo-tabla').innerHTML = citas.map(filaCita).join('');
  $('lista-tarjetas').innerHTML = citas.map(tarjetaCita).join('');

  const vacio = citas.length === 0;
  $('contenedor-resultados').hidden = vacio;
  $('sin-resultados').hidden = !vacio;
  $('conteo').textContent = `Resultados: ${citas.length}`;
}

export function marcarEstadoActivo(estado) {
  document.querySelectorAll('[data-estado]').forEach((boton) => {
    boton.setAttribute('aria-pressed', boton.dataset.estado === estado);
  });
}

/** Barra de avance de la cita dentro del panel. */
function progresoEstado(estado) {
  if (estado === 'Cancelada') {
    return `<p class="rounded-xl bg-cancelada/10 p-3 text-sm font-medium">Esta cita fue cancelada.</p>`;
  }
  const actual = PASOS.indexOf(estado);

  return `<ol class="grid grid-cols-3 gap-2 text-xs">
    ${PASOS.map((paso, i) => `
      <li ${i === actual ? 'aria-current="step"' : ''} class="${i === actual ? 'font-semibold text-tinta' : 'text-secundario'}">
        <span class="mb-2 block h-1.5 rounded-full ${i <= actual ? 'bg-acento' : 'bg-gray-200'}"></span>${paso}
      </li>`).join('')}
  </ol>`;
}

function dato(titulo, valor) {
  return `<div class="flex justify-between gap-4 py-3">
    <dt class="text-secundario">${titulo}</dt>
    <dd class="text-right font-medium">${valor}</dd>
  </div>`;
}

/** Llena el panel. "acciones" indica qué botones se muestran. */
export function mostrarDetalle(cita, { atender, cancelar }) {
  $('detalle-contenido').innerHTML = `
    <div class="flex items-center gap-4 bg-primario px-5 pb-12 pt-2 text-white">
      ${crearAvatar(cita)}
      <div>
        <h3 class="text-xl font-semibold">${cita.paciente}</h3>
        <p class="text-sm text-white/80">${cita.edad} años · Cita #${cita.id}</p>
      </div>
    </div>

    <div class="space-y-5 px-5 pb-5">
      <dl class="-mt-8 grid grid-cols-2 divide-x divide-gray-200 rounded-xl border border-gray-200 bg-white text-center tabular-nums shadow-md">
        <div class="p-3">
          <dt class="text-xs text-secundario">Hora</dt>
          <dd class="text-2xl font-bold text-primario">${cita.hora}</dd>
        </div>
        <div class="p-3">
          <dt class="text-xs text-secundario">Consultorio</dt>
          <dd class="text-2xl font-bold text-primario">${cita.consultorio}</dd>
        </div>
      </dl>

      <section aria-label="Estado de la cita" class="space-y-3">
        ${etiquetaEstado(cita.estado)}
        ${progresoEstado(cita.estado)}
      </section>

      <dl class="divide-y divide-gray-100 text-sm">
        ${dato('Médico', cita.medico)}
        ${dato('Especialidad', cita.especialidad)}
      </dl>

      <section class="rounded-r-xl border-l-4 border-acento bg-fondo p-4">
        <h4 class="text-xs font-semibold uppercase tracking-wide text-gray-600">Motivo de consulta</h4>
        <p class="mt-1 font-medium">${cita.motivo}</p>
      </section>
    </div>`;

  $('boton-atender').hidden = !atender;
  $('boton-cancelar').hidden = !cancelar;
  $('detalle-acciones').hidden = !atender && !cancelar;
  $('aviso-lector').textContent = '';
}

export function abrirPanel() {
  $('panel-detalle').showModal();
}

export function cerrarPanel() {
  $('panel-detalle').close();
}

export function abrirConfirmacion(cita) {
  $('texto-confirmar').textContent = `${cita.paciente}, ${cita.hora} con ${cita.medico}.`;
  $('confirmar-cancelacion').showModal();
}

export function cerrarConfirmacion() {
  $('confirmar-cancelacion').close();
}

/** Muestra un aviso durante 3 segundos. tipo: "atendida" o "cancelada". */
export function mostrarAviso(mensaje, tipo) {
  const aviso = $('aviso');
  clearTimeout(temporizadorAviso);

  // Se reabre para quedar por encima del panel
  if (aviso.matches(':popover-open')) aviso.hidePopover();
  aviso.classList.toggle('border-l-atendida', tipo === 'atendida');
  aviso.classList.toggle('border-l-cancelada', tipo === 'cancelada');
  $('aviso-texto').textContent = mensaje;
  aviso.showPopover();
  $('aviso-lector').textContent = mensaje;

  temporizadorAviso = setTimeout(() => aviso.hidePopover(), 3000);
}