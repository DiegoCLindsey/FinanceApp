// @vitest-environment happy-dom
// Tour guiado: el «?» junto al título y el recorrido paso a paso.
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { instalarTours, type PasoTour } from '@/ui/tour';
import { TOURS } from '@/app/tours';

const tours: Record<string, PasoTour[]> = {
  demo: [
    { sel: '#view-demo .page-title', titulo: 'Título', texto: 'Qué es esta vista' },
    { sel: '#no-existe', titulo: 'Fantasma', texto: 'No está en pantalla' },
    { sel: '#oculto', titulo: 'Oculto', texto: 'Está pero no se ve' },
    { sel: '#boton-nuevo', titulo: 'Nuevo', texto: 'Crea uno' },
    { sel: '.nav-btn[data-view="otra"]', enMenu: true, titulo: 'Otra vista', texto: 'Vive en el menú' },
  ],
};

let tour: ReturnType<typeof instalarTours>;

beforeEach(() => {
  document.body.innerHTML = `
    <nav class="sidebar" id="sidebar"><button class="nav-btn" data-view="otra">Otra</button></nav>
    <main class="view-container">
      <div id="view-demo" class="view">
        <div class="page-header"><h1 class="page-title">Demo</h1></div>
        <button id="boton-nuevo">+ Nuevo</button>
        <div id="oculto" style="display:none">oculto</div>
      </div>
    </main>`;
  tour = instalarTours({ tours });
});

afterEach(() => tour.detener());

const titulo = () => document.querySelector('#tour-titulo')?.textContent;
const paso = () => document.querySelector('[data-tour-paso]')?.textContent;
const click = (sel: string) => (document.querySelector(sel) as HTMLElement).click();

describe('botón «?» del tour', () => {
  it('se pone junto al título de las vistas con tour', () => {
    const btn = document.querySelector('#view-demo .page-title [data-tour-abrir]');
    expect(btn?.getAttribute('data-tour-abrir')).toBe('demo');
    expect(btn?.getAttribute('aria-label')).toMatch(/tour/i);
  });

  it('vuelve a aparecer cuando la vista se repinta', async () => {
    const vista = document.getElementById('view-demo') as HTMLElement;
    vista.innerHTML = '<div class="page-header"><h1 class="page-title">Demo repintada</h1></div>';
    await new Promise((r) => setTimeout(r, 0)); // el observador va en microtarea
    expect(vista.querySelectorAll('[data-tour-abrir]')).toHaveLength(1);
  });
});

describe('recorrido', () => {
  it('se salta los pasos cuyo elemento no existe o no se ve', () => {
    click('[data-tour-abrir="demo"]');
    expect(titulo()).toBe('Título');
    expect(paso()).toBe('1 de 3');
    click('[data-tour-siguiente]');
    expect(titulo()).toBe('Nuevo');
  });

  it('el paso de otra vista lo marca como del menú, y el último cierra el tour', () => {
    tour.abrir('demo');
    click('[data-tour-siguiente]');
    click('[data-tour-siguiente]');
    expect(titulo()).toBe('Otra vista');
    expect(paso()).toContain('en el menú');
    expect(document.querySelector('[data-tour-siguiente]')?.textContent).toBe('Terminar');
    click('[data-tour-siguiente]');
    expect(document.getElementById('tour-capa')).toBeNull();
  });

  it('Anterior vuelve atrás y está desactivado en el primer paso', () => {
    tour.abrir('demo');
    expect((document.querySelector('[data-tour-anterior]') as HTMLButtonElement).disabled).toBe(true);
    click('[data-tour-siguiente]');
    click('[data-tour-anterior]');
    expect(titulo()).toBe('Título');
  });

  it('se navega con las flechas y Escape lo cierra', () => {
    tour.abrir('demo');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(titulo()).toBe('Nuevo');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(titulo()).toBe('Título');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(document.getElementById('tour-capa')).toBeNull();
  });

  it('el ✕ lo cierra', () => {
    tour.abrir('demo');
    click('[data-tour-cerrar]');
    expect(document.getElementById('tour-capa')).toBeNull();
  });

  it('una vista sin tour, o sin nada de lo que enseña en pantalla, no abre nada', () => {
    tour.abrir('no-hay');
    expect(document.getElementById('tour-capa')).toBeNull();
  });
});

describe('contenido de los tours', () => {
  it('todas las vistas tienen tour, empezando por su título', () => {
    for (const ruta of ['dashboard', 'expenses', 'loans', 'nominas', 'margenes', 'accounts']) {
      expect(TOURS[ruta]?.length, ruta).toBeGreaterThan(2);
      expect(TOURS[ruta][0].sel).toBe(`#view-${ruta} .page-title`);
    }
  });

  it('cada vista señala al menos una cosa de otra vista en el menú', () => {
    for (const [ruta, pasos] of Object.entries(TOURS)) {
      expect(
        pasos.some((p) => p.enMenu),
        ruta,
      ).toBe(true);
    }
  });

  it('todos los selectores son válidos', () => {
    for (const pasos of Object.values(TOURS)) {
      for (const p of pasos) if (p.sel) expect(() => document.querySelector(p.sel as string)).not.toThrow();
    }
  });
});

