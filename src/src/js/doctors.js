/**
 * Médicos en turno: resumen de la jornada, carrusel y perfil.
 * Las cifras salen de las citas; los perfiles son FICTICIOS.
 */
import { puedeAtenderse, ordenarCitas } from './appointments.js';

const $ = (id) => document.getElementById(id);
const SEPARACION = 12; // píxeles entre tarjetas (gap-3)

// Para agregar un médico, use el mismo nombre que aparece en citas.json
const PERFILES = {
  'Dr. Andrés Rojas': {
    peinado: 'shortFlat', barba: 100,
    resumen: 'Médico general con enfoque en prevención y seguimiento de enfermedades crónicas.',
    experiencia: '8 años', interes: 'Atención primaria',
  },
  'Dra. Paula Herrera': {
    peinado: 'bob', barba: 0,
    resumen: 'Cardióloga dedicada al control de la hipertensión y la prevención cardiovascular.',
    experiencia: '12 años', interes: 'Riesgo cardiovascular',
  },
  'Dra. Camila Ortiz': {
    peinado: 'bun', barba: 0,
    resumen: 'Pediatra con interés en crecimiento, desarrollo y educación a las familias.',
    experiencia: '9 años', interes: 'Desarrollo infantil',
  },
  'Dra. Natalia Suárez': {
    peinado: 'straight01', barba: 0,
    resumen: 'Ginecóloga enfocada en control prenatal y salud preventiva de la mujer.',
    experiencia: '10 años', interes: 'Salud materna',
  },
  'Dr. Felipe Cárdenas': {
    peinado: 'shortRound', barba: 0,
    resumen: 'Dermatólogo con interés en la detección temprana de lesiones de piel.',
    experiencia: '7 años', interes: 'Dermatología preventiva',
  },
};

