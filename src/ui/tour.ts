// ── ui/tour ───────────────────────────────────────────────────────────────────
// Tour guiado por una vista: un botón «?» junto al título de cada vista que
// tiene tour, y al pulsarlo se va señalando, paso a paso, qué es cada cosa.
//
// Un paso apunta a un elemento con un selector CSS. Si el elemento no existe o
// no se ve (una funcionalidad apagada, una lista vacía, una pestaña sin
// datos), el paso se salta sin más: el tour enseña lo que hay, no lo que
// podría haber. Los pasos con `enMenu` señalan otra vista en el menú lateral;
// en móvil, donde el menú va plegado, se despliega mientras dura el paso.
//
// El botón lo pone este módulo y no cada vista: las vistas se repintan con
// innerHTML, así que un observador vuelve a colocarlo tras cada repintado.

export interface PasoTour {
  /** Selector del elemento a señalar. Sin él, el paso va centrado. */
  sel?: string;
  /** Si se indica, se señala el ancestro más cercano que lo cumpla (p.ej. '.card'). */
  contenedor?: string;
  titulo: string;
  texto: string;
  /** El elemento está en el menú lateral (otra vista): en móvil se despliega. */
  enMenu?: boolean;
}

export interface DepsTour {
  /** Pasos del tour de cada ruta (`data-view` / `#view-<ruta>`). */
  tours: Record<string, PasoTour[]>;
  doc?: Document;
}

const ID_CAPA = 'tour-capa';
const MARGEN = 6;

