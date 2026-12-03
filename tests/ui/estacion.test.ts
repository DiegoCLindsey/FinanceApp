// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { estacionDe } from '@/core/estaciones';
import { frasePara, pintarEstacion } from '@/ui/estacion';

describe('píldora de estación', () => {
  it('frases para hoy, mañana y varios días', () => {
    const base = estacionDe(new Date(2026, 11, 3, 12), 40.4);
    expect(frasePara(base)).toBe('18 días para el invierno');
    expect(frasePara({ ...base, dias: 1 })).toBe('Mañana empieza el invierno');
    expect(frasePara({ ...base, siguiente: 'primavera', dias: 0 })).toBe('Hoy empieza la primavera');
  });

  it('pinta la estación en el menú y se muestra', () => {
    document.body.innerHTML = '<div id="sidebar-estacion" hidden></div>';
    pintarEstacion(40.4, new Date(2026, 11, 3, 12));
    const el = document.getElementById('sidebar-estacion')!;
    expect(el.hidden).toBe(false);
    expect(el.dataset.estacion).toBe('otono');
    expect(el.textContent).toContain('Otoño');
    expect(el.querySelector('[role=progressbar]')?.getAttribute('aria-valuenow')).toBe('80');
  });

  it('sin hueco en la página no hace nada', () => {
    document.body.innerHTML = '';
    expect(pintarEstacion(40.4)).toBeNull();
  });
});
