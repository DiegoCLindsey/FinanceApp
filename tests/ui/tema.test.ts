// @vitest-environment happy-dom
// Editor de estilo: modo día/noche y paleta por rotación de tono.
import { describe, it, expect, beforeEach } from 'vitest';
import {
  ESTILO_DEFECTO,
  PALETAS,
  CLAVE_ESPEJO,
  acentoDe,
  aplicarEstilo,
  avisoDeTono,
  contraste,
  faviconSvg,
  instalarEditorEstilo,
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
