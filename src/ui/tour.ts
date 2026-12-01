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

/**
 * Ayuda de una ventana de formulario. Se reconoce por un elemento que solo
 * tiene ella (`si`, buscado dentro de la propia ventana), no por el título:
 * «Editar» lo usan varias ventanas distintas.
 */
export interface AyudaFormulario {
  si: string;
  pasos: PasoTour[];
}

export interface DepsTour {
  /** Pasos del tour de cada ruta (`data-view` / `#view-<ruta>`). */
  tours: Record<string, PasoTour[]>;
  /** Ayudas de las ventanas de formulario; la primera que case, gana. */
  formularios?: AyudaFormulario[];
  /**
   * Para una ventana con campos que no tiene ayuda propia: cómo se usa un
   * formulario en general. Sin esto, esas ventanas no llevan «?».
   */
  formularioGenerico?: PasoTour[];
  doc?: Document;
}

const ID_CAPA = 'tour-capa';
const MARGEN = 6;

export function instalarTours(deps: DepsTour): {
  abrir: (ruta: string) => void;
  abrirPasos: (pasos: PasoTour[], raiz?: ParentNode) => void;
  cerrar: () => void;
  detener: () => void;
} {
  const doc = deps.doc ?? document;
  const win = doc.defaultView ?? window;

  let pasos: PasoTour[] = [];
  let indice = 0;
  let capa: HTMLElement | null = null;
  let foco: HTMLElement | null = null;
  let tarjeta: HTMLElement | null = null;
  let menuAbiertoPorTour = false;
  // Dónde se buscan los elementos de los pasos: el documento para el tour de
  // una vista; la propia ventana para el de un formulario, para no dar con un
  // campo de otra ventana que siga en el DOM, oculta.
  let raiz: ParentNode = doc;

  const esMovil = () => !!win.matchMedia?.('(max-width: 768px)').matches;

  function elementoDe(paso: PasoTour): HTMLElement | null {
    if (!paso.sel) return null;
    const el = raiz.querySelector<HTMLElement>(paso.sel);
    if (!el) return null;
    return (paso.contenedor ? el.closest<HTMLElement>(paso.contenedor) : null) ?? el;
  }

  /** Un elemento oculto (display:none, `hidden`, una pestaña sin pintar) no se señala. */
  function visible(el: HTMLElement): boolean {
    if (el.closest('[hidden], .hidden')) return false;
    // Dentro de un desplegable cerrado («Opciones» de los formularios) no se
    // ve nada salvo su propio rótulo.
    const plegado = el.closest('details');
    if (plegado && !(plegado as HTMLDetailsElement).open && !el.closest('summary')) return false;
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
      foco.style.cssText = `transform:translate(${vw / 2}px,${vh / 2}px);width:0;height:0`;
      tarjeta.style.top = `${Math.max(12, (vh - tarjeta.offsetHeight) / 2)}px`;
      tarjeta.style.left = `${Math.max(12, (vw - tarjeta.offsetWidth) / 2)}px`;
      return;
    }

    const r = el.getBoundingClientRect();
    // Se mueve con transform (lo hace la GPU) y no con top/left: el foco lleva
    // una sombra del tamaño de la pantalla, y moverla por top/left la repintaba
    // entera en cada fotograma de la transición.
    foco.style.cssText = `transform:translate(${r.left - MARGEN}px,${r.top - MARGEN}px);width:${r.width + MARGEN * 2}px;height:${r.height + MARGEN * 2}px`;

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
    if (e.key === 'Escape') {
      // Escape cierra el tour y nada más: la ventana de debajo sigue abierta.
      e.stopImmediatePropagation();
      e.preventDefault();
      cerrar();
    } else if (e.key === 'ArrowRight') ir(1);
    else if (e.key === 'ArrowLeft') ir(-1);
  };
  const alMover = () => colocar();

  function abrir(ruta: string): void {
    abrirPasos(deps.tours[ruta] ?? [], doc);
  }

  function abrirPasos(todos: PasoTour[], dondeBuscar: ParentNode = doc): void {
    cerrar();
    raiz = dondeBuscar;
    // Se decide al empezar qué pasos hay: lo que no está en pantalla ahora
    // (una funcionalidad apagada, una lista vacía, un campo que solo sale
    // para otro tipo) no forma parte del tour.
    pasos = todos.filter(disponible);
    if (pasos.length === 0) return;
    indice = 0;
    pintar();
    // En captura y en la ventana: así el Escape llega aquí antes que a
    // cualquier otro que cierre la ventana de debajo.
    win.addEventListener('keydown', alTeclear, true);
    win.addEventListener('resize', alMover);
    // En captura: el que se desplaza es el contenedor de la vista, no la ventana.
    doc.addEventListener('scroll', alMover, true);
  }

  function cerrar(): void {
    cerrarMenu();
    capa?.remove();
    capa = foco = tarjeta = null;
    win.removeEventListener('keydown', alTeclear, true);
    win.removeEventListener('resize', alMover);
    doc.removeEventListener('scroll', alMover, true);
  }

  // ── Botón «?» junto al título de cada vista y de cada formulario ──────────
  function boton(titulo: string, aria: string, alPulsar: () => void): HTMLButtonElement {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'tour-boton';
    btn.title = titulo;
    btn.setAttribute('aria-label', aria);
    btn.textContent = '?';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      alPulsar();
    });
    return btn;
  }

  /** La ayuda que le toca a una ventana, o nada si no es un formulario. */
  function ayudaDeVentana(caja: ParentNode): PasoTour[] | null {
    const propia = (deps.formularios ?? []).find((f) => caja.querySelector(f.si));
    if (propia) return propia.pasos;
    const tieneCampos = !!caja.querySelector('input:not([type="hidden"]):not([type="file"]), select, textarea');
    return tieneCampos && deps.formularioGenerico ? deps.formularioGenerico : null;
  }

  function ponerBotones(): void {
    for (const ruta of Object.keys(deps.tours)) {
      const vista = doc.getElementById(`view-${ruta}`);
      const titulo = vista?.querySelector<HTMLElement>('.page-title');
      if (!titulo || titulo.querySelector('[data-tour-abrir]')) continue;
      const btn = boton('Tour guiado: qué es cada cosa de esta pantalla', 'Abrir el tour guiado de esta pantalla', () => abrir(ruta));
      btn.dataset.tourAbrir = ruta;
      titulo.appendChild(btn);
    }

    for (const titulo of doc.querySelectorAll<HTMLElement>('.modal-title')) {
      if (titulo.querySelector('[data-ayuda-form]')) continue;
      const caja = titulo.closest<HTMLElement>('.modal-box') ?? titulo.parentElement;
      if (!caja) continue;
      const pasos = ayudaDeVentana(caja);
      if (!pasos) continue;
      const btn = boton('Ayuda: qué es cada campo de esta ventana', 'Abrir la ayuda de esta ventana', () => abrirPasos(pasos, caja));
      btn.dataset.ayudaForm = '';
      titulo.appendChild(btn);
    }
  }

  ponerBotones();
  const Observador = (win as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
  const observador = Observador ? new Observador(() => ponerBotones()) : null;
  observador?.observe(doc.body, { childList: true, subtree: true });

  return {
    abrir,
    abrirPasos,
    cerrar,
    detener: () => {
      observador?.disconnect();
      cerrar();
    },
  };
}
