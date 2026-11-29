/**
 * Gráfico de barras horizontales con HTML y Tailwind.
 * Recibe los datos ya calculados y ordenados por statistics.js.
 * Las animaciones de las barras están en styles.css.
 */
const DURACION_CONTEO = 900; // milisegundos

/** Genera una fila. La barra es proporcional a la especialidad con más citas. */
function filaGrafico({ especialidad, cantidad }, indice, maximo, total) {
  const ancho = (cantidad / maximo) * 100;
  const porcentaje = Math.round((cantidad / total) * 100);
  const esMayor = cantidad === maximo;

  return `
    <li class="fila-grafico group rounded-xl p-2 transition-colors hover:bg-fondo" style="--retardo: ${indice * 120}ms">
      <div class="mb-2 flex items-center justify-between gap-3 text-sm">
        <p class="flex min-w-0 flex-wrap items-center gap-2 font-medium">
          ${especialidad}
          ${esMayor ? '<span class="rounded-full bg-acento/15 px-2 py-0.5 text-xs font-semibold">★ Mayor demanda</span>' : ''}
        </p>
        <p class="shrink-0 tabular-nums">
          <span class="mr-2 text-xs text-secundario">${porcentaje}%</span>
          <span class="text-lg font-bold text-primario" data-valor="${cantidad}" aria-hidden="true">0</span>
          <span class="sr-only">${cantidad} citas</span>
        </p>
      </div>

      <!-- Riel y barra: son decorativos, el dato ya está en texto -->
      <div class="h-3.5 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
        <div class="barra-grafico relative h-full overflow-hidden rounded-full bg-gradient-to-r from-primario to-acento group-hover:brightness-110"
          style="width: ${ancho}%"></div>
      </div>
    </li>`;
}

/** Cuenta de 0 al valor final. */
function animarNumero(elemento) {
  const meta = Number(elemento.dataset.valor);
  const inicio = performance.now();

  function paso(ahora) {
    const avance = Math.min((ahora - inicio) / DURACION_CONTEO, 1);
    elemento.textContent = Math.round(meta * avance);
    if (avance < 1) requestAnimationFrame(paso);
  }
  requestAnimationFrame(paso);
}

/** Inicia las animaciones cuando el gráfico entra en pantalla (útil en móvil). */
function activarAlVerse(contenedor) {
  const observador = new IntersectionObserver(([entrada]) => {
    if (!entrada.isIntersecting) return;
    observador.disconnect(); // solo se anima una vez
    contenedor.classList.add('animar');

    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    contenedor.querySelectorAll('[data-valor]').forEach((numero) => {
      if (sinMovimiento) numero.textContent = numero.dataset.valor;
      else animarNumero(numero);
    });
  }, { threshold: 0.2 });

  observador.observe(contenedor);
}

export function dibujarGraficoEspecialidades(datos) {
  const contenedor = document.getElementById('grafico-especialidades');
  const total = datos.reduce((suma, d) => suma + d.cantidad, 0);
  const maximo = Math.max(...datos.map((d) => d.cantidad));

  document.getElementById('total-grafico').textContent = total;
  contenedor.innerHTML = datos.map((d, i) => filaGrafico(d, i, maximo, total)).join('');
  activarAlVerse(contenedor);
}