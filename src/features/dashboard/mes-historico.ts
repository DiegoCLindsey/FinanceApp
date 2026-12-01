// ── features/dashboard/mes-historico ──────────────────────────────────────────
// Ventana «Meses anteriores» de la tarjeta «Este mes»: el mismo desglose
// (préstamos, facturas, otros gastos y margen de ahorro) para cada mes de un
// periodo elegido, con:
//
//   · barras apiladas de los gastos de cada mes;
//   · una gráfica aparte de impacto en el ahorro: el margen de cada mes y el
//     ahorro acumulado del periodo (la misma unidad, el mismo eje);
//   · al pulsar un mes —en cualquiera de las dos gráficas o en su ficha— el
//     desglose por grupo y concepto de ese mes, como en la tarjeta;
//   · y el acumulado de los tres grupos en todo el periodo.
//
// Los importes son los ESTIMADOS (lo que preveían tus gastos, préstamos y
// nóminas para cada mes), igual que la tarjeta: lo real frente a lo estimado
// vive en Cuentas → Cierre y precisión.
//
// Chart.js llega del CDN como global; si no ha cargado (sin red), la ventana
// funciona igual sin las gráficas: las fichas de cada mes también seleccionan.

import { colorTema, rgbaTema } from '@/ui/tema';
import { formatEUR } from '@/core/money';
import type { ISODate } from '@/core/dates';
import type { CashEvent } from '@/engine/types';
import {
  desglosePorMeses,
  mesesEntre,
  sumarDesgloses,
  sumarMesesA,
  estimacionImprevistosPara,
  mediaDeDesgloses,
  type DesgloseDeMes,
  type EstimacionImprevistos,
  type MovimientoReal,
  type GastoClasificable,
  type PrestamoNombrado,
} from '@/engine/mes';
import { contenedorModalLimpio, esc, nombreMes, onChange, onClick } from '../accounting/dom';
import { COLORES_GRUPO, cuerpoDesglose, toggleImprevistos } from './mes-card';

export interface HistoricoDeps {
  /** Extracto estimado (sin recortar por cuentas internas) entre dos fechas. */
  generarExtracto: (desde: ISODate, hasta: ISODate) => CashEvent[];
  gastos: GastoClasificable[];
  prestamos: PrestamoNombrado[];
  hoy: ISODate;
  /** Movimientos reales: de ahí salen los marcados como imprevisto. */
  movimientos?: MovimientoReal[];
  /**
   * Toggle «Contar con la estimación de imprevistos». Sin definir = sí. En el
   * cuadro de mando la reserva ya viene dentro del extracto; si no viene, la
   * ventana la aparta igual en el mes en curso y los futuros.
   */
  contarImprevistos?: boolean;
  /** Al cambiar el toggle: guarda la opción y devuelve el contexto nuevo. */
  onContarImprevistos?: (valor: boolean) => HistoricoDeps | null | undefined;
  doc?: Document;
}

/**
 * Pasado: '3' | '6' | '12' meses hasta el mes en curso y 'anio' (enero → hoy).
 * Previsión: 'f3' | 'f6' | 'f12' meses desde el siguiente y 'aniocompleto'
 * (enero → diciembre, mezcla las dos cosas).
 */
type Preset = '3' | '6' | '12' | 'anio' | 'f3' | 'f6' | 'f12' | 'aniocompleto' | 'personalizado';
type Vista = 'mes' | 'media' | 'acumulado';

/** Lo que el usuario eligió la última vez, mientras dure la sesión. */
const recuerdo: { preset: Preset; desde?: string; hasta?: string; vista: Vista } = { preset: '6', vista: 'mes' };

/** Máximo de meses de un periodo personalizado: más barras no se leen. */
const MAX_MESES = 36;

const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const mesCorto = (mes: string) => `${MESES_CORTOS[Number(mes.slice(5, 7)) - 1]} ${mes.slice(2, 4)}`;

const eurCompacto = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', notation: 'compact', maximumFractionDigits: 1 });
const conSigno = (n: number) => `${n >= 0 ? '+' : '−'}${formatEUR(Math.abs(n))}`;

/** Lo mínimo de Chart.js que se usa, para no depender de sus tipos. */
interface ChartLike {
  destroy(): void;
  update(modo?: string): void;
  data: { datasets: { backgroundColor?: unknown; borderColor?: unknown; pointBackgroundColor?: unknown }[] };
  getElementsAtEventForMode(ev: unknown, modo: string, opciones: { intersect: boolean }, usarFinal: boolean): { index: number }[];
}
type ChartCtor = new (canvas: HTMLCanvasElement, config: unknown) => ChartLike;

