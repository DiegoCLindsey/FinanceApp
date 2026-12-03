import { describe, expect, it } from 'vitest';
import { estacionDe, iniciosDelAno } from '@/core/estaciones';

describe('estaciones', () => {
  it('equinoccios y solsticios de 2026 con la fecha correcta (UTC)', () => {
    const d = iniciosDelAno(2026).map((x) => x.toISOString().slice(0, 10));
    expect(d).toEqual(['2026-03-20', '2026-06-21', '2026-09-23', '2026-12-21']);
  });

  it('3 de diciembre en Madrid: otoño, 18 días para el invierno', () => {
    const e = estacionDe(new Date(2026, 11, 3, 12), 40.4);
    expect(e.estacion).toBe('otono');
    expect(e.siguiente).toBe('invierno');
    expect(e.dias).toBe(18);
    expect(e.progreso).toBeGreaterThan(0.75);
    expect(e.progreso).toBeLessThan(0.85);
  });

  it('enero sigue siendo el invierno que empezó en diciembre', () => {
    const e = estacionDe(new Date(2027, 0, 10, 12), 40.4);
    expect(e.estacion).toBe('invierno');
    expect(e.siguiente).toBe('primavera');
  });

  it('en el hemisferio sur van al revés', () => {
    const e = estacionDe(new Date(2026, 11, 3, 12), -34.6);
    expect(e.estacion).toBe('primavera');
    expect(e.siguiente).toBe('verano');
  });

  it('final de diciembre ya es invierno y apunta a la primavera del año siguiente', () => {
    const e = estacionDe(new Date(2026, 11, 28, 12), 40.4);
    expect(e.estacion).toBe('invierno');
    expect(e.cambio.getFullYear()).toBe(2027);
  });
});
