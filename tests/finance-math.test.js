// ── Tests de caracterización del núcleo de cálculo (Fase 0, tarea 0.3) ─────────
// Fijan el comportamiento ACTUAL de finance-math/finance-math.js contra el código real.
// Son el contrato de paridad durante el refactor (docs/02-plan-refactor.md):
// si uno de estos tests rompe, el refactor ha cambiado un resultado numérico.
// Los valores esperados se capturaron ejecutando el código en el commit 260955a.
import { describe, it, expect, beforeAll } from 'vitest';

let FM;
beforeAll(async () => {
  await import('../finance-math/finance-math.js');
  FM = globalThis.FinanceMath;
});

describe('préstamos', () => {
  it('cuotaMensual: sistema francés', () => {
    expect(FM.cuotaMensual(100000, 3, 360)).toBeCloseTo(421.60403372945603, 8);
  });
  it('cuotaMensual: tipo 0% divide capital entre meses', () => {
    expect(FM.cuotaMensual(12000, 0, 24)).toBe(500);
  });
  it('calcTAE con y sin comisión de apertura', () => {
    expect(FM.calcTAE(10000, 5, 60, 1)).toBeCloseTo(5.551204658328057, 8);
    expect(FM.calcTAE(10000, 5, 60, 0)).toBeCloseTo(5.116189788173298, 8);
  });
  it('tablaAmortizacion: liquida el capital en el plazo', () => {
    const tabla = FM.tablaAmortizacion(10000, 4, 12, '2026-01-10');
    expect(tabla).toHaveLength(12);
    expect(tabla.reduce((s, r) => s + r.interes, 0)).toBeCloseTo(217.988503466955, 8);
    expect(tabla.reduce((s, r) => s + r.amortizacion, 0)).toBeCloseTo(10000, 6);
    expect(tabla[tabla.length - 1].capitalPendiente).toBe(0);
  });
  it('tablaAmortizacion: amortización parcial tipo plazo reduce intereses y añade comisión', () => {
    const tabla = FM.tablaAmortizacion(10000, 4, 24, '2026-01-10', 1,
      [{ fecha: '2026-06-01', cantidad: 3000, tipo: 'plazo' }], {});
    expect(tabla).toHaveLength(18); // 17 cuotas + 1 fila AMORT
    expect(tabla.filter(r => r.esAmortizacion)).toHaveLength(1);
    expect(tabla.reduce((s, r) => s + r.interes, 0)).toBeCloseTo(259.62871125084985, 8);
    expect(tabla.reduce((s, r) => s + r.comisionAmort, 0)).toBeCloseTo(30, 8);
  });
  it('resumenPrestamo: totales y fecha fin', () => {
    const r = FM.resumenPrestamo({ capital: 150000, tin: 2.5, meses: 300, fechaInicio: '2025-03-01', comisionApertura: 0.5, comisionAmort: 0, amortizaciones: [] });
    expect(r.cuota).toBeCloseTo(672.9251011149062, 8);
    expect(r.totalIntereses).toBeCloseTo(51877.53033448199, 6);
    expect(r.tae).toBeCloseTo(2.574587620055846, 8);
    expect(r.costoTotal).toBeCloseTo(52627.53033448199, 6);
    expect(r.fechaFin).toBe('2050-02-01');
    expect(r.mesesReales).toBe(300);
  });
});

describe('día de pago efectivo', () => {
  it('dia:N con clamp a fin de mes', () => {
    expect(FM.resolverDiaEfectivo(2026, 1, 'dia:31')).toBe('2026-02-28');
    expect(FM.resolverDiaEfectivo(2026, 0, 'dia:31')).toBe('2026-01-31');
  });
  it('dia:ultimo', () => {
    expect(FM.resolverDiaEfectivo(2026, 1, 'dia:ultimo')).toBe('2026-02-28');
  });
  it('nthweekday: primer lunes y último viernes', () => {
    expect(FM.resolverDiaEfectivo(2026, 6, 'nthweekday:1:1')).toBe('2026-07-06');
    expect(FM.resolverDiaEfectivo(2026, 6, 'nthweekday:-1:5')).toBe('2026-07-31');
  });
  it('sin diaPago devuelve null / fecha intacta', () => {
    expect(FM.resolverDiaEfectivo(2026, 3, '')).toBeNull();
    expect(FM.ajustarFechaPago('2026-04-07', '')).toBe('2026-04-07');
  });
});

