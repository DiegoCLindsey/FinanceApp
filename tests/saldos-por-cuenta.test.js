// Saldo por cuenta con las mismas reglas que la línea total
// (FinanceMath.saldosPorCuentaAnclados): lo usan las líneas por cuenta de
// «Evolución del saldo» y los cruces de márgenes por cuenta.
import { describe, it, expect, beforeAll } from 'vitest';

let FM;
beforeAll(async () => {
  await import('../finance-math/finance-math.js');
  FM = globalThis.FinanceMath;
});

const cuenta = (id, nombre, saldoIni, historico) => ({
  _id: id, nombre, saldo: saldoIni, saldoInicial: saldoIni, fechaInicialSaldo: '2026-01-01',
  interes: 0, periodoCobro: 'mensual', activo: true, simulacion: false,
  historicoSaldos: historico.map(([fecha, saldo], i) => ({ _id: id + i, fecha, saldo })),
});
const gasto = (id, cuentaId, cuantia, tipo, dia) => ({
  _id: id, concepto: id, cuantia, tipo, tipoFrecuencia: 'mensual', frecuencia: 1,
  fechaInicio: `2026-01-${String(dia).padStart(2, '0')}`, cuenta: cuentaId, activo: true, tags: [],
});

// Dos cuentas; los saldos reales NO coinciden con lo previsto (ahí es donde
// la corrección tiene que notarse).
const cuentas = () => [
  cuenta('a', 'Caixa', 1000, [['2026-02-28', 1500], ['2026-04-30', 900], ['2026-06-15', 2000]]),
  cuenta('b', 'CRSur', 5000, [['2026-02-28', 4200], ['2026-05-31', 6100]]),
];
const gastos = [gasto('nomina', 'b', 2000, 'ingreso', 28), gasto('alquiler', 'b', 900, 'gasto', 2), gasto('luz', 'a', 80, 'gasto', 10)];
// modo: 'ciclo' (una corrección por ciclo de cobro) o 'ultimo' (solo en el último saldo real)
const config = (corregir, modo = 'ciclo') => ({
  dashboardStart: '2026-01-01', dashboardEnd: '2026-12-31', fechaReferencia: '2026-06-15',
  corregirConSaldoReal: corregir, modoCorreccion: modo,
});

describe('saldo por cuenta anclado', () => {
  for (const corregir of [false, true]) {
    it(`las cuentas suman la línea total (corregir con saldo real: ${corregir})`, () => {
      const accs = cuentas();
      const extracto = FM.generarExtracto([], gastos, accs, config(corregir), null, [], []);
      const porCuenta = FM.saldosPorCuentaAnclados(extracto, accs, config(corregir));
      expect(porCuenta).toHaveLength(extracto.length);
      // Sin corrección, en todos los puntos; con ella, desde la primera
      // corrección (antes, la línea total arrastra el salto que corrige).
      const desde = corregir ? extracto.findIndex((ev) => ev.sourceType === 'ajuste-saldo-real') : 0;
      expect(desde).toBeGreaterThanOrEqual(0);
      extracto.forEach((ev, i) => {
        if (i < desde) return;
        const suma = Object.values(porCuenta[i].saldos).reduce((s, v) => s + v, 0);
        expect(suma, `${ev.fecha} ${ev.concepto}`).toBeCloseTo(ev.saldoAcum, 6);
      });
    });
  }

  it('con la corrección, antes de la primera no deriva: cada cuenta llega a ella con su saldo real', () => {
    const accs = cuentas();
    const extracto = FM.generarExtracto([], gastos, accs, config(true), null, [], []);
    const porCuenta = FM.saldosPorCuentaAnclados(extracto, accs, config(true));
    const k = extracto.findIndex((ev) => ev.sourceType === 'ajuste-saldo-real');
    expect(k).toBeGreaterThan(0);
    const f = extracto[k].fecha;
    // Justo antes de la primera corrección, cada cuenta ya vale lo real: no hay
    // deriva acumulada desde el ancla, que está meses después.
    expect(porCuenta[k - 1].saldos.a).toBeCloseTo(FM.saldoEnFecha(accs[0], f), 6);
    expect(porCuenta[k - 1].saldos.b).toBeCloseTo(FM.saldoEnFecha(accs[1], f), 6);
  });

  it('con la corrección, cada cuenta vuelve a SU saldo real en cada punto de corrección', () => {
    const accs = cuentas();
    const extracto = FM.generarExtracto([], gastos, accs, config(true), null, [], []);
    const porCuenta = FM.saldosPorCuentaAnclados(extracto, accs, config(true));
    const i = extracto.findIndex((ev) => ev.sourceType === 'ajuste-saldo-real' && ev.fecha === '2026-04-30');
    expect(i).toBeGreaterThanOrEqual(0);
    expect(porCuenta[i].saldos.a).toBeCloseTo(FM.saldoEnFecha(accs[0], '2026-04-30'), 6);
    expect(porCuenta[i].saldos.b).toBeCloseTo(FM.saldoEnFecha(accs[1], '2026-04-30'), 6);
  });

  it('en el ancla cada cuenta vale su saldo real (no el de hoy al principio del periodo)', () => {
    const accs = cuentas();
    const extracto = FM.generarExtracto([], gastos, accs, config(false), null, [], []);
    const porCuenta = FM.saldosPorCuentaAnclados(extracto, accs, config(false));
    // Último evento antes o en el ancla (15 jun): el saldo de cada cuenta allí es el real.
    const i = extracto.map((e) => e.fecha <= '2026-06-15').lastIndexOf(true);
    expect(porCuenta[i].saldos.a).toBeCloseTo(FM.saldoEnFecha(accs[0], '2026-06-15'), 6);
    expect(porCuenta[i].saldos.b).toBeCloseTo(FM.saldoEnFecha(accs[1], '2026-06-15'), 6);
  });

  it('modo «último saldo real»: las cuentas suman el total en TODOS los puntos, y en la corrección cada una vale su saldo real', () => {
    const accs = cuentas();
    const cfg = config(true, 'ultimo');
    const extracto = FM.generarExtracto([], gastos, accs, cfg, null, [], []);
    const porCuenta = FM.saldosPorCuentaAnclados(extracto, accs, cfg);
    extracto.forEach((ev, i) => {
      const suma = Object.values(porCuenta[i].saldos).reduce((s, v) => s + v, 0);
      expect(suma, `${ev.fecha} ${ev.concepto}`).toBeCloseTo(ev.saldoAcum, 6);
    });
    const k = extracto.findIndex((ev) => ev.sourceType === 'ajuste-saldo-real');
    expect(k).toBeGreaterThan(0);
    const f = extracto[k].fecha;
    expect(porCuenta[k].saldos.a).toBeCloseTo(FM.saldoEnFecha(accs[0], f), 6);
    expect(porCuenta[k].saldos.b).toBeCloseTo(FM.saldoEnFecha(accs[1], f), 6);
  });
});
