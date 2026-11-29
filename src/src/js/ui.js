const $ = (id) => document.getElementById(id);

const ESTILOS_ESTADO = {
  'Programada': { fondo: 'bg-programada/10', punto: 'bg-programada' },
  'En atención': { fondo: 'bg-atencion/10', punto: 'bg-atencion' },
  'Atendida': { fondo: 'bg-atendida/10', punto: 'bg-atendida' },
  'Cancelada': { fondo: 'bg-cancelada/10', punto: 'bg-cancelada' },
};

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
    <tr data-id="${c.id}" class="${c.estado === 'Cancelada' ? 'opacity-60' : ''}">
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