let graficas: ChartLike[] = [];
function destruirGraficas(): void {
  for (const g of graficas) {
    try {
      g.destroy();
    } catch {
      /* el lienzo ya no existe */
    }
  }
  graficas = [];
}

/** Meses del periodo elegido. Pueden ser pasados, futuros o de los dos. */
export function rangoDe(preset: Preset, mesActual: string, desde?: string, hasta?: string): string[] {
  const anio = mesActual.slice(0, 4);
  switch (preset) {
    case 'anio':
      return mesesEntre(`${anio}-01`, mesActual);
    case 'aniocompleto':
      return mesesEntre(`${anio}-01`, `${anio}-12`);
    case 'f3':
    case 'f6':
    case 'f12':
      return mesesEntre(sumarMesesA(mesActual, 1), sumarMesesA(mesActual, Number(preset.slice(1))));
    case 'personalizado':
      if (desde && hasta) {
        const [a, b] = desde <= hasta ? [desde, hasta] : [hasta, desde];
        // Más de 36 barras no se leen: se recorta por el lado más lejano a hoy.
        const lista = mesesEntre(a, b);
        return a > mesActual ? lista.slice(0, MAX_MESES) : lista.slice(-MAX_MESES);
      }
      return mesesEntre(sumarMesesA(mesActual, -5), mesActual);
    default: {
      const n = Number(preset) || 6;
      return mesesEntre(sumarMesesA(mesActual, -(n - 1)), mesActual);
    }
  }
}

