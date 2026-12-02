// «Trasladar a otra cuenta» (features/accounts/traslado): cambio de banco o de
// cuenta principal desde una fecha.
import { describe, it, expect } from 'vitest';
import { aplicarTraslado, inicioDeLaCopia, planTraslado } from '@/features/accounts/traslado';
import type { Expense, Loan, Nomina } from '@/state/schema';

const gasto = (id: string, extra: Partial<Expense>): Expense =>
  ({
    _id: id,
    concepto: id,
    cuantia: 50,
    tipo: 'gasto',
    tipoFrecuencia: 'mensual',
    frecuencia: 1,
    fechaInicio: '2026-01-10',
    cuenta: 'caixa',
    activo: true,
    tags: [],
    ...extra,
  }) as Expense;

const datos = () => ({
  expenses: [
    gasto('luz', {}), // vivo desde antes: se parte
    gasto('gym', { fechaInicio: '2027-01-05' }), // empieza después: se mueve
    gasto('movil', { fechaFin: '2026-06-30' }), // ya terminó: no se toca
    gasto('regalo', { tipoFrecuencia: 'extraordinario', fechaInicio: '2026-03-01' }), // único y pasado: no se toca
    gasto('ahorro', { tipo: 'transferencia', cuenta: 'otra', cuentaDestino: 'caixa' }), // la caixa es el destino
    gasto('netflix', { cuenta: 'otra' }), // de otra cuenta: no se toca
    gasto('viejo', { activo: false }),
  ],
  nominas: [
    { _id: 'n1', nombre: 'Empresa', cuenta: 'caixa', activo: true } as Nomina,
    { _id: 'n2', nombre: 'Otra', cuenta: 'otra', activo: true } as Nomina,
  ],
  loans: [{ _id: 'l1', nombre: 'Coche', cuenta: 'caixa', activo: true } as Loan],
});

describe('plan del traslado', () => {
  it('parte lo vivo, mueve lo futuro y deja lo terminado, lo de otras cuentas y lo inactivo', () => {
    const plan = planTraslado(datos(), 'caixa', '2026-12-01');
    const resumen = plan.map((c) => `${c.coleccion}:${c.id}:${c.accion}:${c.campo}`).sort();
    expect(resumen).toEqual(
      [
        'expenses:ahorro:partir:cuentaDestino',
        'expenses:gym:mover:cuenta',
        'expenses:luz:partir:cuenta',
        'loans:l1:mover:cuenta',
        'nominas:n1:mover:cuenta',
      ].sort(),
    );
  });
});

describe('aplicar el traslado', () => {
  const nuevoId = (() => {
    let n = 0;
    return () => `copia${++n}`;
  })();

  it('el original termina el día antes y la copia sigue en la nueva cuenta con el mismo día de cobro', () => {
    const d = datos();
    const r = aplicarTraslado(d, planTraslado(d, 'caixa', '2026-12-01'), 'crsur', '2026-12-01', nuevoId);
    const luz = r.expenses.filter((e) => e.concepto === 'luz');
    expect(luz).toHaveLength(2);
    expect(luz[0]).toMatchObject({ _id: 'luz', cuenta: 'caixa', fechaFin: '2026-11-30' });
    expect(luz[1]).toMatchObject({ cuenta: 'crsur', fechaInicio: '2026-12-10' });
    expect(luz[1]._id).not.toBe('luz');
    // La transferencia al ahorro cambia de destino, no de origen
    const ahorro = r.expenses.filter((e) => e.concepto === 'ahorro');
    expect(ahorro[1]).toMatchObject({ cuenta: 'otra', cuentaDestino: 'crsur' });
    // Lo futuro solo cambia de cuenta (sin copia)
    expect(r.expenses.filter((e) => e.concepto === 'gym')).toEqual([expect.objectContaining({ _id: 'gym', cuenta: 'crsur' })]);
    // Lo que no toca, igual
    expect(r.expenses.find((e) => e._id === 'movil')?.cuenta).toBe('caixa');
    expect(r.expenses.find((e) => e._id === 'netflix')?.cuenta).toBe('otra');
    expect(r.nominas.map((n) => n.cuenta)).toEqual(['crsur', 'otra']);
    expect(r.loans[0].cuenta).toBe('crsur');
  });

  it('la copia conserva el día de cobro aunque ese mes ya haya pasado, y ajusta a fin de mes', () => {
    expect(inicioDeLaCopia(gasto('a', { fechaInicio: '2026-01-28' }), '2026-12-01')).toBe('2026-12-28');
    expect(inicioDeLaCopia(gasto('b', { fechaInicio: '2026-01-05' }), '2026-12-10')).toBe('2027-01-05');
    expect(inicioDeLaCopia(gasto('c', { fechaInicio: '2026-01-31' }), '2027-02-01')).toBe('2027-02-28');
    expect(inicioDeLaCopia(gasto('d', { tipoFrecuencia: 'diaria' }), '2026-12-03')).toBe('2026-12-03');
  });
});
