// Salida y puesta del sol (core/sol), para el modo día/noche automático.
import { describe, it, expect } from 'vitest';
import { esDeDia, horasSol, proximoCambio, ubicacionPorZona } from '@/core/sol';

const MADRID = { lat: 40.4168, lon: -3.7038 };
const minutosUTC = (d: Date) => d.getUTCHours() * 60 + d.getUTCMinutes();
const cerca = (real: Date, hhmmUTC: string, margen = 4) => {
  const [h, m] = hhmmUTC.split(':').map(Number);
  expect(Math.abs(minutosUTC(real) - (h * 60 + m))).toBeLessThanOrEqual(margen);
};

describe('horas del sol', () => {
  it('Madrid en el solsticio de verano: sale a las 6:44 y se pone a las 21:48 (hora peninsular)', () => {
    const h = horasSol(new Date('2026-06-21T12:00:00Z'), MADRID);
    if (h.tipo !== 'normal') throw new Error('debería haber salida y puesta');
    cerca(h.salida, '04:44');
    cerca(h.puesta, '19:48');
  });

  it('Madrid en el solsticio de invierno: 8:33 y 17:51', () => {
    const h = horasSol(new Date('2026-12-21T12:00:00Z'), MADRID);
    if (h.tipo !== 'normal') throw new Error('debería haber salida y puesta');
    cerca(h.salida, '07:33');
    cerca(h.puesta, '16:51');
  });

  it('en el hemisferio sur el verano es en diciembre (Buenos Aires)', () => {
    const h = horasSol(new Date('2026-12-21T12:00:00Z'), { lat: -34.6, lon: -58.38 });
    if (h.tipo !== 'normal') throw new Error('debería haber salida y puesta');
    cerca(h.salida, '08:38', 6);
    cerca(h.puesta, '23:06', 6);
  });

  it('sol de medianoche y noche polar', () => {
    const tromso = { lat: 69.65, lon: 18.96 };
    expect(horasSol(new Date('2026-06-21T12:00:00Z'), tromso)).toEqual({ tipo: 'siempre', modo: 'dia' });
    expect(horasSol(new Date('2026-12-21T12:00:00Z'), tromso)).toEqual({ tipo: 'siempre', modo: 'noche' });
  });
});

describe('día o noche, y el próximo cambio', () => {
  it('a mediodía es de día y a medianoche de noche', () => {
    expect(esDeDia(new Date('2026-03-10T12:00:00Z'), MADRID)).toBe(true);
    expect(esDeDia(new Date('2026-03-10T23:30:00Z'), MADRID)).toBe(false);
  });

  it('el próximo cambio de día es la puesta, y de noche la salida', () => {
    const tarde = proximoCambio(new Date('2026-12-21T12:00:00Z'), MADRID) as Date;
    cerca(tarde, '16:51');
    const madrugada = proximoCambio(new Date('2026-12-21T02:00:00Z'), MADRID) as Date;
    cerca(madrugada, '07:33');
  });

  it('en pleno verano polar no cambia en días', () => {
    expect(proximoCambio(new Date('2026-06-21T12:00:00Z'), { lat: 78.2, lon: 15.6 })).toBeNull();
  });
});

describe('ubicación aproximada por la zona horaria', () => {
  it('las zonas conocidas dan su ciudad', () => {
    expect(ubicacionPorZona('Europe/Madrid', -60)).toEqual({ lat: 40.4, lon: -3.7, conocida: true });
    expect(ubicacionPorZona('Atlantic/Canary', 0).conocida).toBe(true);
  });
  it('las demás, por el desfase horario', () => {
    const u = ubicacionPorZona('Asia/Tokyo', -540);
    expect(u.conocida).toBe(false);
    expect(u.lon).toBe(135);
  });
});