/** Abre la ventana. Devuelve el contenedor (útil en los tests). */
export function abrirHistoricoMeses(depsIniciales: HistoricoDeps): HTMLElement | null {
  // Cambia si el usuario mueve el toggle de imprevistos: el cuadro de mando se
  // repinta y devuelve su contexto nuevo.
  let deps = depsIniciales;
  const contar = () => deps.contarImprevistos !== false;
  const doc = deps.doc ?? document;
  const overlay = doc.getElementById('modal-overlay');
  const limpio = contenedorModalLimpio(doc);
  if (!overlay || !limpio) return null;
  const content: HTMLElement = limpio;
  doc.getElementById('modal-box')?.classList.add('modal-box--ancho');

  const mesActual = deps.hoy.slice(0, 7);
  let datos: DesgloseDeMes[] = [];
  // Por defecto, el último mes CERRADO: quien pide «meses anteriores» viene a
  // mirar el pasado; el mes en curso ya lo tiene en la tarjeta.
  let seleccionado = sumarMesesA(mesActual, -1);
  let movimientos = deps.movimientos ?? [];
  // La estimación de imprevistos del mes en curso, la misma que la tarjeta. Se
  // calcula una vez al abrir: no depende del periodo que se esté mirando.
  let estimacion: EstimacionImprevistos | null = null;
  try {
    estimacion = estimacionImprevistosPara(mesActual, { ...deps, movimientos });
  } catch (e) {
    console.error('[Otros meses] No se ha podido estimar los imprevistos:', e);
  }

  function calcular(): void {
    const meses = rangoDe(recuerdo.preset, mesActual, recuerdo.desde, recuerdo.hasta);
    if (meses.length === 0) {
      datos = [];
      return;
    }
    const ultimo = meses[meses.length - 1];
    const [y, m] = ultimo.split('-').map(Number);
    const finMes = `${ultimo}-${String(new Date(y, m, 0).getDate()).padStart(2, '0')}`;
    const eventos = deps.generarExtracto(`${meses[0]}-01`, finMes);
    datos = desglosePorMeses(eventos, deps.gastos, deps.prestamos, meses, deps.hoy, {
      movimientos,
      // El mes en curso y los futuros reservan para imprevistos la media
      // estimada; en los pasados ya se sabe lo que hubo.
      estimacionPorMes: (mes) => (contar() && estimacion && estimacion.meses > 0 && mes >= mesActual ? estimacion.mediaMensual : null),
    });
    if (!meses.includes(seleccionado)) {
      // El último mes cerrado del periodo; si no hay ninguno (solo previsión),
      // el primero.
      const pasados = meses.filter((m) => m < mesActual);
      seleccionado = pasados.length ? pasados[pasados.length - 1] : meses[0];
    }
  }

  // ── HTML ────────────────────────────────────────────────────────────────────

  function selectorPeriodo(): string {
    const opcion = (valor: Preset, texto: string) =>
      `<button type="button" class="period-btn${recuerdo.preset === valor ? ' active' : ''}" data-hist-preset="${valor}" aria-pressed="${recuerdo.preset === valor}">${texto}</button>`;
    const personal =
      recuerdo.preset === 'personalizado'
        ? `<div class="hist-rango">
            <label>Desde <input class="form-input" type="month" data-hist-desde value="${esc(recuerdo.desde ?? '')}"/></label>
            <label>Hasta <input class="form-input" type="month" data-hist-hasta value="${esc(recuerdo.hasta ?? mesActual)}"/></label>
          </div>`
        : '';
    return `<div class="hist-periodos">
        <div class="hist-filtros" role="group" aria-label="Periodo pasado">
          <span class="hist-filtros-etq">Pasado</span>
          ${opcion('3', '3 meses')}${opcion('6', '6 meses')}${opcion('12', '12 meses')}${opcion('anio', 'Este año')}
        </div>
        <div class="hist-filtros" role="group" aria-label="Previsión">
          <span class="hist-filtros-etq">Previsión</span>
          ${opcion('f3', 'Próximos 3')}${opcion('f6', 'Próximos 6')}${opcion('f12', 'Próximos 12')}${opcion('aniocompleto', `Todo ${mesActual.slice(0, 4)}`)}
          ${opcion('personalizado', 'Elegir…')}
        </div>
      </div>${personal}`;
  }

  function fichas(): string {
    return datos
      .map(({ mes, desglose }) => {
        const activo = recuerdo.vista === 'mes' && mes === seleccionado;
        const enCurso = mes === mesActual;
        const futuro = mes > mesActual;
        return `<button type="button" class="hist-ficha${activo ? ' activa' : ''}${futuro ? ' es-futuro' : ''}" data-hist-mes="${mes}" aria-pressed="${activo}"
            title="${esc(nombreMes(mes))}${enCurso ? ' (en curso)' : futuro ? ' (previsión)' : ''}: gastos ${esc(formatEUR(desglose.gastosTotales))}, margen ${esc(conSigno(desglose.margen))}">
          <span class="hist-ficha-mes">${esc(mesCorto(mes))}${enCurso ? '*' : ''}</span>
          <span class="hist-ficha-margen ${desglose.margen >= 0 ? 'es-positivo' : 'es-negativo'}">${esc(conSigno(desglose.margen))}</span>
        </button>`;
      })
      .join('');
  }

  function detalle(): string {
    if (datos.length === 0) return '';
    if (recuerdo.vista === 'media') {
      const lista = datos.map((d) => d.desglose);
      const media = mediaDeDesgloses(lista);
      const acumulado = sumarDesgloses(lista);
      const titulo = `${nombreMes(datos[0].mes)} – ${nombreMes(datos[datos.length - 1].mes)}`;
      return `<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Media mensual · ${datos.length} ${datos.length === 1 ? 'mes' : 'meses'}</div>
          <div class="text-sm" style="color:var(--text3)">${esc(titulo)}${notaPeriodo()}</div></div>
          <span class="mes-ingresos">Entran <strong>${esc(formatEUR(media.ingresosNetos))}</strong> netos al mes</span>
        </div>
        ${cuerpoDesglose(media, { hoy: deps.hoy, media: { meses: datos.length, acumulado }, contarImprevistos: contar() })}`;
    }
    if (recuerdo.vista === 'acumulado') {
      const acc = sumarDesgloses(datos.map((d) => d.desglose));
      const titulo = `${nombreMes(datos[0].mes)} – ${nombreMes(datos[datos.length - 1].mes)}`;
      return `<div class="hist-detalle-cab">
          <div><div class="card-title" style="margin:0">Acumulado · ${datos.length} ${datos.length === 1 ? 'mes' : 'meses'}</div>
          <div class="text-sm" style="color:var(--text3)">${esc(titulo)}${notaPeriodo()}</div></div>
          <span class="mes-ingresos">${datos.every((d) => d.mes > mesActual) ? 'Entrarán' : 'Entran'} <strong>${esc(formatEUR(acc.ingresosNetos))}</strong> netos</span>
        </div>
        ${cuerpoDesglose(acc, { hoy: deps.hoy, meses: datos.length, contarImprevistos: contar() })}`;
    }
    const d = datos.find((x) => x.mes === seleccionado) ?? datos[datos.length - 1];
    const enCurso = d.mes === mesActual;
    const futuro = d.mes > mesActual;
    return `<div class="hist-detalle-cab">
        <div class="card-title" style="margin:0">${esc(nombreMes(d.mes))}${enCurso ? ' · en curso' : futuro ? ' · previsión' : ''}</div>
        <span class="mes-ingresos">${futuro ? 'Entrarán' : enCurso ? 'Entran' : 'Entraron'} <strong>${esc(formatEUR(d.desglose.ingresosNetos))}</strong> netos</span>
      </div>
      ${cuerpoDesglose(d.desglose, { hoy: deps.hoy, abierto: true, estimacion: enCurso || futuro ? estimacion : null, contarImprevistos: contar() })}`;
  }

  /** «· incluye el mes en curso», «· 4 meses de previsión»… para las vistas de periodo. */
  function notaPeriodo(): string {
    const futuros = datos.filter((d) => d.mes > mesActual).length;
    const enCurso = datos.some((d) => d.mes === mesActual);
    if (futuros === datos.length) return ' · todo previsión';
    const partes = [
      enCurso ? 'incluye el mes en curso' : '',
      futuros ? `${futuros} ${futuros === 1 ? 'mes' : 'meses'} de previsión` : '',
    ].filter(Boolean);
    return partes.length ? ` · ${partes.join(' y ')}` : '';
  }

  function resumenGraficas(): { gastos: string; ahorro: string } {
    if (datos.length === 0) return { gastos: '', ahorro: '' };
    const acc = sumarDesgloses(datos.map((d) => d.desglose));
    const peor = datos.reduce((a, b) => (b.desglose.margen < a.desglose.margen ? b : a));
    const mayor = datos.reduce((a, b) => (b.desglose.gastosTotales > a.desglose.gastosTotales ? b : a));
    return {
      gastos: `Gastos por mes, de ${nombreMes(datos[0].mes)} a ${nombreMes(datos[datos.length - 1].mes)}. El mes de más gasto es ${nombreMes(mayor.mes)}, con ${formatEUR(mayor.desglose.gastosTotales)}.`,
      ahorro: `Margen de ahorro de cada mes y acumulado. En el periodo: ${conSigno(acc.margen)}. El peor mes es ${nombreMes(peor.mes)}, con ${conSigno(peor.desglose.margen)}.`,
    };
  }

  function render(): void {
    destruirGraficas();
    calcular();
    const resumen = resumenGraficas();
    const acc = datos.length ? sumarDesgloses(datos.map((d) => d.desglose)) : null;
    const hayChart = typeof (globalThis as { Chart?: unknown }).Chart === 'function';
    content.innerHTML = `
      <div class="modal-title">Otros meses</div>
      ${selectorPeriodo()}
      ${
        datos.length === 0
          ? '<p class="text-sm" style="margin-top:14px">Elige un mes de inicio anterior o igual al de fin.</p>'
          : `
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Gastos por mes</h3>
          <span class="text-sm" style="color:var(--text3)">Toca un mes para ver su desglose</span>
        </div>
        <div class="hist-estimacion">${
          estimacion && estimacion.meses > 0
            ? `<span><span class="mes-punto" style="--grupo:${COLORES_GRUPO.imprevistos}" aria-hidden="true"></span>Imprevistos estimados: <strong>${esc(formatEUR(estimacion.mediaMensual))}/mes</strong> · media de lo marcado en ${estimacion.meses} ${estimacion.meses === 1 ? 'mes' : 'meses'} (${esc(formatEUR(estimacion.total))} en total)</span>${toggleImprevistos(contar())}`
            : 'Marca gastos o movimientos como «Imprevisto» y aquí aparecerá cuánto suelen costarte al mes.'
        }
        </div>
        ${hayChart ? `<div class="hist-lienzo"><canvas data-hist-gastos role="img" aria-label="${esc(resumen.gastos)}"></canvas></div>` : ''}
      </section>
      <section class="hist-grafica">
        <div class="hist-grafica-cab">
          <h3 class="hist-titulo">Impacto en el ahorro</h3>
          <span class="hist-total ${acc && acc.margen >= 0 ? 'es-positivo' : 'es-negativo'}">Acumulado ${esc(conSigno(acc?.margen ?? 0))}</span>
        </div>
        ${hayChart ? `<div class="hist-lienzo hist-lienzo--bajo"><canvas data-hist-ahorro role="img" aria-label="${esc(resumen.ahorro)}"></canvas></div>` : ''}
      </section>
      <div class="hist-fichas" role="group" aria-label="Meses del periodo">${fichas()}</div>
      ${datos.some((d) => d.mes === mesActual) ? '<div class="text-sm" style="color:var(--text3);margin-top:4px">* Mes en curso: incluye lo que queda por cargar.</div>' : ''}
      ${
        datos.some((d) => d.mes > mesActual)
          ? `<div class="text-sm" style="color:var(--text3);margin-top:4px">Los meses de la zona «Previsión» salen de lo que tienes configurado (gastos, nóminas y préstamos)${contar() && estimacion && estimacion.meses > 0 ? `, y cada uno reserva ${esc(formatEUR(estimacion.mediaMensual))} para imprevistos` : ''}.</div>`
          : ''
      }
      <div class="hist-filtros hist-vista" role="group" aria-label="Qué desglose ver">
        <button type="button" class="period-btn${recuerdo.vista === 'mes' ? ' active' : ''}" data-hist-vista="mes" aria-pressed="${recuerdo.vista === 'mes'}">Mes seleccionado</button>
        <button type="button" class="period-btn${recuerdo.vista === 'media' ? ' active' : ''}" data-hist-vista="media" aria-pressed="${recuerdo.vista === 'media'}">Media del periodo</button>
        <button type="button" class="period-btn${recuerdo.vista === 'acumulado' ? ' active' : ''}" data-hist-vista="acumulado" aria-pressed="${recuerdo.vista === 'acumulado'}">Acumulado del periodo</button>
      </div>
      <div data-hist-detalle>${detalle()}</div>`
      }`;
    if (hayChart && datos.length > 0) pintarGraficas();
  }

  /** Cambia el mes seleccionado sin rehacer las gráficas. */
  function seleccionar(mes: string): void {
    seleccionado = mes;
    recuerdo.vista = 'mes';
    const fichasEl = content.querySelector('.hist-fichas');
    if (fichasEl) fichasEl.innerHTML = fichas();
    content.querySelectorAll<HTMLElement>('[data-hist-vista]').forEach((b) => {
      const activo = b.dataset.histVista === 'mes';
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', String(activo));
    });
    const det = content.querySelector('[data-hist-detalle]');
    if (det) det.innerHTML = detalle();
    resaltar();
  }

  // ── Gráficas ────────────────────────────────────────────────────────────────

  const TEXTO = colorTema('text3');
  const REJILLA = rgbaTema('contrast-rgb', 0.06);
  const SUPERFICIE = colorTema('ink-800');
  const POSITIVO = '#2ee6a8';
  const NEGATIVO = '#ff6b6b';
  const ACUMULADO = colorTema('text2');
  const SALDO = '#e5b73b';

  /** `#rrggbb` con opacidad. */
  const rgba = (hex: string, alfa: number) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
  };
  /** El mes seleccionado a color pleno; el resto, atenuado. `alfa` es la opacidad base de la serie. */
  const atenuar = (hex: string, i: number, alfa = 1) => {
    if (recuerdo.vista !== 'mes' || datos[i]?.mes === seleccionado) return rgba(hex, alfa);
    return rgba(hex, alfa * 0.4);
  };
  /** Opacidad de la reserva de imprevistos: el mismo color, pero «aún no ha pasado». */
  const ALFA_RESERVA = 0.38;
  const hayReserva = () => datos.some((d) => d.desglose.reservaImprevistos > 0);

  function resaltar(): void {
    const [barras, ahorro] = graficas;
    if (barras) {
      const grupos = [
        COLORES_GRUPO.prestamos,
        COLORES_GRUPO.facturas,
        COLORES_GRUPO.otros,
        COLORES_GRUPO.imprevistos,
        COLORES_GRUPO.imprevistos,
      ];
      const alfas = [1, 1, 1, 1, ALFA_RESERVA];
      barras.data.datasets.forEach((ds, k) => (ds.backgroundColor = datos.map((_, i) => atenuar(grupos[k], i, alfas[k]))));
      barras.update('none');
    }
    if (ahorro) {
      const ds = ahorro.data.datasets[0];
      ds.backgroundColor = datos.map((d, i) => atenuar(d.desglose.margen >= 0 ? POSITIVO : NEGATIVO, i));
      ahorro.update('none');
    }
  }

  /**
   * Leyenda con el color BASE de cada serie. Por defecto Chart.js toma el de la
   * primera barra, que aquí cambia (atenuada si no es el mes elegido, roja si
   * ese mes fue negativo) y la leyenda dejaba de identificar la serie.
   */
  const leyenda = (colores: string[]) => ({
    position: 'top',
    align: 'start',
    labels: {
      color: colorTema('text2'),
      boxWidth: 10,
      boxHeight: 10,
      usePointStyle: true,
      font: { size: 12 },
      generateLabels: (chart: { data: { datasets: { label?: string }[] }; isDatasetVisible(i: number): boolean }) =>
        chart.data.datasets.map((ds, i) => ({
          text: ds.label ?? '',
          fillStyle: colores[i],
          strokeStyle: colores[i],
          lineWidth: 0,
          pointStyle: 'rectRounded',
          fontColor: colorTema('text2'),
          hidden: !chart.isDatasetVisible(i),
          datasetIndex: i,
        })),
    },
  });

  /**
   * Plugin de Chart.js que sombrea la zona de previsión (los meses posteriores
   * al en curso) y la rotula: pasado y futuro no deben poder confundirse.
   */
  const zonaPrevision = {
    id: 'zonaPrevision',
    beforeDatasetsDraw(chart: {
      ctx: CanvasRenderingContext2D;
      chartArea: { left: number; right: number; top: number; bottom: number };
      scales: { x: { getPixelForValue(i: number): number } };
    }) {
      const primero = datos.findIndex((d) => d.mes > mesActual);
      if (primero < 0) return;
      const { ctx, chartArea, scales } = chart;
      const x0 = primero === 0 ? chartArea.left : (scales.x.getPixelForValue(primero - 1) + scales.x.getPixelForValue(primero)) / 2;
      ctx.save();
      ctx.fillStyle = rgbaTema('contrast-rgb', 0.035);
      ctx.fillRect(x0, chartArea.top, chartArea.right - x0, chartArea.bottom - chartArea.top);
      ctx.strokeStyle = rgbaTema('contrast-rgb', 0.18);
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x0, chartArea.top);
      ctx.lineTo(x0, chartArea.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = TEXTO;
      ctx.font = '11px system-ui, sans-serif';
      // Al pie: arriba choca con las barras más altas.
      ctx.textBaseline = 'bottom';
      ctx.fillText('Previsión', x0 + 6, chartArea.bottom - 4);
      ctx.restore();
    },
  };

  function pintarGraficas(): void {
    const Chart = (globalThis as { Chart?: ChartCtor }).Chart as ChartCtor;
    const etiquetas = datos.map((d) => (d.mes === mesActual ? `${mesCorto(d.mes)}*` : mesCorto(d.mes)));
    const ejes = (apilado: boolean) => ({
      x: { stacked: apilado, grid: { display: false }, ticks: { color: TEXTO, font: { size: 11 } }, border: { color: REJILLA } },
      y: {
        stacked: apilado,
        grid: { color: REJILLA },
        border: { display: false },
        ticks: { color: TEXTO, font: { size: 11 }, maxTicksLimit: 5, callback: (v: number) => eurCompacto.format(v) },
      },
    });
    const alPulsar = (ev: unknown, _els: unknown, chart: ChartLike) => {
      const pts = chart.getElementsAtEventForMode(ev, 'index', { intersect: false }, true);
      if (pts.length > 0 && datos[pts[0].index]) seleccionar(datos[pts[0].index].mes);
    };
    const comunes = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 250 },
      interaction: { mode: 'index', intersect: false },
      onClick: alPulsar,
      onHover: (ev: { native?: { target?: HTMLElement } }, els: unknown[]) => {
        const t = ev.native?.target;
        if (t) t.style.cursor = els.length ? 'pointer' : 'default';
      },
    };
    const tooltip = (pie?: (i: number) => string) => ({
      backgroundColor: colorTema('ink-800'),
      borderColor: rgbaTema('contrast-rgb', 0.12),
      borderWidth: 1,
      titleColor: colorTema('text'),
      bodyColor: colorTema('text2'),
      footerColor: colorTema('text3'),
      padding: 10,
      callbacks: {
        title: (items: { dataIndex: number }[]) => nombreMes(datos[items[0].dataIndex].mes),
        label: (c: { dataset: { label: string }; raw: number }) => ` ${c.dataset.label}: ${formatEUR(c.raw)}`,
        ...(pie ? { footer: (items: { dataIndex: number }[]) => pie(items[0].dataIndex) } : {}),
      },
    });

    // 1 · Gastos por mes, apilados. Préstamos abajo (lo más fijo), otros arriba.
    const lienzoGastos = content.querySelector<HTMLCanvasElement>('[data-hist-gastos]');
    if (lienzoGastos) {
      const serie = (label: string, color: string, valores: number[], arriba: boolean, alfa = 1) => ({
        label,
        data: valores,
        backgroundColor: datos.map((_, i) => atenuar(color, i, alfa)),
        // 2 px de superficie entre tramos, y esquinas redondeadas solo arriba.
        borderColor: SUPERFICIE,
        borderWidth: { top: 2 },
        borderSkipped: 'bottom',
        borderRadius: arriba ? { topLeft: 4, topRight: 4 } : 0,
        maxBarThickness: 38,
      });
      graficas.push(
        new Chart(lienzoGastos, {
          type: 'bar',
          data: {
            labels: etiquetas,
            datasets: [
              serie(
                'Préstamos',
                COLORES_GRUPO.prestamos,
                datos.map((d) => d.desglose.prestamos.total),
                false,
              ),
              serie(
                'Facturas',
                COLORES_GRUPO.facturas,
                datos.map((d) => d.desglose.facturas.total),
                false,
              ),
              serie(
                'Otros gastos',
                COLORES_GRUPO.otros,
                datos.map((d) => d.desglose.otros.total),
                false,
              ),
              // Arriba del todo: es lo que varía de un mes a otro y donde se
              // mira primero.
              serie(
                'Imprevistos',
                COLORES_GRUPO.imprevistos,
                datos.map((d) => d.desglose.imprevistos.total),
                !hayReserva(),
              ),
              // Lo reservado para imprevistos que aún no han llegado: el mes en
              // curso y los futuros. Mismo color, translúcido.
              ...(hayReserva()
                ? [
                    serie(
                      'Imprevistos estimados',
                      COLORES_GRUPO.imprevistos,
                      datos.map((d) => d.desglose.reservaImprevistos),
                      true,
                      ALFA_RESERVA,
                    ),
                  ]
                : []),
            ],
          },
          plugins: [zonaPrevision],
          options: {
            ...comunes,
            scales: ejes(true),
            plugins: {
              legend: leyenda([
                COLORES_GRUPO.prestamos,
                COLORES_GRUPO.facturas,
                COLORES_GRUPO.otros,
                COLORES_GRUPO.imprevistos,
                rgba(COLORES_GRUPO.imprevistos, ALFA_RESERVA),
              ]),
              tooltip: tooltip((i) => `Total: ${formatEUR(datos[i].desglose.gastosTotales + datos[i].desglose.reservaImprevistos)}`),
            },
          },
        }),
      );
    }

    // 2 · Impacto en el ahorro: margen de cada mes (barras verde/rojo) y el
    //     acumulado del periodo (línea). Misma unidad, un solo eje.
    const lienzoAhorro = content.querySelector<HTMLCanvasElement>('[data-hist-ahorro]');
    if (lienzoAhorro) {
      let corrido = 0;
      const acumulado = datos.map((d) => (corrido = Math.round((corrido + d.desglose.margen) * 100) / 100));
      // Con intereses y rentabilidad: lo que sube el saldo, la cifra de la
      // gráfica de saldo del cuadro de mando. Solo si hay rendimientos.
      const hayRend = datos.some((d) => Math.abs(d.desglose.rendimientos ?? 0) >= 0.005);
      let corridoSaldo = 0;
      const saldo = datos.map(
        (d) => (corridoSaldo = Math.round((corridoSaldo + d.desglose.margen + (d.desglose.rendimientos ?? 0)) * 100) / 100),
      );
      graficas.push(
        new Chart(lienzoAhorro, {
          type: 'bar',
          data: {
            labels: etiquetas,
            datasets: [
              {
                type: 'bar',
                label: 'Margen del mes',
                data: datos.map((d) => d.desglose.margen),
                backgroundColor: datos.map((d, i) => atenuar(d.desglose.margen >= 0 ? POSITIVO : NEGATIVO, i)),
                borderRadius: 4,
                borderSkipped: false,
                maxBarThickness: 38,
                order: 2,
              },
              {
                type: 'line',
                label: 'Ahorro acumulado',
                data: acumulado,
                borderColor: ACUMULADO,
                backgroundColor: ACUMULADO,
                borderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBorderColor: SUPERFICIE,
                pointBorderWidth: 2,
                tension: 0,
                order: 1,
              },
              ...(hayRend
                ? [
                    {
                      type: 'line',
                      label: 'Saldo (con intereses)',
                      data: saldo,
                      borderColor: SALDO,
                      backgroundColor: SALDO,
                      borderWidth: 2,
                      borderDash: [6, 4],
                      pointRadius: 3,
                      pointHoverRadius: 5,
                      pointBorderColor: SUPERFICIE,
                      pointBorderWidth: 2,
                      tension: 0,
                      order: 0,
                    },
                  ]
                : []),
            ],
          },
          plugins: [zonaPrevision],
          options: {
            ...comunes,
            scales: ejes(false),
            plugins: {
              legend: leyenda([POSITIVO, ACUMULADO, SALDO]),
              tooltip: tooltip((i) => {
                const d = datos[i].desglose;
                const pct =
                  d.margenPct === null ? '' : `${d.margenPct.toFixed(0)} % de lo que ${datos[i].mes > mesActual ? 'entrará' : 'entra'}`;
                const lineas = [pct];
                if (d.reservaImprevistos > 0) lineas.push(`Descontados ${formatEUR(d.reservaImprevistos)} para imprevistos`);
                if (Math.abs(d.rendimientos ?? 0) >= 0.005)
                  lineas.push(`Intereses y rentabilidad: ${conSigno(d.rendimientos)} (fuera del margen)`);
                return lineas.filter(Boolean).join('\n');
              }),
            },
          },
        }),
      );
    }
  }

  // ── Eventos (delegados: el contenedor es nuevo en cada apertura) ─────────────

  onClick(content, '[data-hist-preset]', (el) => {
    const p = el.getAttribute('data-hist-preset') as Preset;
    recuerdo.preset = p;
    if (p === 'personalizado') {
      // Arranca con lo que se estaba viendo, para no partir de cero.
      const actuales = datos.map((d) => d.mes);
      recuerdo.desde = recuerdo.desde ?? actuales[0] ?? sumarMesesA(mesActual, -5);
      recuerdo.hasta = recuerdo.hasta ?? actuales[actuales.length - 1] ?? sumarMesesA(mesActual, 6);
    }
    render();
  });
  onChange(content, '[data-hist-desde], [data-hist-hasta]', () => {
    const desde = (content.querySelector('[data-hist-desde]') as HTMLInputElement | null)?.value;
    const hasta = (content.querySelector('[data-hist-hasta]') as HTMLInputElement | null)?.value;
    if (desde) recuerdo.desde = desde;
    if (hasta) recuerdo.hasta = hasta;
    render();
  });
  onChange(content, '[data-contar-imprevistos]', (el) => {
    const valor = (el as HTMLInputElement).checked;
    let nuevo: HistoricoDeps | null | undefined = null;
    try {
      nuevo = deps.onContarImprevistos?.(valor);
    } catch (e) {
      console.error('[Otros meses] No se ha podido cambiar «Contar imprevistos»:', e);
    }
    deps = nuevo ? { ...nuevo, doc: deps.doc } : { ...deps, contarImprevistos: valor };
    movimientos = deps.movimientos ?? [];
    render();
  });
  onClick(content, '[data-hist-mes]', (el) => seleccionar(el.getAttribute('data-hist-mes') as string));
  onClick(content, '[data-hist-vista]', (el) => {
    recuerdo.vista = el.getAttribute('data-hist-vista') as Vista;
    content.querySelectorAll<HTMLElement>('[data-hist-vista]').forEach((b) => {
      const activo = b.dataset.histVista === recuerdo.vista;
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', String(activo));
    });
    const fichasEl = content.querySelector('.hist-fichas');
    if (fichasEl) fichasEl.innerHTML = fichas();
    const det = content.querySelector('[data-hist-detalle]');
    if (det) det.innerHTML = detalle();
    resaltar();
  });

  render();
  overlay.classList.remove('hidden');
  return content;
}
