// La línea del saldo no puede depender del zoom: la misma fecha tiene que dar
// el mismo saldo previsto mirando ±12 meses que ±24. Antes, «Simulación desde»
// se recortaba al inicio de la ventana: con ±12M la previsión se anclaba en otro
// sitio que con ±24M y las líneas no coincidían.
import { describe, it, expect, beforeAll } from 'vitest';

let FM;
beforeAll(async () => {
  await import('../finance-math/finance-math.js');
  FM = globalThis.FinanceMath;
});

// Saldos reales cada mes que NO cuadran con lo previsto (el gasto real es mayor)
const historico = [];
for (let m = 0; m < 24; m++) {
  const d = new Date(2025, m, 15);
  historico.push({ fecha: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-15`, saldo: 8000 - m * 150 });
}
const cuenta = { _id: 'c', nombre: 'Cuenta', activo: true, esCuentaPrincipal: true, saldoInicial: 8000, fechaInicialSaldo: '2025-01-01', historicoSaldos: historico, interes: 0 };
const gastos = [
  { _id: 'n', concepto: 'Nómina', cuantia: 2000, tipo: 'ingreso', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2025-01-28', cuenta: 'c', activo: true, tags: [] },
  { _id: 'a', concepto: 'Alquiler', cuantia: 1900, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2025-01-02', cuenta: 'c', activo: true, tags: [] },
];
const ventana = (desde, hasta, extra) => ({ dashboardStart: desde, dashboardEnd: hasta, fechaReferencia: '2025-01-01', ...extra });
const porFecha = (ext) => {
  const m = new Map();
  for (const e of ext) m.set(e.fecha, e.saldoAcum); // el último del día
  return m;
};

describe('la previsión no depende de la ventana mirada', () => {
  for (const [nombre, extra] of [
    ['sin corregir', {}],
    ['corrigiendo con el último saldo real', { corregirConSaldoReal: true }],
  ]) {
    it(`±12M y ±24M dan el mismo saldo en las fechas comunes (${nombre})`, () => {
      const corto = porFecha(FM.generarExtracto([], gastos, [cuenta], ventana('2025-12-03', '2027-12-03', extra), null, []));
      const largo = porFecha(FM.generarExtracto([], gastos, [cuenta], ventana('2024-12-03', '2028-12-03', extra), null, []));
      let comunes = 0;
      for (const [fecha, saldo] of corto) {
        if (!largo.has(fecha)) continue;
        comunes++;
        expect(saldo, fecha).toBeCloseTo(largo.get(fecha), 6);
      }
      expect(comunes).toBeGreaterThan(20);
    });
  }
});
