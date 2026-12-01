// @vitest-environment happy-dom
// Iconos del sidebar: emoji o SVG, según lo que declare cada vista.
import { describe, it, expect, beforeEach } from 'vitest';
import { createFeatureRegistry } from '@/app/feature-registry';

describe('icono del botón del sidebar', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <ul><li class="nav-section"></li></ul>
      <div class="view-container"></div>`;
  });

  it('con emoji pinta el emoji y no el SVG', () => {
    const reg = createFeatureRegistry({ document });
    reg.register({ id: 'loans', route: 'loans', nombre: 'Préstamos', iconoPath: 'M0 0h1', iconoEmoji: '🏦', mount() {} });
    const btn = document.querySelector('.nav-btn[data-view="loans"]') as HTMLElement;
    expect(btn.querySelector('.nav-emoji')?.textContent).toBe('🏦');
    expect(btn.querySelector('.nav-emoji')?.getAttribute('aria-hidden')).toBe('true');
    expect(btn.querySelector('svg')).toBeNull();
    expect(btn.textContent).toContain('Préstamos');
  });

  it('sin emoji sigue pintando el SVG', () => {
    const reg = createFeatureRegistry({ document });
    reg.register({ id: 'x', route: 'x', nombre: 'X', iconoPath: 'M0 0h1', mount() {} });
    const btn = document.querySelector('.nav-btn[data-view="x"]') as HTMLElement;
    expect(btn.querySelector('svg path')?.getAttribute('d')).toBe('M0 0h1');
    expect(btn.querySelector('.nav-emoji')).toBeNull();
  });
});