describe('IRPF y fiscalidad', () => {
  it('calcIRPF: tramos progresivos', () => {
    expect(FM.calcIRPF(30000, [[0, 19], [12450, 24], [20200, 30]])).toBeCloseTo(7165.5, 8);
    expect(FM.calcIRPF(0, [[0, 19], [12450, 24]])).toBe(0);
  });
  it('calcBaseImponibleTrabajo: SS 6,35% + art.19.2 + reducción art.20', () => {
    expect(FM.calcBaseImponibleTrabajo(20000, 0)).toBeCloseTo(10922.5, 8);
    expect(FM.calcBaseImponibleTrabajo(20000, 2400)).toBeCloseTo(7028, 8);
    expect(FM.calcBaseImponibleTrabajo(15000, 0)).toBeCloseTo(4745.5, 8);
  });
  it('calcGananciasCapital: tramos del ahorro y plusvalía no positiva', () => {
    expect(FM.calcGananciasCapital(10000, [[0, 19], [6000, 21], [50000, 23], [200000, 27], [300000, 28]])).toBeCloseTo(1980, 8);
    expect(FM.calcGananciasCapital(-5, null)).toBe(0);
    expect(FM.calcGananciasCapital(0, null)).toBe(0);
  });
  it('calcImpuestoPension: grava solo el beneficio proporcional retirado', () => {
    const acc = { modeloFondo: 'pension', impuestoRetirada: 30, saldoInicial: 0, historicoSaldos: [{ fecha: '2026-01-01', saldo: 12000 }], aportaciones: [{ fecha: '2020-01-01', cantidad: 10000 }] };
    // beneficio 2000/12000; retiro 6000 → beneficio retirado 1000 → 30% = 300
    expect(FM.calcImpuestoPension(acc, 6000)).toBe(300);
  });
});

describe('inflación', () => {
  it('calcFactorInflacion: un año completo ≈ tasa anual (año de 365.25 días)', () => {
    expect(FM.calcFactorInflacion([{ year: 2026, tasa: 2 }], '2026-01-01', '2027-01-01')).toBeCloseTo(1.019986174850818, 10);
  });
  it('calcFactorInflacion: compone tasas de años distintos', () => {
    expect(FM.calcFactorInflacion([{ year: 2026, tasa: 2 }, { year: 2027, tasa: 4 }], '2026-07-01', '2027-07-01')).toBeCloseTo(1.0298485214315334, 10);
  });
  it('calcFactorInflacion: rango invertido o sin periodos → 1', () => {
    expect(FM.calcFactorInflacion([{ year: 2026, tasa: 2 }], '2027-01-01', '2026-01-01')).toBe(1);
    expect(FM.calcFactorInflacion([], '2026-01-01', '2027-01-01')).toBe(1);
  });
  it('calcTipoRealFisher', () => {
    expect(FM.calcTipoRealFisher(3, 2)).toBeCloseTo(0.9803921568627416, 10);
  });
});