export function instalarTours(deps: DepsTour): { abrir: (ruta: string) => void; cerrar: () => void; detener: () => void } {
  const doc = deps.doc ?? document;
  const win = doc.defaultView ?? window;

  let pasos: PasoTour[] = [];
  let indice = 0;
  let capa: HTMLElement | null = null;
  let foco: HTMLElement | null = null;
  let tarjeta: HTMLElement | null = null;
  let menuAbiertoPorTour = false;

  const esMovil = () => !!win.matchMedia?.('(max-width: 768px)').matches;

  function elementoDe(paso: PasoTour): HTMLElement | null {
    if (!paso.sel) return null;
    const el = doc.querySelector<HTMLElement>(paso.sel);
    if (!el) return null;
    return (paso.contenedor ? el.closest<HTMLElement>(paso.contenedor) : null) ?? el;
  }

  /** Un elemento oculto (display:none, `hidden`, una pestaña sin pintar) no se señala. */
  function visible(el: HTMLElement): boolean {
    if (el.closest('[hidden], .hidden')) return false;
    for (let e: HTMLElement | null = el; e; e = e.parentElement) {
      if (win.getComputedStyle(e).display === 'none') return false;
    }
    return true;
  }

  function disponible(paso: PasoTour): boolean {
    if (!paso.sel) return true;
    const el = elementoDe(paso);
    return !!el && visible(el);
  }

  // ── Menú lateral en móvil ────────────────────────────────────────────────
  function abrirMenu(): void {
    if (!esMovil()) return;
    const sb = doc.getElementById('sidebar');
    if (!sb || sb.classList.contains('open')) return;
    // El menú entra deslizándose: hasta que no termina, el elemento a señalar
    // está fuera de la pantalla. Se vuelve a medir cuando acaba.
    sb.addEventListener('transitionend', colocar, { once: true });
    sb.classList.add('open');
    menuAbiertoPorTour = true;
  }
  function cerrarMenu(): void {
    if (!menuAbiertoPorTour) return;
    doc.getElementById('sidebar')?.classList.remove('open');
    menuAbiertoPorTour = false;
  }

  // ── Pintado ──────────────────────────────────────────────────────────────
  function construir(): void {
    capa = doc.createElement('div');
    capa.id = ID_CAPA;
    capa.className = 'tour-capa';
    capa.innerHTML = `
      <div class="tour-foco" aria-hidden="true"></div>
      <div class="tour-tarjeta" role="dialog" aria-modal="true" aria-labelledby="tour-titulo" aria-describedby="tour-texto">
        <button type="button" class="tour-cerrar" data-tour-cerrar aria-label="Cerrar el tour">✕</button>
        <div class="tour-paso" data-tour-paso></div>
        <div class="tour-titulo" id="tour-titulo"></div>
        <div class="tour-texto" id="tour-texto"></div>
        <div class="tour-botones">
          <button type="button" class="btn-secondary btn-sm" data-tour-anterior>← Anterior</button>
          <button type="button" class="btn-primary btn-sm" data-tour-siguiente>Siguiente →</button>
        </div>
      </div>`;
    foco = capa.querySelector('.tour-foco');
    tarjeta = capa.querySelector('.tour-tarjeta');
    capa.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      if (t.closest('[data-tour-cerrar]')) cerrar();
      else if (t.closest('[data-tour-anterior]')) ir(-1);
      else if (t.closest('[data-tour-siguiente]')) ir(1);
      // Un clic fuera de la tarjeta no cierra: es fácil darle sin querer en
      // móvil y perder el tour a mitad.
    });
    doc.body.appendChild(capa);
  }

  function colocar(): void {
    if (!capa || !foco || !tarjeta) return;
    const paso = pasos[indice];
    const el = elementoDe(paso);
    const vw = win.innerWidth;
    const vh = win.innerHeight;

    if (!el) {
      // Paso sin elemento: todo oscurecido y la tarjeta en el centro.
      foco.style.cssText = `top:${vh / 2}px;left:${vw / 2}px;width:0;height:0`;
      tarjeta.style.top = `${Math.max(12, (vh - tarjeta.offsetHeight) / 2)}px`;
      tarjeta.style.left = `${Math.max(12, (vw - tarjeta.offsetWidth) / 2)}px`;
      return;
    }

    const r = el.getBoundingClientRect();
    foco.style.cssText = `top:${r.top - MARGEN}px;left:${r.left - MARGEN}px;width:${r.width + MARGEN * 2}px;height:${r.height + MARGEN * 2}px`;

    // La tarjeta debajo del elemento si cabe; si no, encima; si tampoco, abajo
    // del todo. En horizontal, alineada con él sin salirse de la pantalla.
    const alto = tarjeta.offsetHeight;
    const ancho = tarjeta.offsetWidth;
    let top = r.bottom + MARGEN + 10;
    if (top + alto > vh - 12) top = r.top - MARGEN - 10 - alto;
    if (top < 12) top = vh - alto - 12;
    const left = Math.min(Math.max(12, r.left), Math.max(12, vw - ancho - 12));
    tarjeta.style.top = `${top}px`;
    tarjeta.style.left = `${left}px`;
  }

  function pintar(): void {
    if (!capa) construir();
    const paso = pasos[indice];
    if (paso.enMenu) abrirMenu();
    else cerrarMenu();

    const q = (s: string) => capa?.querySelector<HTMLElement>(s) as HTMLElement;
    q('[data-tour-paso]').textContent = `${indice + 1} de ${pasos.length}${paso.enMenu ? ' · en el menú' : ''}`;
    q('#tour-titulo').textContent = paso.titulo;
    q('#tour-texto').textContent = paso.texto;
    (q('[data-tour-anterior]') as HTMLButtonElement).disabled = indice === 0;
    q('[data-tour-siguiente]').textContent = indice === pasos.length - 1 ? 'Terminar' : 'Siguiente →';

    const el = elementoDe(paso);
    if (el) el.scrollIntoView?.({ block: 'center', inline: 'nearest' });
    colocar();
    // El menú en móvil entra con una transición, y el scroll puede tardar un
    // fotograma: se vuelve a colocar cuando todo se ha asentado.
    win.setTimeout(colocar, 320);
    q('[data-tour-siguiente]').focus();
  }

  function ir(delta: number): void {
    const siguiente = indice + delta;
    if (siguiente >= pasos.length) return cerrar();
    if (siguiente < 0) return;
    indice = siguiente;
    pintar();
  }

  const alTeclear = (e: KeyboardEvent) => {
    if (!capa) return;
    if (e.key === 'Escape') cerrar();
    else if (e.key === 'ArrowRight') ir(1);
    else if (e.key === 'ArrowLeft') ir(-1);
  };
  const alMover = () => colocar();

  function abrir(ruta: string): void {
    const todos = deps.tours[ruta] ?? [];
    // Se decide al empezar qué pasos hay: lo que no está en pantalla ahora
    // (una funcionalidad apagada, una lista vacía) no forma parte del tour.
    pasos = todos.filter(disponible);
    if (pasos.length === 0) return;
    indice = 0;
    cerrar();
    pintar();
    doc.addEventListener('keydown', alTeclear);
    win.addEventListener('resize', alMover);
    // En captura: el que se desplaza es el contenedor de la vista, no la ventana.
    doc.addEventListener('scroll', alMover, true);
  }

  function cerrar(): void {
    cerrarMenu();
    capa?.remove();
    capa = foco = tarjeta = null;
    doc.removeEventListener('keydown', alTeclear);
    win.removeEventListener('resize', alMover);
    doc.removeEventListener('scroll', alMover, true);
  }

  // ── Botón «?» junto al título de cada vista ──────────────────────────────
  function ponerBotones(): void {
    for (const ruta of Object.keys(deps.tours)) {
      const vista = doc.getElementById(`view-${ruta}`);
      const titulo = vista?.querySelector<HTMLElement>('.page-title');
      if (!titulo || titulo.querySelector('[data-tour-abrir]')) continue;
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'tour-boton';
      btn.dataset.tourAbrir = ruta;
      btn.title = 'Tour guiado: qué es cada cosa de esta pantalla';
      btn.setAttribute('aria-label', 'Abrir el tour guiado de esta pantalla');
      btn.textContent = '?';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        abrir(ruta);
      });
      titulo.appendChild(btn);
    }
  }

  ponerBotones();
  const Observador = (win as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
  const observador = Observador ? new Observador(() => ponerBotones()) : null;
  observador?.observe(doc.body, { childList: true, subtree: true });

  return {
    abrir,
    cerrar,
    detener: () => {
      observador?.disconnect();
      cerrar();
    },
  };
}
