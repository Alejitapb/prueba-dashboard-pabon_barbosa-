const $ = (id) => document.getElementById(id);

const ESTILOS_ESTADO = {
  'Programada': { fondo: 'bg-programada/10', punto: 'bg-programada' },
  'En atención': { fondo: 'bg-atencion/10', punto: 'bg-atencion' },
  'Atendida': { fondo: 'bg-atendida/10', punto: 'bg-atendida' },
  'Cancelada': { fondo: 'bg-cancelada/10', punto: 'bg-cancelada' },
};

const PASOS = ['Programada', 'En atención', 'Atendida'];
let temporizadorAviso;

function etiquetaEstado(estado) {
  const { fondo, punto } = ESTILOS_ESTADO[estado];
  return `<span class="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${fondo}">
    <span class="h-2 w-2 rounded-full ${punto}" aria-hidden="true"></span>${estado}
  </span>`;
}

export function mostrarIndicadores(indicadores) {
  Object.entries(indicadores).forEach(([nombre, valor]) => {
    $(`kpi-${nombre}`).textContent = valor;
  });
}

export function mostrarEspecialidades(especialidades) {
  especialidades.forEach((nombre) => $('filtro-especialidad').add(new Option(nombre, nombre)));
}

export function mostrarCitas(citas) {
  $('cuerpo-tabla').innerHTML = citas.map((c) => `
    <tr data-id="${c.id}" tabindex="0" aria-haspopup="dialog"
      class="cursor-pointer hover:bg-fondo focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primario ${c.estado === 'Cancelada' ? 'opacity-60' : ''}">
      <td class="p-3 font-medium">${c.hora}</td>
      <td class="p-3">${c.paciente}<span class="block text-secundario">${c.edad} años</span></td>
      <td class="p-3">${c.medico}</td>
      <td class="p-3">${c.especialidad}</td>
      <td class="p-3">${c.consultorio}</td>
      <td class="p-3">${etiquetaEstado(c.estado)}</td>
    </tr>`).join('');

  const vacio = citas.length === 0;
  $('contenedor-tabla').hidden = vacio;
  $('sin-resultados').hidden = !vacio;
  $('conteo').textContent = `Resultados: ${citas.length}`;
}

export function marcarEstadoActivo(estado) {
  document.querySelectorAll('[data-estado]').forEach((boton) => {
    boton.setAttribute('aria-pressed', boton.dataset.estado === estado);
  });
}

// Barra de avance de la cita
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

export function mostrarDetalle(cita, puedeAtender) {
  const iniciales = cita.paciente.split(' ').slice(0, 2).map((parte) => parte[0]).join('');

  $('detalle-contenido').innerHTML = `
    <div class="flex items-center gap-4 bg-primario px-5 pb-12 pt-2 text-white">
      <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-acento text-lg font-bold text-tinta" aria-hidden="true">${iniciales}</span>
      <div>
        <h3 class="text-xl font-semibold">${cita.paciente}</h3>
        <p class="text-sm text-white/80">${cita.edad} años · Cita #${cita.id}</p>
      </div>
    </div>

    <div class="space-y-5 px-5 pb-5">
      <dl class="-mt-8 grid grid-cols-2 divide-x divide-gray-200 rounded-xl border border-gray-200 bg-white text-center shadow-md tabular-nums">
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
        <h4 class="text-xs font-semibold uppercase tracking-wide text-secundario">Motivo de consulta</h4>
        <p class="mt-1 font-medium">${cita.motivo}</p>
      </section>
    </div>`;

  $('detalle-acciones').hidden = !puedeAtender;
  $('aviso-lector').textContent = '';
}

export function abrirPanel() {
  $('panel-detalle').showModal();
}

export function cerrarPanel() {
  $('panel-detalle').close();
}

export function mostrarAviso() {
  const aviso = $('aviso');
  clearTimeout(temporizadorAviso);

  // Se vuelve a abrir para que quede por encima del panel
  if (aviso.matches(':popover-open')) aviso.hidePopover();
  aviso.showPopover();
  $('aviso-lector').textContent = 'Cita marcada como atendida.';

  temporizadorAviso = setTimeout(() => aviso.hidePopover(), 3000);
}