describe('proyección de gastos', () => {
  it('mensual: respeta fechaInicio y rango', () => {
    const evs = FM.proyectarGastos([{ _id: 'g1', activo: true, concepto: 'Gym', cuantia: 50, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2026-01-15', tags: ['ocio'] }], '2026-01-01', '2026-06-30');
    expect(evs).toHaveLength(6);
    expect(evs[0].fecha).toBe('2026-01-15');
    expect(evs[5].fecha).toBe('2026-06-15');
  });
  it('mensual cada 2 meses con fechaInicio anterior al rango y fechaFin', () => {
    const evs = FM.proyectarGastos([{ _id: 'g2', activo: true, concepto: 'X', cuantia: 100, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 2, fechaInicio: '2025-11-10', fechaFin: '2026-03-31', tags: [] }], '2026-01-01', '2026-12-31');
    expect(evs.map(e => e.fecha)).toEqual(['2026-01-10', '2026-03-10']);
  });
  it('diaria cada N días alinea el primer evento dentro del rango', () => {
    const evs = FM.proyectarGastos([{ _id: 'g3', activo: true, concepto: 'D', cuantia: 10, tipo: 'gasto', tipoFrecuencia: 'diaria', frecuencia: 10, fechaInicio: '2026-01-01', tags: [] }], '2026-01-15', '2026-02-15');
    expect(evs.map(e => e.fecha)).toEqual(['2026-01-21', '2026-01-31', '2026-02-10']);
  });
  it('extraordinario: solo si cae dentro del rango', () => {
    const gasto = { _id: 'g5', activo: true, concepto: 'E', cuantia: 999, tipo: 'gasto', tipoFrecuencia: 'extraordinario', fechaInicio: '2026-05-01', tags: [] };
    expect(FM.proyectarGastos([gasto], '2026-01-01', '2026-12-31')).toHaveLength(1);
    expect(FM.proyectarGastos([gasto], '2026-06-01', '2026-12-31')).toHaveLength(0);
  });
  it('proyecta la cuantía configurada aunque arrastre un historialPrecios viejo (v7)', () => {
    // Antes de v7 el motor usaba en silencio la media del último año del
    // historial. Ese comportamiento se retiró: la contabilidad real es ahora la
    // fuente del pasado y "sugerir ajuste" quien propone cambiar la cuantía.
    const evs = FM.proyectarGastos([{ _id: 'g4', activo: true, concepto: 'H', cuantia: 80, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2026-01-01', tags: [], historialPrecios: [{ fecha: '2025-06-01', cuantia: 90 }, { fecha: '2025-09-01', cuantia: 110 }] }], '2026-01-01', '2026-01-31');
    expect(evs[0].cuantia).toBe(80);
  });
  it('gasto inactivo no genera eventos', () => {
    expect(FM.proyectarGastos([{ _id: 'g6', activo: false, concepto: 'off', cuantia: 10, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2026-01-01', tags: [] }], '2026-01-01', '2026-12-31')).toHaveLength(0);
  });
});

describe('saldos con ancla saldoInicial/fechaInicialSaldo', () => {
  const acc = { saldoInicial: 1000, fechaInicialSaldo: '2026-01-10', historicoSaldos: [{ fecha: '2025-12-01', saldo: 500 }, { fecha: '2026-02-01', saldo: 1500 }] };
  it('antes del ancla usa historicoSaldos crudo', () => {
    expect(FM.saldoEnFecha(acc, '2025-12-15')).toBe(500);
    expect(FM.saldoEnFecha(acc, '2025-01-01')).toBe(0);
  });
  it('en el ancla y después: el ancla supera a los puntos previos', () => {
    expect(FM.saldoEnFecha(acc, '2026-01-10')).toBe(1000);
    expect(FM.saldoEnFecha(acc, '2026-03-01')).toBe(1500);
  });
  it('saldoRealCuenta: último punto de control', () => {
    expect(FM.saldoRealCuenta(acc)).toBe(1500);
    expect(FM.saldoRealCuenta({ saldoInicial: 42, historicoSaldos: [] })).toBe(42);
  });
});

describe('salud financiera', () => {
  it('métricas derivadas y semáforos con umbrales por defecto', () => {
    const s = FM.calcSaludFinanciera({ ingresos: 3000, cuotas: 600, cuotasHipoteca: 500, gastosBasicos: 900, gastosOtros: 600, amortizaciones: 0 }, {});
    expect(s.tasaAhorro).toBe(30);
    expect(s.dti).toBe(20);
    expect(s.pctNecesidades).toBe(50);
    expect(s.semAhorro).toBe('verde');
    expect(s.semDTI).toBe('verde');
  });
  it('sin ingresos → métricas null y semáforos neutrales', () => {
    const s = FM.calcSaludFinanciera({ ingresos: 0, cuotas: 100, gastosBasicos: 50, gastosOtros: 0, amortizaciones: 0, cuotasHipoteca: 0 }, {});
    expect(s.tasaAhorro).toBeNull();
    expect(s.semAhorro).toBe('neutral');
    expect(s.semDTI).toBe('neutral');
  });
});

describe('generarExtracto (integración)', () => {
  const accounts = [{ _id: 'default', nombre: 'Default', activo: true, esCuentaPrincipal: true, saldoInicial: 5000, fechaInicialSaldo: '2026-01-01', historicoSaldos: [], interes: 0 }];
  const loans = [{ _id: 'l1', nombre: 'Coche', activo: true, capital: 12000, tin: 5, meses: 48, fechaInicio: '2025-06-01', comisionApertura: 0, comisionAmort: 0, amortizaciones: [], cuenta: 'default' }];
  const expenses = [
    { _id: 'e1', activo: true, concepto: 'Alquiler', cuantia: 800, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2025-01-01', tags: ['vivienda'], cuenta: 'default' },
    { _id: 'e2', activo: true, concepto: 'Ingreso extra', cuantia: 1500, tipo: 'ingreso', tipoFrecuencia: 'extraordinario', fechaInicio: '2026-03-10', tags: [], cuenta: 'default' },
  ];
  const nominas = [{ _id: 'n1', nombre: 'Sueldo', activo: true, bruto: 30000, nPagas: 12, irpfModo: 'manual', irpfPct: 15, representacion: 'simplificado', fechaInicio: '2025-01-05', cuenta: 'default', tags: [], grupoNomina: '' }];
  const config = { dashboardStart: '2026-01-01', dashboardEnd: '2026-06-30', fechaReferencia: '2026-01-01', tramos_irpf: [[0, 19], [12450, 24], [20200, 30], [35200, 37], [60000, 45], [300000, 47]] };

  it('compone gastos + préstamos + nóminas con saldo acumulado anclado', () => {
    const ext = FM.generarExtracto(loans, expenses, accounts, config, null, nominas);
    expect(ext).toHaveLength(19); // 6 alquiler + 1 extra + 6 cuotas + 6 nóminas
    const byType = {};
    ext.forEach(e => { byType[e.sourceType] = (byType[e.sourceType] || 0) + 1; });
    expect(byType).toEqual({ expense: 7, loan: 6, nomina: 6 });
    // Primer evento arranca del saldo ancla (5000 − 800 alquiler)
    expect(ext[0]).toMatchObject({ fecha: '2026-01-01', sourceId: 'e1', delta: -800, saldoAcum: 4200 });
    // Nómina neta simplificada: 2500 − SS 6,35% (158,75) − IRPF 15% (375) = 1966,25
    expect(ext.find(e => e.sourceType === 'nomina').cuantia).toBeCloseTo(1966.25, 8);
    expect(ext[ext.length - 1].saldoAcum).toBeCloseTo(11839.390862913446, 6);
  });

  it('invariante: saldo final = saldo ancla + suma de deltas', () => {
    const ext = FM.generarExtracto(loans, expenses, accounts, config, null, nominas);
    const sumDeltas = ext.reduce((s, e) => s + e.delta, 0);
    expect(ext[ext.length - 1].saldoAcum).toBeCloseTo(5000 + sumDeltas, 6);
  });

  it('detectarPuntosCriticos sobre el extracto: sin cruces con estos datos', () => {
    const ext = FM.generarExtracto(loans, expenses, accounts, config, null, nominas);
    expect(FM.detectarPuntosCriticos(ext, 0)).toHaveLength(0);
    // Con colchón de 6000 hay al menos una entrada bajo_colchon y una recuperación
    const pts = FM.detectarPuntosCriticos(ext, 6000);
    expect(pts.some(p => p.tipo === 'bajo_colchon')).toBe(true);
    expect(pts.some(p => p.tipo === 'recuperacion_colchon')).toBe(true);
  });
});

// Regresión: el dinero que se perdía en el hueco entre el último saldo real y
// la fecha desde la que se simula. Los saldos reales se conocen por semanas; si
// la ventana empieza un día que no es un punto de control, lo que pasó entre el
// punto y ese día no estaba ni en el saldo ni en la proyección, y la línea
// estimada arrancaba muy por debajo de la real.
describe('generarExtracto: el ancla es la fecha del último saldo real', () => {
  // Punto de control el domingo 26 de julio; la ventana empieza el 1 de agosto.
  const accounts = [{ _id: 'default', nombre: 'Cuenta', activo: true, esCuentaPrincipal: true,
    saldoInicial: 1000, fechaInicialSaldo: '2026-01-01', interes: 0,
    historicoSaldos: [{ fecha: '2026-07-26', saldo: 3813.75 }] }];
  // Nómina del día 31: cae en el hueco entre el punto y el inicio de la ventana.
  const expenses = [
    { _id: 'i1', activo: true, concepto: 'Nómina', cuantia: 2000, tipo: 'ingreso', tipoFrecuencia: 'mensual',
      frecuencia: 1, diaPago: 'dia:31', fechaInicio: '2026-01-31', tags: [], cuenta: 'default' },
    { _id: 'g1', activo: true, concepto: 'Alquiler', cuantia: 500, tipo: 'gasto', tipoFrecuencia: 'mensual',
      frecuencia: 1, diaPago: 'dia:5', fechaInicio: '2026-01-05', tags: [], cuenta: 'default' },
  ];
  const config = { dashboardStart: '2026-08-01', dashboardEnd: '2026-08-31', fechaReferencia: '2026-08-01' };

  it('la nómina del 31 de julio cuenta, aunque sea anterior al periodo', () => {
    const ext = FM.generarExtracto([], expenses, accounts, config, null, []);
    const alquiler = ext.find(e => e.sourceId === 'g1');
    // 3813,75 (26 de julio) + 2000 (nómina del 31) − 500 (alquiler del 5) = 5313,75
    expect(alquiler.saldoAcum).toBeCloseTo(5313.75, 6);
  });

  it('el extracto sigue siendo solo el periodo pedido', () => {
    const ext = FM.generarExtracto([], expenses, accounts, config, null, []);
    expect(ext.every(e => e.fecha >= '2026-08-01' && e.fecha <= '2026-08-31')).toBe(true);
  });

  it('sin hueco (la fecha pedida es un punto de control) el resultado no cambia', () => {
    const enPunto = { ...config, dashboardStart: '2026-07-26', fechaReferencia: '2026-07-26' };
    const ext = FM.generarExtracto([], expenses, accounts, enPunto, null, []);
    const primero = ext[0];
    expect(primero.fecha).toBe('2026-07-31');
    expect(primero.saldoAcum).toBeCloseTo(5813.75, 6);
  });

  it('fechaUltimoSaldoConocido devuelve la fecha del dato, no la pedida', () => {
    expect(FM.fechaUltimoSaldoConocido(accounts, '2026-08-01')).toBe('2026-07-26');
    expect(FM.fechaUltimoSaldoConocido(accounts, '2026-07-01')).toBe('2026-01-01'); // el ancla saldoInicial
    expect(FM.fechaUltimoSaldoConocido([], '2026-08-01')).toBe('');
  });
});

describe('utilidades', () => {
  it('eur formatea en es-ES', () => {
    // Normaliza espacios (Intl usa NBSP/NNBSP segun version de ICU)
    expect(FM.eur(1234.5).replace(/\s/g, '')).toBe('1234,50\u20ac');
    expect(FM.eur(null).replace(/\s/g, '')).toBe('0,00\u20ac');
  });
  it('sumarPorTags ignora transferencias y amortizaciones', () => {
    const m = FM.sumarPorTags([
      { tipo: 'gasto', tags: ['a'], cuantia: 10, sourceType: 'expense' },
      { tipo: 'gasto', tags: ['a'], cuantia: 5, sourceType: 'transfer-out' },
      { tipo: 'gasto', tags: ['a'], cuantia: 7, sourceType: 'loan-amort' },
      { tipo: 'gasto', tags: [], cuantia: 3, sourceType: 'expense' },
    ], 'gasto');
    expect(m.get('a')).toBe(10);
    expect(m.get('sin_tag')).toBeUndefined(); // tags:[] no itera → no cae en sin_tag
  });
});

// Regresión de la línea Histórico aplanada (PR #93): «↻ Actualizar saldo base»
// mueve fechaInicialSaldo/saldoInicial de todas las cuentas a hoy. Los puntos
// de control anteriores a esa ancla siguen siendo el saldo real de su fecha; si
// se descartaran, toda la serie pasada se sustituiría por el saldo de hoy
// repetido y la curva real saldría plana.
describe('saldoEnFecha: mover el ancla a hoy no borra el histórico anterior', () => {
  const cuenta = {
    activo: true,
    saldoInicial: 5000,          // saldo de hoy, escrito por «actualizar saldo base»
    fechaInicialSaldo: '2026-09-01',
    historicoSaldos: [
      { fecha: '2026-06-07', saldo: 3000 },
      { fecha: '2026-07-05', saldo: 3500 },
    ],
  };

  it('cada fecha pasada conserva su punto, no el saldo de hoy', () => {
    expect(FM.saldoEnFecha(cuenta, '2026-06-30')).toBe(3000);
    expect(FM.saldoEnFecha(cuenta, '2026-07-20')).toBe(3500);
  });

  it('desde el ancla en adelante manda el saldo nuevo', () => {
    expect(FM.saldoEnFecha(cuenta, '2026-09-01')).toBe(5000);
    expect(FM.saldoEnFecha(cuenta, '2026-09-30')).toBe(5000);
  });

  it('antes del primer punto no se inventa el saldo de hoy', () => {
    expect(FM.saldoEnFecha(cuenta, '2026-01-01')).toBe(0);
  });
});

describe('reserva para imprevistos en la proyección', () => {
  const accounts = [{ _id: 'default', activo: true, esCuentaPrincipal: true, saldoInicial: 1000, fechaInicialSaldo: '2026-11-01', historicoSaldos: [] }];
  const config = { dashboardStart: '2026-11-01', dashboardEnd: '2027-01-15', fechaReferencia: '2026-11-01' };
  const reserva = { mediaMensual: 100, hoy: '2026-11-20', pendienteMesActual: 40 };

  it('aparta lo que falta este mes (hoy) y la media el día 1 de cada mes siguiente', () => {
    const ext = FM.generarExtracto([], [], accounts, { ...config, reservaImprevistos: reserva }, null, []);
    const r = ext.filter(e => e.sourceType === 'imprevisto-estimado');
    expect(r.map(e => [e.fecha, e.cuantia])).toEqual([['2026-11-20', 40], ['2026-12-01', 100], ['2027-01-01', 100]]);
    expect(r.every(e => e.tipo === 'gasto' && e.cuenta === 'default')).toBe(true);
    expect(ext[ext.length - 1].saldoAcum).toBeCloseTo(1000 - 240, 6);
  });

  it('sin la opción no aparece; y nunca antes de hoy', () => {
    expect(FM.generarExtracto([], [], accounts, config, null, []).some(e => e.sourceType === 'imprevisto-estimado')).toBe(false);
    const ext = FM.generarExtracto([], [], accounts, { ...config, reservaImprevistos: { ...reserva, hoy: '2026-12-10', pendienteMesActual: 0 } }, null, []);
    expect(ext.filter(e => e.sourceType === 'imprevisto-estimado').map(e => e.fecha)).toEqual(['2027-01-01']);
  });
});

describe('previsión corregida con saldo real, por ciclos (la que usa la medida de la precisión)', () => {
  // 1000 € el 1 de enero; un gasto de 100 € el día 5 de cada mes. Saldos reales:
  // 31 de enero 700 (se preveían 900); en febrero dos, manda el último: 650.
  const cuenta = (extra = {}) => ({
    _id: 'default', nombre: 'Nómina', activo: true, esCuentaPrincipal: true, saldoInicial: 1000, fechaInicialSaldo: '2026-01-01',
    historicoSaldos: [{ fecha: '2026-01-31', saldo: 700 }, { fecha: '2026-02-15', saldo: 600 }, { fecha: '2026-02-28', saldo: 650 }],
    ...extra,
  });
  const gastos = [{ _id: 'g', activo: true, concepto: 'Gasto', cuantia: 100, tipo: 'gasto', tipoFrecuencia: 'mensual', frecuencia: 1, diaPago: 'dia:5', fechaInicio: '2026-01-05', tags: [], cuenta: 'default' }];
  const config = { dashboardStart: '2026-01-01', dashboardEnd: '2026-04-30', fechaReferencia: '2026-01-01' };
  const ultimo = ext => ext[ext.length - 1].saldoAcum;

  it('sin corregir, la previsión sale de un solo saldo y arrastra el error', () => {
    const ext = FM.generarExtracto([], gastos, [cuenta()], config, null, []);
    expect(ultimo(ext)).toBeCloseTo(600, 6);
    expect(ext.some(e => e.sourceType === 'ajuste-saldo-real')).toBe(false);
  });

  it('corregida, cada mes parte del último saldo real del mes anterior', () => {
    const ext = FM.generarExtracto([], gastos, [cuenta()], { ...config, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    const aj = ext.filter(e => e.sourceType === 'ajuste-saldo-real');
    expect(aj.map(e => [e.fecha, e.delta, e.saldoPrevisto, e.saldoReal, e.desdeSaldoReal])).toEqual([
      ['2026-01-31', -200, 900, 700, null],
      ['2026-02-28', 50, 600, 650, '2026-01-31'],
    ]);
    expect(aj.every(e => e.tipo === 'ajuste')).toBe(true);
    // marzo y abril, desde los 650 reales: 650 − 100 − 100
    expect(ultimo(ext)).toBeCloseTo(450, 6);
    // el gasto de marzo parte del saldo corregido
    expect(ext.find(e => e.fecha === '2026-03-05').saldoAcum).toBeCloseTo(550, 6);
  });

  it('una cuenta sin actualizar cuenta con su último saldo, como el histórico', () => {
    const aho = { _id: 'aho', nombre: 'Ahorro', activo: true, saldoInicial: 5000, fechaInicialSaldo: '2026-01-01', historicoSaldos: [] };
    const ext = FM.generarExtracto([], gastos, [cuenta(), aho], { ...config, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    expect(ultimo(ext)).toBeCloseTo(450 + 5000, 6);
  });

  it('varias cuentas el mismo día: UNA corrección, sin totales intermedios', () => {
    // La nómina acaba con 300 € menos de lo previsto y el ahorro con 300 € más
    // (un traspaso sin prever): por cuentas, dos saltos; en total, ninguno.
    const nom = cuenta({ historicoSaldos: [{ fecha: '2026-01-31', saldo: 600 }] });
    const aho = { _id: 'aho', nombre: 'Ahorro', activo: true, saldoInicial: 5000, fechaInicialSaldo: '2026-01-01', historicoSaldos: [{ fecha: '2026-01-31', saldo: 5300 }] };
    const ext = FM.generarExtracto([], gastos, [nom, aho], { ...config, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    const aj = ext.filter(e => e.sourceType === 'ajuste-saldo-real');
    // se preveían 900 + 5000 = 5900; había 600 + 5300 = 5900: nada que corregir
    // (se apunta igual, con salto 0: es un mes en que la previsión acertó)
    expect(aj.map(e => e.delta)).toEqual([0]);
    // y ningún punto del extracto baja de lo que había (no hay picos)
    expect(Math.min(...ext.map(e => e.saldoAcum))).toBeGreaterThan(5000);
  });

  it('la línea corregida pasa por la suma de saldos reales en cada corrección', () => {
    const aho = { _id: 'aho', nombre: 'Ahorro', activo: true, saldoInicial: 5000, fechaInicialSaldo: '2026-01-01', historicoSaldos: [{ fecha: '2026-01-31', saldo: 5300 }] };
    const ext = FM.generarExtracto([], gastos, [cuenta(), aho], { ...config, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    const aj = ext.filter(e => e.sourceType === 'ajuste-saldo-real');
    expect(aj.map(e => [e.fecha, e.saldoAcum, e.cuenta])).toEqual([
      ['2026-01-31', 700 + 5300, ''],
      ['2026-02-28', 650 + 5300, ''],
    ]);
  });

  it('con nómina, corrige una vez por ciclo de cobro y nunca junto al cobro (no salta una nómina entera)', () => {
    // Nómina de 2000 € prevista el 28; 50 € de gasto el día 5. En febrero la
    // nómina real llega el 2 de marzo (tarde). Saldos reales a diario
    // alrededor del cobro, como los semanales calculados o los apuntes a mano.
    const nomina = { _id: 'n', activo: true, concepto: 'Nómina', cuantia: 2000, tipo: 'ingreso', tipoFrecuencia: 'mensual', frecuencia: 1, fechaInicio: '2026-01-28', tags: [], cuenta: 'default' };
    const historico = [
      ['2026-01-20', 950], ['2026-01-29', 2950], // enero: la nómina llegó el 28
      ['2026-02-10', 2900], ['2026-02-27', 2900], ['2026-03-01', 2900], // febrero: aún sin cobrar
      ['2026-03-02', 4900], ['2026-03-20', 4850], ['2026-03-29', 6850],
    ].map(([fecha, saldo]) => ({ fecha, saldo }));
    const cta = cuenta({ historicoSaldos: historico });
    const ext = FM.generarExtracto([], [...gastos.map(g => ({ ...g, cuantia: 50 })), nomina], [cta], { ...config, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    const aj = ext.filter(e => e.sourceType === 'ajuste-saldo-real');
    const cobros = ['2026-01-28', '2026-02-28', '2026-03-28', '2026-04-28'];
    const dias = (a, b) => Math.abs((new Date(a) - new Date(b)) / 86400000);
    // Ninguna corrección cae a menos de 2 días de un cobro previsto…
    for (const e of aj) for (const c of cobros) expect(dias(e.fecha, c), `${e.fecha} junto a ${c}`).toBeGreaterThan(1);
    // …y como mucho una por ciclo de cobro
    const ciclo = f => cobros.filter(c => c <= f).length;
    expect(new Set(aj.map(e => ciclo(e.fecha))).size).toBe(aj.length);
    // Ninguna corrige el importe de una nómina entera (eso era el «hace cosas raras»)
    for (const e of aj) expect(Math.abs(e.delta), e.fecha).toBeLessThan(1500);
  });

  it('con la simulación desde un saldo real reciente, el final es el mismo con y sin corregir', () => {
    const cfg = { ...config, fechaReferencia: '2026-03-01' };
    const sin = FM.generarExtracto([], gastos, [cuenta()], cfg, null, []);
    const con = FM.generarExtracto([], gastos, [cuenta()], { ...cfg, corregirConSaldoReal: true, modoCorreccion: 'ciclo' }, null, []);
    expect(ultimo(sin)).toBeCloseTo(450, 6);
    expect(ultimo(con)).toBeCloseTo(450, 6);
    // pero el pasado corregido pasa por los saldos reales de cada fin de mes
    expect(con.filter(e => e.sourceType === 'ajuste-saldo-real').length).toBeGreaterThan(0);
  });

  it('modo «último saldo real»: hacia delante desde el inicio y UNA corrección en el último saldo real, con el total de la diferencia', () => {
    // Saldos reales: 31 ene 700, 15 feb 600, 28 feb 650. Previsión desde 1000 € el 1 de enero, −100 € cada día 5.
    // «Simulación desde» el inicio del periodo: la previsión sale de ahí.
    const ext = FM.generarExtracto([], gastos, [cuenta()], { ...config, fechaReferencia: '2026-01-01', corregirConSaldoReal: true }, null, []);
    const aj = ext.filter(e => e.sourceType === 'ajuste-saldo-real');
    // Solo la del último saldo real conocido (28 feb): se preveían 1000 − 200 = 800, había 650
    expect(aj.map(e => [e.fecha, e.saldoPrevisto, e.saldoReal, e.delta])).toEqual([['2026-02-28', 800, 650, -150]]);
    // Antes: la previsión hacia delante desde el inicio, sin saltos (ahí se ven las desviaciones)
    expect(ext.find(e => e.fecha === '2026-02-05').saldoAcum).toBeCloseTo(800, 6);
    // Después: desde el saldo real, sin arrastrar el error
    expect(ext.find(e => e.fecha === '2026-03-05').saldoAcum).toBeCloseTo(550, 6);
    expect(ultimo(ext)).toBeCloseTo(450, 6);
    // No cuenta como corrección de ciclo para la medida de la precisión
    expect(aj[0].desdeSaldoReal).toBeNull();
  });

  it('modo «último saldo real»: sin saldos reales, nada que corregir', () => {
    const sinHistorico = cuenta({ historicoSaldos: [] , fechaInicialSaldo: '2027-01-01' });
    const ext = FM.generarExtracto([], gastos, [sinHistorico], { ...config, corregirConSaldoReal: true }, null, []);
    expect(ext.some(e => e.sourceType === 'ajuste-saldo-real')).toBe(false);
  });
});