describe('ayuda de las ventanas de formulario', () => {
  const formularios = [
    {
      si: '#ef-concepto',
      pasos: [
        { sel: '.modal-title', titulo: 'Gasto', texto: 'Qué es' },
        { sel: '#ef-concepto', contenedor: '.form-group', titulo: 'Concepto', texto: 'Un nombre' },
        { sel: '#ef-fecha-fin', contenedor: '.form-group', titulo: 'Fin', texto: 'Dentro de Opciones' },
        { sel: '.form-advanced-summary', titulo: 'Opciones', texto: 'Lo avanzado' },
      ],
    },
  ];
  const generico = [{ sel: '.modal-title', titulo: 'Genérica', texto: 'Cómo se usa' }];
  let ayudas: ReturnType<typeof instalarTours>;

  const abrirVentana = (html: string) => {
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div class="modal-overlay" id="modal-overlay"><div class="modal-box" id="modal-box"><div id="modal-content">${html}</div></div></div>`,
    );
  };

  beforeEach(() => {
    tour.detener();
    document.body.innerHTML = '';
    ayudas = instalarTours({ tours: {}, formularios, formularioGenerico: generico });
  });
  afterEach(() => ayudas.detener());

  it('la ventana con ayuda propia lleva su «?» y recorre sus campos, saltándose lo plegado', async () => {
    abrirVentana(`<div class="modal-title">Editar</div>
      <div class="form-group"><label>Concepto</label><input id="ef-concepto"/></div>
      <details class="form-advanced"><summary class="form-advanced-summary">Opciones</summary>
        <div class="form-group"><label>Fin</label><input id="ef-fecha-fin"/></div></details>`);
    await new Promise((r) => setTimeout(r, 0));
    const btn = document.querySelector('.modal-title [data-ayuda-form]') as HTMLElement;
    expect(btn).not.toBeNull();
    btn.click();
    expect(titulo()).toBe('Gasto');
    expect(paso()).toBe('1 de 3'); // «Fin» está dentro de Opciones, plegado
    click('[data-tour-siguiente]');
    expect(titulo()).toBe('Concepto');
    click('[data-tour-siguiente]');
    expect(titulo()).toBe('Opciones');
  });

  it('con «Opciones» desplegado, también explica lo de dentro', async () => {
    abrirVentana(`<div class="modal-title">Editar</div>
      <div class="form-group"><input id="ef-concepto"/></div>
      <details class="form-advanced" open><summary class="form-advanced-summary">Opciones</summary>
        <div class="form-group"><input id="ef-fecha-fin"/></div></details>`);
    await new Promise((r) => setTimeout(r, 0));
    (document.querySelector('[data-ayuda-form]') as HTMLElement).click();
    expect(paso()).toBe('1 de 4');
  });

  it('una ventana con campos pero sin ayuda propia lleva la genérica', async () => {
    abrirVentana('<div class="modal-title">Otra cosa</div><input id="x"/>');
    await new Promise((r) => setTimeout(r, 0));
    (document.querySelector('[data-ayuda-form]') as HTMLElement).click();
    expect(titulo()).toBe('Genérica');
  });

  it('una ventana sin campos (solo información) no lleva «?»', async () => {
    abrirVentana('<div class="modal-title">Otros meses</div><p>Una tabla</p>');
    await new Promise((r) => setTimeout(r, 0));
    expect(document.querySelector('[data-ayuda-form]')).toBeNull();
  });

  it('Escape cierra la ayuda y deja la ventana abierta', async () => {
    abrirVentana('<div class="modal-title">Editar</div><div class="form-group"><input id="ef-concepto"/></div>');
    let otrosEscapes = 0;
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') otrosEscapes++;
    });
    await new Promise((r) => setTimeout(r, 0));
    (document.querySelector('[data-ayuda-form]') as HTMLElement).click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(document.getElementById('tour-capa')).toBeNull();
    expect(document.getElementById('modal-overlay')).not.toBeNull();
    expect(otrosEscapes).toBe(0);
  });
});

describe('contenido de las ayudas de formulario', () => {
  it('cada ayuda empieza por el título de la ventana y sus selectores son válidos', async () => {
    const { AYUDAS_FORMULARIO, AYUDA_FORMULARIO_GENERICA } = await import('@/app/ayuda-formularios');
    expect(AYUDAS_FORMULARIO.length).toBeGreaterThan(10);
    for (const f of [...AYUDAS_FORMULARIO, { si: 'body', pasos: AYUDA_FORMULARIO_GENERICA }]) {
      expect(() => document.querySelector(f.si)).not.toThrow();
      expect(f.pasos[0].sel).toBe('.modal-title');
      for (const p of f.pasos) if (p.sel) expect(() => document.querySelector(p.sel as string)).not.toThrow();
    }
  });
});