// Enlaces de demostración: llevan al inicio del sitio, no a una persona real
const ENLACES = [
  { texto: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { texto: 'Publicaciones académicas', url: 'https://scholar.google.com/' },
];

let medicos = [];

/** Agrupa las citas por médico. */
function resumirMedicos(citas) {
  const nombres = [...new Set(citas.map((c) => c.medico))];

  return nombres.map((nombre) => {
    const propias = ordenarCitas(citas.filter((c) => c.medico === nombre));
    const atendidas = propias.filter((c) => c.estado === 'Atendida').length;
    const pendientes = propias.filter(puedeAtenderse).length;
    const activas = atendidas + pendientes;

    return {
      nombre,
      especialidad: propias[0].especialidad,
      consultorio: propias[0].consultorio,
      atendidas,
      pendientes,
      avance: activas ? Math.round((atendidas / activas) * 100) : 0,
      actual: propias.find((c) => c.estado === 'En atención'),
      siguiente: propias.find((c) => c.estado === 'Programada'),
    };
  }).sort((a, b) => a.nombre.replace(/^Dra?\. /, '').localeCompare(b.nombre.replace(/^Dra?\. /, ''), 'es'));
}

/** Ilustración externa (DiceBear). Si no carga, quedan visibles las iniciales. */
function avatarMedico(nombre) {
  const perfil = PERFILES[nombre];
  const iniciales = nombre.replace(/^Dra?\. /, '').split(' ').map((p) => p[0]).join('');
  const url = perfil && `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(nombre)}`
    + `&top=${perfil.peinado}&facialHairProbability=${perfil.barba}&clothing=blazerAndShirt&clothesColor=0f4c81`;

  return `<span class="relative flex h-28 w-28 items-center justify-center text-2xl font-bold text-primario" aria-hidden="true">
    ${iniciales}
    ${url ? `<img src="${url}" alt="" class="avatar-medico absolute inset-0 h-full w-full rounded-full bg-white">` : ''}
  </span>`;
}

/** Situación actual según el estado de sus citas. */
function situacion({ actual, pendientes }) {
  if (actual) return { texto: 'En consulta', punto: 'bg-atencion', pulso: true, detalle: `Atiende a ${actual.paciente}` };
  if (pendientes) return { texto: 'Por atender', punto: 'bg-programada', detalle: 'Sin paciente en atención' };
  return { texto: 'Sin pendientes', punto: 'bg-atendida', detalle: 'No le quedan citas' };
}

function tarjetaMedico(m, indice) {
  const { texto, punto, pulso, detalle } = situacion(m);
  const proxima = m.siguiente ? `${m.siguiente.hora} · ${m.siguiente.paciente}` : 'Sin más citas programadas';

  return `
    <li class="tarjeta-medico flex w-full shrink-0 snap-start flex-col items-center rounded-3xl bg-white p-4 text-center md:w-[calc(50%-0.375rem)] lg:w-full">
      <!-- Arco con etiqueta de situación y avatar -->
      <div class="flex w-full max-w-[13rem] flex-col items-center gap-3 rounded-b-3xl rounded-t-full bg-acento/15 px-3 pb-3 pt-4">
        <p class="flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-sm">
          <span class="relative flex h-2 w-2" aria-hidden="true">
            ${pulso ? `<span class="absolute inset-0 rounded-full motion-safe:animate-ping ${punto}"></span>` : ''}
            <span class="relative h-2 w-2 rounded-full ${punto}"></span>
          </span>
          ${texto}
        </p>
        ${avatarMedico(m.nombre)}
      </div>

      <h3 class="mt-3">
        <button type="button" data-medico="${indice}" aria-haspopup="dialog"
          class="rounded text-lg font-bold text-primario underline decoration-acento decoration-2 underline-offset-4">${m.nombre}</button>
      </h3>
      <p class="text-sm text-secundario">${m.especialidad} · ${m.consultorio}</p>
      <p class="mt-2 text-sm font-medium">${detalle}</p>

      <dl class="mt-3 grid w-full grid-cols-2 divide-x divide-gray-200 rounded-2xl bg-fondo py-2 tabular-nums">
        <div><dt class="text-xs text-gray-600">Atendidas</dt><dd class="text-2xl font-bold">${m.atendidas}</dd></div>
        <div><dt class="text-xs text-gray-600">Le quedan</dt><dd class="text-2xl font-bold">${m.pendientes}</dd></div>
      </dl>

      <div class="mt-3 w-full text-left text-xs">
        <p class="mb-1 flex justify-between"><span>Avance de la jornada</span><strong>${m.avance}%</strong></p>
        <div class="h-2 rounded-full bg-gray-100" aria-hidden="true">
          <div class="h-full rounded-full bg-acento" style="width: ${m.avance}%"></div>
        </div>
        <p class="mt-3 text-gray-600">Próxima: ${proxima}</p>
      </div>
    </li>`;
}

function abrirPerfil(medico) {
  const perfil = PERFILES[medico.nombre];

  $('perfil-contenido').innerHTML = `
    <div class="flex flex-col items-center text-center">
      <span class="rounded-full bg-acento/15 p-2">${avatarMedico(medico.nombre)}</span>
      <h2 id="nombre-perfil" class="mt-3 text-xl font-bold text-primario">${medico.nombre}</h2>
      <p class="text-sm text-secundario">${medico.especialidad}</p>
    </div>
    ${perfil ? `
      <p class="mt-4 text-sm">${perfil.resumen}</p>
      <dl class="mt-4 space-y-2 rounded-2xl bg-fondo p-4 text-sm">
        <div class="flex justify-between gap-3"><dt class="text-gray-600">Experiencia</dt><dd class="font-medium">${perfil.experiencia}</dd></div>
        <div class="flex justify-between gap-3"><dt class="text-gray-600">Área de interés</dt><dd class="text-right font-medium">${perfil.interes}</dd></div>
      </dl>
      <ul class="mt-4 flex flex-wrap justify-center gap-2">
        ${ENLACES.map(({ texto, url }) => `
          <li><a href="${url}" target="_blank" rel="noopener noreferrer"
            class="block rounded-full bg-primario px-4 py-2 text-sm font-medium text-white hover:bg-tinta">${texto} ↗</a></li>`).join('')}
      </ul>
      <p class="mt-3 text-center text-xs text-gray-600">Perfil ficticio. Los enlaces son de demostración.</p>
    ` : '<p class="mt-4 text-center text-sm">Perfil no disponible.</p>'}`;

  $('perfil-medico').showModal();
}

/** Medidas del carrusel: posición actual y tarjetas visibles. */
function medirCarrusel() {
  const carrusel = $('carrusel-medicos');
  const paso = carrusel.firstElementChild.offsetWidth + SEPARACION;
  return {
    carrusel,
    paso,
    indice: Math.round(carrusel.scrollLeft / paso),
    visibles: Math.max(1, Math.round(carrusel.clientWidth / paso)),
  };
}

function actualizarPosicion() {
  if (!medicos.length) return;
  const { indice, visibles } = medirCarrusel();
  const ultimo = Math.min(indice + visibles, medicos.length);
  const rango = visibles > 1 ? `${indice + 1}–${ultimo}` : `${indice + 1}`;
  $('posicion-carrusel').textContent = `${rango} de ${medicos.length}`;
}

/** Avanza o retrocede; al llegar a un extremo da la vuelta. */
function moverCarrusel(direccion) {
  const { carrusel, paso, indice, visibles } = medirCarrusel();
  const maximo = medicos.length - visibles;
  let destino = indice + direccion;
  if (destino > maximo) destino = 0;
  if (destino < 0) destino = maximo;
  carrusel.scrollTo({ left: destino * paso });
}

/** Se puede llamar varias veces; conserva la posición del carrusel. */
export function dibujarMedicos(citas) {
  const carrusel = $('carrusel-medicos');
  const posicion = carrusel.scrollLeft;
  medicos = resumirMedicos(citas);

  carrusel.innerHTML = medicos.map(tarjetaMedico).join('');
  carrusel.scrollTo({ left: posicion, behavior: 'instant' });

  const enConsulta = medicos.filter((m) => m.actual).length;
  $('resumen-medicos').textContent = `${medicos.length} médicos · ${enConsulta} en consulta`;
  actualizarPosicion();
}

/** Eventos del widget. Llamar una sola vez. */
export function iniciarMedicos() {
  const carrusel = $('carrusel-medicos');
  const perfil = $('perfil-medico');

  carrusel.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-medico]');
    if (boton) abrirPerfil(medicos[boton.dataset.medico]);
  });
  carrusel.addEventListener('scroll', actualizarPosicion, { passive: true });
  window.addEventListener('resize', actualizarPosicion);

  $('medico-anterior').addEventListener('click', () => moverCarrusel(-1));
  $('medico-siguiente').addEventListener('click', () => moverCarrusel(1));

  // Esc ya lo gestiona <dialog>; aquí se agregan el botón y el clic exterior
  $('cerrar-perfil').addEventListener('click', () => perfil.close());
  perfil.addEventListener('click', (e) => {
    if (e.target === perfil) perfil.close();
  });
}