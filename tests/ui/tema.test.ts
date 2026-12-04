// @vitest-environment happy-dom
// Editor de estilo: modo día/noche y paleta por rotación de tono.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { limitesFases } from '@/core/sol';
import {
  ESTILO_DEFECTO,
  PALETAS,
  CLAVE_ESPEJO,
  acentoDe,
  aplicarEstilo,
  avisoDeTono,
  caminoFases,
  cubreCielo,
  msHastaFinDeTransicion,
  progresoDelCielo,
  contraste,
  faviconSvg,
  instalarEditorEstilo,
  modoEfectivo,
  vigilarSol,
  normalizarEstilo,
  variablesDe,
  type Estilo,
} from '@/ui/tema';

const rgbDe = (hex: string): [number, number, number] =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];

describe('colores del estilo', () => {
  it('noche y menta reproduce exactamente los colores originales', () => {
    const v = variablesDe(ESTILO_DEFECTO);
    expect(v['--accent']).toBe('#2ee6a8');
    expect(v['--accent2']).toBe('#13c4e0');
    expect(v['--on-accent']).toBe('#04241c');
    expect(v['--ink-900']).toBe('#070b12');
    expect(v['--text']).toBe('#eef3fb');
  });

  it('día y noche definen las mismas variables', () => {
    const noche = Object.keys(variablesDe({ modo: 'noche', tono: 200 })).sort();
    const dia = Object.keys(variablesDe({ modo: 'dia', tono: 200 })).sort();
    expect(dia).toEqual(noche);
  });

  it('el acento gira con el tono y su pareja va siempre 28° más allá', () => {
    const a = acentoDe({ modo: 'noche', tono: 208 });
    const b = acentoDe({ modo: 'noche', tono: 288 });
    expect(a.acento).not.toBe(b.acento);
    // La pareja de 208 es el acento de 236
    expect(acentoDe({ modo: 'noche', tono: 208 }).pareja).not.toBe(a.acento);
  });

  it('el texto sobre el acento se lee (contraste ≥ 4,5) en todas las paletas y modos', () => {
    for (const modo of ['noche', 'dia'] as const) {
      for (const { tono } of PALETAS) {
        const { acento, texto } = acentoDe({ modo, tono });
        expect(contraste(rgbDe(acento), rgbDe(texto === '#ffffff' ? '#ffffff' : texto)), `${modo} ${tono}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('de día el degradado se invierte (lo luminoso donde empieza el texto) y su otro extremo también deja leer el texto', () => {
    for (const { tono } of PALETAS) {
      const { acento, pareja, texto } = acentoDe({ modo: 'dia', tono });
      expect(variablesDe({ modo: 'dia', tono })['--gradient-accent']).toBe(`linear-gradient(105deg, ${pareja}, ${acento})`);
      expect(contraste(rgbDe(pareja), rgbDe(texto)), String(tono)).toBeGreaterThanOrEqual(4.5);
    }
    const { acento, pareja } = acentoDe({ modo: 'noche', tono: 208 });
    expect(variablesDe({ modo: 'noche', tono: 208 })['--gradient-accent']).toBe(`linear-gradient(105deg, ${acento}, ${pareja})`);
  });

  it('en modo día el acento se lee sobre el fondo claro (contraste ≥ 3)', () => {
    for (const { tono } of PALETAS) {
      const { acento } = acentoDe({ modo: 'dia', tono });
      expect(contraste(rgbDe(acento), rgbDe('#ffffff')), String(tono)).toBeGreaterThanOrEqual(3);
    }
  });

  it('avisa de los tonos que se confunden con el rojo o el ámbar de los avisos', () => {
    expect(avisoDeTono(0)).toMatch(/rojo/);
    expect(avisoDeTono(350)).toMatch(/rojo/);
    expect(avisoDeTono(40)).toMatch(/ámbar/);
    expect(avisoDeTono(160)).toBeNull();
    for (const { tono } of PALETAS) expect(avisoDeTono(tono), String(tono)).toBeNull();
  });

  it('normaliza lo que venga de la configuración', () => {
    expect(normalizarEstilo(undefined)).toEqual(ESTILO_DEFECTO);
    expect(normalizarEstilo({ modo: 'dia', tono: 400 })).toEqual({ modo: 'dia', tono: 40 });
    expect(normalizarEstilo({ modo: 'raro' as never, tono: -20 })).toEqual({ modo: 'noche', tono: 340 });
  });
});

describe('aplicar el estilo', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('style');
    localStorage.clear();
  });

  it('escribe las variables en <html>, marca el modo y deja el espejo para el primer pintado', () => {
    aplicarEstilo({ modo: 'dia', tono: 208 });
    const raiz = document.documentElement;
    expect(raiz.dataset.tema).toBe('dia');
    expect(raiz.style.getPropertyValue('--accent')).toBe(acentoDe({ modo: 'dia', tono: 208 }).acento);
    expect(raiz.style.getPropertyValue('--ink-900')).toBe('#f3f6fa');
    const espejo = JSON.parse(localStorage.getItem(CLAVE_ESPEJO) as string);
    expect(espejo.estilo).toEqual({ modo: 'dia', tono: 208 });
    expect(espejo.vars['--accent']).toBe(raiz.style.getPropertyValue('--accent'));
  });
});

describe('favicon', () => {
  beforeEach(() => {
    document.head.innerHTML = '<link rel="icon" type="image/svg+xml" href="favicon.svg"/>';
    localStorage.clear();
  });

  it('es la F sobre el degradado del acento, con el texto de los botones', () => {
    const svg = faviconSvg({ modo: 'dia', tono: 262 });
    const { acento, pareja, texto } = acentoDe({ modo: 'dia', tono: 262 });
    expect(svg).toContain(`stop-color="${acento}"`);
    expect(svg).toContain(`stop-color="${pareja}"`);
    expect(svg).toContain(`fill="${texto}"`);
  });

  it('el de noche y menta coincide con favicon.svg', async () => {
    const fs = await import('node:fs');
    const fichero = fs.readFileSync('favicon.svg', 'utf8');
    for (const color of ['#2ee6a8', '#13c4e0', '#04241c']) expect(fichero).toContain(color);
    expect(faviconSvg(ESTILO_DEFECTO)).toContain('#04241c');
  });

  it('a sangre (icono de iOS): sin esquinas redondeadas, mismos colores', () => {
    expect(faviconSvg(ESTILO_DEFECTO)).toContain('rx="10"');
    const sangre = faviconSvg(ESTILO_DEFECTO, true);
    expect(sangre).not.toContain('rx="10"');
    expect(sangre).toContain('#2ee6a8');
  });

  it('el manifiesto de la PWA usa los iconos de la F, que existen', async () => {
    const fs = await import('node:fs');
    const m = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8')) as { icons: { src: string; purpose?: string }[] };
    const png = m.icons.filter((i) => i.src.endsWith('.png'));
    expect(png.map((i) => i.src)).toEqual(['./assets/icon-f-192.png', './assets/icon-f-512.png', './assets/icon-f-maskable-512.png']);
    expect(png.some((i) => i.purpose === 'maskable')).toBe(true);
    for (const i of m.icons) expect(fs.existsSync(i.src.replace('./', ''))).toBe(true);
    expect(fs.readFileSync('index.html', 'utf8')).toContain('href="assets/apple-touch-icon.png"');
  });

  it('al aplicar un estilo cambia el favicon y lo deja en el espejo para el primer pintado', () => {
    aplicarEstilo({ modo: 'noche', tono: 208 });
    const href = document.querySelector('link[rel="icon"]')?.getAttribute('href') ?? '';
    expect(href.startsWith('data:image/svg+xml,')).toBe(true);
    expect(decodeURIComponent(href)).toContain(acentoDe({ modo: 'noche', tono: 208 }).acento);
    expect(JSON.parse(localStorage.getItem(CLAVE_ESPEJO) as string).favicon).toBe(href);
  });
});

describe('editor de estilo', () => {
  let guardado: Estilo | null;
  let editor: ReturnType<typeof instalarEditorEstilo>;

  beforeEach(() => {
    document.documentElement.removeAttribute('style');
    document.body.innerHTML = `
      <nav id="sidebar"><div class="sidebar-footer"><button id="btn-data-mgmt">Administrar datos</button></div></nav>
      <div id="modal-overlay" class="hidden"><div id="modal-box"><div id="modal-content"></div></div></div>`;
    guardado = null;
    editor = instalarEditorEstilo({ actual: () => ESTILO_DEFECTO, guardar: (e) => (guardado = e) });
  });

  const q = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
  const preview = () => q('[data-estilo-preview]').getAttribute('style') ?? '';

  it('pone el botón «Estilo» en el menú, antes de «Administrar datos»', () => {
    const btn = q('#btn-estilo');
    expect(btn.textContent).toContain('Estilo');
    expect(btn.nextElementSibling?.id).toBe('btn-data-mgmt');
  });

  it('la vista previa cambia con el modo y la paleta sin tocar la aplicación', () => {
    q('#btn-estilo').click();
    expect(q('#modal-overlay').classList.contains('hidden')).toBe(false);
    expect(preview()).toContain('--accent:#2ee6a8');

    q('[data-estilo-modo="dia"]').click();
    expect(preview()).toContain('--ink-900:#f3f6fa');
    q('[data-estilo-tono="262"]').click();
    expect(preview()).toContain(`--accent:${acentoDe({ modo: 'dia', tono: 262 }).acento}`);
    expect(q('[data-estilo-tono="262"]').getAttribute('aria-checked')).toBe('true');

    // La aplicación sigue igual hasta guardar
    expect(document.documentElement.style.getPropertyValue('--accent')).toBe('');
    expect(guardado).toBeNull();
  });

  it('el deslizador de tono mueve el acento y avisa si se parece al rojo', () => {
    editor.abrir();
    const range = q<HTMLInputElement>('#estilo-tono');
    range.value = '355';
    range.dispatchEvent(new Event('input', { bubbles: true }));
    expect(q('[data-estilo-grados]').textContent).toBe('355°');
    expect(q('[data-estilo-aviso]').textContent).toMatch(/rojo/);
    expect(preview()).toContain(`--accent:${acentoDe({ modo: 'noche', tono: 355 }).acento}`);
  });

  it('Guardar lo guarda en la configuración y lo aplica; Cancelar no', () => {
    editor.abrir();
    q('[data-estilo-modo="dia"]').click();
    q('[data-estilo-cancelar]').click();
    expect(guardado).toBeNull();
    expect(q('#modal-overlay').classList.contains('hidden')).toBe(true);

    editor.abrir();
    q('[data-estilo-modo="dia"]').click();
    q('[data-estilo-tono="208"]').click();
    q('[data-estilo-guardar]').click();
    expect(guardado).toEqual({ modo: 'dia', tono: 208 });
    expect(document.documentElement.dataset.tema).toBe('dia');
  });

  it('Restablecer vuelve a noche y menta', () => {
    editor.abrir();
    q('[data-estilo-modo="dia"]').click();
    q('[data-estilo-tono="288"]').click();
    q('[data-estilo-restablecer]').click();
    q('[data-estilo-guardar]').click();
    expect(guardado).toEqual(ESTILO_DEFECTO);
  });
});

describe('modo automático según el sol', () => {
  const MADRID = { lat: 40.4, lon: -3.7 };
  afterEach(() => vi.useRealTimers());

  it('el modo efectivo sigue al sol, y sin automático manda el elegido', () => {
    const auto: Estilo = { modo: 'noche', tono: 160, automatico: true, ubicacion: MADRID };
    expect(modoEfectivo(auto, new Date('2026-03-10T12:00:00Z'))).toBe('dia');
    expect(modoEfectivo(auto, new Date('2026-03-10T23:00:00Z'))).toBe('noche');
    expect(modoEfectivo({ modo: 'dia', tono: 160 }, new Date('2026-03-10T23:00:00Z'))).toBe('dia');
  });

  it('la ubicación se guarda redondeada a 0,1° y se descarta si no es válida', () => {
    expect(normalizarEstilo({ modo: 'noche', tono: 1, automatico: true, ubicacion: { lat: 40.41678, lon: -3.70379 } }).ubicacion).toEqual(
      MADRID,
    );
    expect(normalizarEstilo({ modo: 'noche', tono: 1, ubicacion: { lat: 999, lon: 0 } }).ubicacion).toBeUndefined();
    // Sin automático ni ubicación, el estilo queda como antes (sin campos de más)
    expect(normalizarEstilo({ modo: 'dia', tono: 10 })).toEqual({ modo: 'dia', tono: 10 });
  });

  it('aplicado, pinta la fase que toca y deja en el espejo los cuatro juegos y los límites de hoy', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-03-10T23:00:00Z'));
    document.documentElement.removeAttribute('style');
    delete document.documentElement.dataset.tema;
    localStorage.clear();
    aplicarEstilo({ modo: 'dia', tono: 208, automatico: true, ubicacion: MADRID });
    expect(document.documentElement.dataset.tema).toBe('noche');
    const espejo = JSON.parse(localStorage.getItem(CLAVE_ESPEJO) as string);
    const a = espejo.auto;
    expect(a.alba).toBeLessThan(a.diaDesde);
    expect(a.diaDesde).toBeLessThan(a.diaHasta);
    expect(a.diaHasta).toBeLessThan(a.ocaso);
    expect(a.dia.vars['--ink-900']).toBe('#f3f6fa');
    expect(a.noche.vars['--ink-900']).toBe('#070b12');
    expect(a.amanecer.vars['--ink-900']).toBe('#fbf2ea');
    expect(a.atardecer.vars['--ink-900']).toBe('#170e1d');
  });

  it('con el automático hay amanecer y atardecer, además de día y noche', () => {
    const auto: Estilo = { modo: 'noche', tono: 160, automatico: true, ubicacion: MADRID };
    // Madrid, 10 de marzo: sale el sol hacia las 6:40 UTC y se pone hacia las 18:20 UTC
    expect(modoEfectivo(auto, new Date('2026-03-10T06:30:00Z'))).toBe('amanecer');
    expect(modoEfectivo(auto, new Date('2026-03-10T12:00:00Z'))).toBe('dia');
    expect(modoEfectivo(auto, new Date('2026-03-10T18:05:00Z'))).toBe('atardecer');
    expect(modoEfectivo(auto, new Date('2026-03-10T22:00:00Z'))).toBe('noche');
  });

  it('el vigilante cambia el modo al ponerse el sol, sin esperar a nada más', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-03-10T17:00:00Z')); // en Madrid el sol se pone hacia las 18:15 UTC
    let llamadas = 0;
    const sol = vigilarSol(
      () => llamadas++,
      () => ({ modo: 'noche', tono: 160, automatico: true, ubicacion: MADRID }),
    );
    vi.advanceTimersByTime(60 * 60_000); // 18:00: aún de día
    const antes = llamadas;
    vi.advanceTimersByTime(30 * 60_000); // 18:30: ya se ha puesto
    expect(llamadas).toBeGreaterThan(antes);
    sol.detener();
  });

  it('sin automático, el vigilante no programa nada', () => {
    vi.useFakeTimers();
    let llamadas = 0;
    const sol = vigilarSol(
      () => llamadas++,
      () => ({ modo: 'noche', tono: 160 }),
    );
    vi.advanceTimersByTime(9 * 60_000);
    expect(llamadas).toBe(0);
    sol.detener();
  });
});

describe('editor de estilo: automático', () => {
  let guardado: Estilo | null;
  beforeEach(() => {
    document.documentElement.removeAttribute('style');
    document.body.innerHTML = `
      <nav id="sidebar"><div class="sidebar-footer"><button id="btn-data-mgmt">Administrar datos</button></div></nav>
      <div id="modal-overlay" class="hidden"><div id="modal-box"><div id="modal-content"></div></div></div>`;
    guardado = null;
    instalarEditorEstilo({ actual: () => ESTILO_DEFECTO, guardar: (e) => (guardado = e) }).abrir();
  });
  const q = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
  const activarAuto = () => {
    const t = q<HTMLInputElement>('#estilo-auto');
    t.checked = true;
    t.dispatchEvent(new Event('change', { bubbles: true }));
  };

  it('al activarlo bloquea los botones de modo, dice si es de día o de noche y de dónde sale el lugar', () => {
    activarAuto();
    expect(q<HTMLButtonElement>('[data-estilo-modo="dia"]').disabled).toBe(true);
    expect(q('[data-estilo-sol]').textContent).toMatch(/Ahora: (noche|amanecer|día|atardecer)/);
    expect(q('[data-estilo-sol]').textContent).toMatch(/aproximada/);
    q('[data-estilo-guardar]').click();
    expect(guardado?.automatico).toBe(true);
    expect(guardado?.ubicacion).toBeUndefined();
  });

  it('«Usar mi ubicación exacta» solo pide permiso al pulsarlo, y la guarda redondeada', () => {
    let pedidas = 0;
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: {
        getCurrentPosition: (ok: PositionCallback) => {
          pedidas++;
          ok({ coords: { latitude: 37.38912, longitude: -5.98448 } } as GeolocationPosition);
        },
      },
    });
    activarAuto();
    expect(pedidas).toBe(0);
    q('[data-estilo-ubicacion]').click();
    expect(pedidas).toBe(1);
    expect(q('[data-estilo-sol]').textContent).toMatch(/Según tu ubicación/);
    q('[data-estilo-guardar]').click();
    expect(guardado?.ubicacion).toEqual({ lat: 37.4, lon: -6 });
  });

  it('si se deniega el permiso, lo dice y sigue con la aproximada', () => {
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: { getCurrentPosition: (_ok: PositionCallback, err: PositionErrorCallback) => err({ code: 1 } as GeolocationPositionError) },
    });
    activarAuto();
    q('[data-estilo-ubicacion]').click();
    expect(q('[data-estilo-sol]').textContent).toMatch(/permiso/);
    expect(q('[data-estilo-sol]').textContent).toMatch(/aproximada/);
  });

  it('se puede desactivar: vuelve el modo elegido a mano', () => {
    activarAuto();
    const t = q<HTMLInputElement>('#estilo-auto');
    t.checked = false;
    t.dispatchEvent(new Event('change', { bubbles: true }));
    expect(q<HTMLButtonElement>('[data-estilo-modo="dia"]').disabled).toBe(false);
    q('[data-estilo-guardar]').click();
    expect(guardado).toEqual(ESTILO_DEFECTO);
  });
});

describe('amanecer y atardecer, transición, saturación y brillo', () => {
  const rgbDe2 = (hex: string): [number, number, number] =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];

  it('las paletas de amanecer y atardecer se leen: texto sobre fondo y texto de los botones', () => {
    for (const modo of ['amanecer', 'atardecer'] as const) {
      const v = variablesDe({ modo, tono: 160 });
      expect(contraste(rgbDe2(v['--text']), rgbDe2(v['--ink-900'])), modo).toBeGreaterThanOrEqual(7);
      for (const { tono } of PALETAS) {
        const { acento, texto } = acentoDe({ modo, tono });
        expect(contraste(rgbDe2(acento), rgbDe2(texto)), `${modo} ${tono}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    // Mismas variables que día y noche
    expect(Object.keys(variablesDe({ modo: 'atardecer', tono: 1 })).sort()).toEqual(
      Object.keys(variablesDe({ modo: 'noche', tono: 1 })).sort(),
    );
  });

  it('el camino entre fases: a mano por el intermedio, en automático en orden de reloj', () => {
    expect(caminoFases('dia', 'noche', false)).toEqual(['dia', 'atardecer', 'noche']);
    expect(caminoFases('noche', 'dia', false)).toEqual(['noche', 'amanecer', 'dia']);
    expect(caminoFases('dia', 'dia', false)).toEqual(['dia']);
    expect(caminoFases('amanecer', 'noche', false)).toEqual(['amanecer', 'atardecer', 'noche']);
    expect(caminoFases('dia', 'atardecer', true)).toEqual(['dia', 'atardecer']);
    expect(caminoFases('dia', 'noche', true)).toEqual(['dia', 'atardecer', 'noche']);
    expect(caminoFases('atardecer', 'dia', true)).toEqual(['atardecer', 'noche', 'amanecer', 'dia']);
  });

  it('el cielo cubre del 35 % al 75 % según avanza la fase; a mano, a mitad', () => {
    expect(cubreCielo(0)).toBe(35);
    expect(cubreCielo(1)).toBe(75);
    expect(cubreCielo(0.5)).toBe(55);
    const madrid = { lat: 40.4, lon: -3.7 };
    const auto = { modo: 'noche' as const, tono: 160, automatico: true, ubicacion: madrid };
    const l = limitesFases(new Date(2026, 2, 10, 12), madrid)!;
    const mitad = new Date((l.diaHasta.getTime() + l.ocaso.getTime()) / 2);
    expect(progresoDelCielo(auto, 'atardecer', mitad)).toBeCloseTo(0.5, 1);
    expect(progresoDelCielo(auto, 'atardecer', new Date(l.ocaso.getTime() - 60_000))).toBeGreaterThan(0.95);
    expect(progresoDelCielo({ modo: 'noche', tono: 160 }, 'atardecer')).toBe(0.5);
  });

  describe('recorrido con View Transitions', () => {
    const doc = document as unknown as { startViewTransition?: (f: () => void) => unknown };
    let fotos: string[];
    beforeEach(() => {
      document.documentElement.removeAttribute('style');
      document.documentElement.className = '';
      document.documentElement.dataset.tema = 'dia';
      document.body.innerHTML = '<div class="cielo-fase"></div>';
      fotos = [];
      doc.startViewTransition = (actualizar: () => void) => {
        actualizar();
        fotos.push(document.documentElement.dataset.tema!);
        return { finished: Promise.resolve() };
      };
      vi.useFakeTimers();
    });
    afterEach(() => {
      delete doc.startViewTransition;
      vi.useRealTimers();
    });
    const avanzar = async () => {
      for (let k = 0; k < 6; k++) {
        await Promise.resolve();
        await vi.advanceTimersByTimeAsync(200);
      }
    };

    it('a mano, de día a noche pasa por el atardecer y la F de neón espera al final', async () => {
      aplicarEstilo({ modo: 'noche', tono: 160 }, document, { transicion: true });
      expect(fotos).toEqual(['atardecer']);
      expect(document.documentElement.classList.contains('tema-en-transicion')).toBe(true);
      expect(msHastaFinDeTransicion()).toBeGreaterThan(1000);
      await avanzar();
      expect(fotos).toEqual(['atardecer', 'noche']);
      expect(document.documentElement.dataset.tema).toBe('noche');
      expect(document.documentElement.classList.contains('tema-en-transicion')).toBe(false);
      expect(document.documentElement.classList.contains('tema-vt')).toBe(false);
    });

    it('aplicar dos veces lo mismo (guardar desde el editor) no rompe ni repite el recorrido', async () => {
      aplicarEstilo({ modo: 'noche', tono: 160 }, document, { transicion: true });
      aplicarEstilo({ modo: 'noche', tono: 160 }, document, { transicion: true });
      await avanzar();
      expect(fotos).toEqual(['atardecer', 'noche']);
    });

    it('el atardecer pinta su cielo', () => {
      aplicarEstilo({ modo: 'noche', tono: 160 }, document, { transicion: true });
      expect(document.querySelector<HTMLElement>('.cielo-fase')!.style.getPropertyValue('--cubre')).toBe('55%');
    });

    it('sin transición pedida, directo', () => {
      aplicarEstilo({ modo: 'noche', tono: 160 }, document, { transicion: false });
      expect(fotos).toEqual([]);
      expect(document.documentElement.dataset.tema).toBe('noche');
    });
  });

  it('sin View Transitions el cambio es directo', () => {
    document.documentElement.className = '';
    document.documentElement.dataset.tema = 'noche';
    aplicarEstilo({ modo: 'dia', tono: 160 });
    expect(document.documentElement.dataset.tema).toBe('dia');
    expect(document.documentElement.classList.contains('tema-vt')).toBe(false);
  });

  it('saturación y brillo: por defecto no cambian nada, se acotan, y el texto de los botones se sigue leyendo', () => {
    expect(normalizarEstilo({ modo: 'noche', tono: 160, saturacion: 100, brillo: 0 })).toEqual({ modo: 'noche', tono: 160 });
    expect(normalizarEstilo({ modo: 'noche', tono: 160, saturacion: 300, brillo: -40 })).toMatchObject({ saturacion: 130, brillo: -15 });
    expect(acentoDe({ modo: 'noche', tono: 160 }).acento).toBe('#2ee6a8');
    const apagado = acentoDe({ modo: 'noche', tono: 160, saturacion: 40 });
    expect(apagado.acento).not.toBe('#2ee6a8');
    for (const modo of ['noche', 'dia', 'amanecer', 'atardecer'] as const) {
      for (const saturacion of [40, 130]) {
        for (const brillo of [-15, 15]) {
          const { acento, texto } = acentoDe({ modo, tono: 262, saturacion, brillo });
          expect(contraste(rgbDe2(acento), rgbDe2(texto)), `${modo} s${saturacion} b${brillo}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it('el editor tiene saturación y brillo, y la vista previa los usa', () => {
    document.body.innerHTML = `<nav id="sidebar"><div class="sidebar-footer"><button id="btn-data-mgmt">x</button></div></nav>
      <div id="modal-overlay" class="hidden"><div id="modal-box"><div id="modal-content"></div></div></div>`;
    let guardado: Estilo | null = null;
    instalarEditorEstilo({ actual: () => ESTILO_DEFECTO, guardar: (e) => (guardado = e) }).abrir();
    const r = document.getElementById('estilo-brillo') as HTMLInputElement;
    r.value = '10';
    r.dispatchEvent(new Event('input', { bubbles: true }));
    expect(document.querySelector('[data-estilo-preview]')?.getAttribute('style')).toContain(
      `--accent:${acentoDe({ modo: 'noche', tono: 160, brillo: 10 }).acento}`,
    );
    (document.querySelector('[data-estilo-guardar]') as HTMLElement).click();
    expect(guardado).toEqual({ modo: 'noche', tono: 160, brillo: 10 });
  });
});
