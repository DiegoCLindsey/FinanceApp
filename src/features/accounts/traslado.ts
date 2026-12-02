// ── features/accounts/traslado ────────────────────────────────────────────────
// «Trasladar a otra cuenta»: para cuando se cambia de banco (o de cuenta
// principal) y la nómina, los recibos y las cuotas pasan a cargarse en otra
// cuenta a partir de una fecha.
//
// Marcar una cuenta como principal (★) no mueve nada: solo decide qué cuenta
// se propone por defecto. Sin esto, había que editar uno a uno los gastos,
// nóminas y préstamos, y además al cambiarles la cuenta se reescribía su
// pasado: la cuenta vieja «perdía» los recibos que sí pagó.
//
// Reglas:
//  · Gastos, ingresos y transferencias que siguen vivos en la fecha se
//    PARTEN: el original termina el día anterior en su cuenta, y una copia
//    sigue desde la fecha en la nueva (con el mismo día de cobro). Así el
//    pasado se queda donde estaba.
//  · Los que empiezan en la fecha o después solo cambian de cuenta; los que ya
//    terminaron no se tocan.
//  · Nóminas y préstamos solo cambian de cuenta. Partir una nómina en dos
//    duplicaría su bruto en el cálculo del IRPF de su grupo, que no mira
//    fechas; y lo que importa de su pasado ya está en los movimientos reales.

import { lastDayOfMonth, parseLocalDate, formatLocalDate, sumarDias, type ISODate } from '@/core/dates';
import type { Account, Expense, Loan, Nomina } from '@/state/schema';

export type AccionTraslado = 'mover' | 'partir';

export interface CambioTraslado {
  coleccion: 'expenses' | 'nominas' | 'loans';
  id: string;
  nombre: string;
  accion: AccionTraslado;
  /** En una transferencia, si lo que cambia es la cuenta de destino. */
  campo: 'cuenta' | 'cuentaDestino';
}

export interface DatosTraslado {
  expenses: Expense[];
  nominas: Nomina[];
  loans: Loan[];
}

/** Lo que cambiaría al trasladar de `origen` a `destino` desde `fecha`. */
export function planTraslado(datos: DatosTraslado, origen: string, fecha: ISODate): CambioTraslado[] {
  const cambios: CambioTraslado[] = [];
  for (const e of datos.expenses) {
    if (e.activo === false) continue;
    const campos = (['cuenta', 'cuentaDestino'] as const).filter(
      (c) => (c === 'cuenta' ? e.cuenta || 'default' : e.cuentaDestino) === origen,
    );
    if (campos.length === 0) continue;
    const inicio = e.fechaInicio ?? '';
    let accion: AccionTraslado | null;
    if (e.tipoFrecuencia === 'extraordinario') accion = inicio >= fecha ? 'mover' : null;
    else if (e.fechaFin && e.fechaFin < fecha) accion = null;
    else accion = inicio >= fecha ? 'mover' : 'partir';
    if (!accion) continue;
    for (const campo of campos) cambios.push({ coleccion: 'expenses', id: e._id, nombre: e.concepto, accion, campo });
  }
  for (const n of datos.nominas) {
    if (n.activo === false || (n.cuenta || 'default') !== origen) continue;
    if (n.fechaFin && n.fechaFin < fecha) continue;
    cambios.push({ coleccion: 'nominas', id: n._id, nombre: n.nombre, accion: 'mover', campo: 'cuenta' });
  }
  for (const l of datos.loans) {
    if (l.activo === false || (l.cuenta || 'default') !== origen) continue;
    cambios.push({ coleccion: 'loans', id: l._id, nombre: l.nombre, accion: 'mover', campo: 'cuenta' });
  }
  return cambios;
}

/**
 * Primer cobro de un gasto en la fecha o después, conservando su día: si se
 * cobraba el 28, la copia empieza el 28 de ese mes (o del siguiente, si ya
 * pasó), no el día del traslado. Con frecuencia diaria, la propia fecha.
 */
export function inicioDeLaCopia(e: Expense, fecha: ISODate): ISODate {
  if (e.tipoFrecuencia !== 'mensual' || !e.fechaInicio) return fecha;
  const dia = parseLocalDate(e.fechaInicio).getDate();
  const f = parseLocalDate(fecha);
  const enMes = (y: number, m: number) => formatLocalDate(new Date(y, m, Math.min(dia, lastDayOfMonth(y, m))));
  const esteMes = enMes(f.getFullYear(), f.getMonth());
  return esteMes >= fecha ? esteMes : enMes(f.getFullYear(), f.getMonth() + 1);
}

/** Aplica el plan. Devuelve las colecciones nuevas (no escribe nada). */
export function aplicarTraslado(
  datos: DatosTraslado,
  cambios: CambioTraslado[],
  destino: string,
  fecha: ISODate,
  nuevoId: () => string,
): DatosTraslado {
  const porId = (col: CambioTraslado['coleccion']) => {
    const m = new Map<string, CambioTraslado[]>();
    for (const c of cambios.filter((x) => x.coleccion === col)) m.set(c.id, [...(m.get(c.id) ?? []), c]);
    return m;
  };
  const gastos = porId('expenses');
  const expenses: Expense[] = [];
  for (const e of datos.expenses) {
    const suyos = gastos.get(e._id);
    if (!suyos) {
      expenses.push(e);
      continue;
    }
    const conDestino = (x: Expense): Expense => {
      const copia = { ...x };
      for (const c of suyos) copia[c.campo] = destino;
      return copia;
    };
    if (suyos[0].accion === 'mover') {
      expenses.push(conDestino(e));
    } else {
      // El original termina el día antes; la copia sigue en la cuenta nueva.
      expenses.push({ ...e, fechaFin: sumarDias(fecha, -1) });
      expenses.push({ ...conDestino(e), _id: nuevoId(), fechaInicio: inicioDeLaCopia(e, fecha) });
    }
  }
  const mover = <T extends { _id: string; cuenta?: string }>(lista: T[], col: CambioTraslado['coleccion']): T[] => {
    const ids = porId(col);
    return lista.map((x) => (ids.has(x._id) ? { ...x, cuenta: destino } : x));
  };
  return { expenses, nominas: mover(datos.nominas, 'nominas'), loans: mover(datos.loans, 'loans') };
}

/** Las cuentas entre las que se puede trasladar: activas. */
export const cuentasTrasladables = (accounts: Account[]) => accounts.filter((a) => a.activo !== false);
