// ── features/accounts ─────────────────────────────────────────────────────────
// Cuentas y fondos, fusionada con Contabilidad real (simplificación grande,
// 2026-09): eran dos vistas separadas, pero Contabilidad ya exigía tener
// Cuentas activa y el histórico de saldos de Cuentas pasa por el ledger de
// Contabilidad desde F4 — dos rutas para lo mismo. Ahora es una sola vista
// con pestañas (ver tabs.ts): Cuentas, Movimientos, Importar CSV, Cierre y
// precisión. Los paneles de contabilidad (transactions-panel.ts,
// import-panel.ts, cierre-panel.ts, precision-panel.ts) se movieron aquí tal
// cual desde la antigua `features/accounting/`, que solo conserva `dom.ts`
// (helpers de DOM compartidos por medio proyecto, no específicos de
// contabilidad).
//
// Cambios respecto a la versión legacy, además del tipado:
//   · delegación de eventos: se van los `onclick="AccountsModule.x('<id>')"`, y
//     con ellos el riesgo de romper el atributo con comillas en un nombre;
//   · el histórico de saldos pasa a ser el de puntos de control del ledger
//     (F4). Antes lo escribían dos módulos sobre el mismo campo y el ledger
//     machacaba lo añadido desde aquí (ver historico.ts);
//   · los flujos del período de un fondo salen del motor (`proyectarTransferencias`),
//     no de un contador de ocurrencias propio que además seguía hablando de
//     frecuencias ('trimestral', 'semestral', 'anual') que el esquema ya no
//     tiene — con el esquema actual contaba 0 y no lo notaba nadie;
//   · las tablas de tramos de ganancias de capital ya se pueden definir por
//     ejercicio, que es lo que el motor lleva resolviendo desde 1.5;
//   · el selector de tipo no ofrece "Plan de pensiones": esta vista los filtra
//     (los gestiona Nóminas), así que crear uno aquí lo hacía desaparecer.

import { formatEUR } from '@/core/money';
import { todayISO, type ISODate } from '@/core/dates';
import { modeloFondoDe } from '@/core/accounts';
import { crearResolverTramos } from '@/core/tax/tables';
import { TRAMOS_IRPF_DEFAULT, type Tramos } from '@/core/tax/irpf';
import { TRAMOS_AHORRO_DEFAULT } from '@/core/tax/ahorro';
import { generarExtracto, type StatementAccount } from '@/engine/statement';
import type { CashEvent } from '@/engine/types';
import type { PlanAportacion } from '@/engine/providers/contributions';
import type { PeriodoInflacion } from '@/core/inflation';
import type { FeatureManifest } from '@/app/feature-registry';
import type { Account, AppConfig, Expense, Loan, Nomina, TablaFiscalAnual } from '@/state/schema';
import type { Ledger } from '@/accounting/ledger';
import type { TagService } from '@/accounting/tags';
import type { PrecisionAnalyzer } from '@/accounting/precision';
import type { Adjuster } from '@/accounting/adjust';
import { confirmar, contenedorModalLimpio, esc, onClick, toast } from '../accounting/dom';
import { carteraFiscalHtml, renderAccountCard, FLUJOS_VACIOS, type CardCtx, type FlujosCuenta, type LineaFlujo } from './card';
import { construirCuenta, formularioCuenta, wireFormularioCuenta } from './form';
import { historicoDeCuenta, historicoHtml } from './historico';
import { createTramosGananciasModal } from './tramos-ganancias';
import { aplicarTraslado, cuentasTrasladables, planTraslado, type CambioTraslado } from './traslado';
import { pestanasCuentasHtml, type PestanaCuentas } from './tabs';
import { estadoPanelInicial, renderTransactionsPanel, wireTransactionsPanel, type EstadoPanel } from './transactions-panel';
import { renderPrecisionPanel, wirePrecisionPanel } from './precision-panel';
import { estadoImportInicial, renderImportPanel, wireImportPanel, type EstadoImport } from './import-panel';
import { estadoCierreInicial, renderCierrePanel, wireCierrePanel, type EstadoCierre } from './cierre-panel';

export interface AccountsStoreLike {
  get(key: 'accounts'): Account[];
  get(key: 'expenses'): Expense[];
  get(key: 'loans'): Loan[];
  get(key: 'nominas'): Nomina[];
  get(key: 'inflacion'): PeriodoInflacion[];
  get(key: 'tramosIRPFHistorico'): TablaFiscalAnual[];
  get(key: 'tramosGananciasCapitalHistorico'): TablaFiscalAnual[];
  get(key: 'config'): AppConfig;
  set(key: 'accounts', value: Account[]): void;
  set(key: 'expenses', value: Expense[]): void;
  set(key: 'nominas', value: Nomina[]): void;
  set(key: 'loans', value: Loan[]): void;
  set(key: 'tramosGananciasCapitalHistorico', value: TablaFiscalAnual[]): void;
  patchConfig(patch: Partial<AppConfig>): void;
  addItem(col: 'accounts', item: Omit<Account, '_id'> & { _id?: string }): Account;
  updateItem(col: 'accounts', id: string, patch: Partial<Account>): void;
  removeItem(col: 'accounts', id: string): void;
}

export interface AccountsViewDeps {
  store: AccountsStoreLike;
  /** Puntos de control: el ledger manda sobre el pasado desde F4. */
  ledger: Ledger;
  tags: TagService;
  precision: PrecisionAnalyzer;
  adjuster: Adjuster;
  onDatosCambiados?: () => void;
  /** Inyectable para que los tests no dependan del día en que se ejecutan. */
  hoy?: () => ISODate;
}

const ICONO =
  'M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z';

export function createAccountsFeature(deps: AccountsViewDeps): FeatureManifest {
  const hoy = deps.hoy ?? todayISO;
  const notificar = () => deps.onDatosCambiados?.();

  /** Modo de la tarjeta de fondo de inversión, por cuenta. */
  const invModo = new Map<string, 'real' | 'proyeccion'>();

  // ── Pestaña activa y estado de los paneles de contabilidad ──────────────────
  // Cuentas y Contabilidad eran dos vistas separadas; ahora son pestañas de la
  // misma (ver tabs.ts). El estado de cada panel es de interfaz, no del
  // usuario, así que no va al store — igual que hacía la vista de Contabilidad.
  let tabActiva: PestanaCuentas = 'cuentas';
  const estadoTx: EstadoPanel = estadoPanelInicial(hoy().slice(0, 7));
  const estadoImport: EstadoImport = estadoImportInicial();
  const estadoCierre: EstadoCierre = estadoCierreInicial();

  const estimaciones = () => deps.store.get('expenses');
  const cuentasTodas = () => deps.store.get('accounts');

  const txDeps = {
    ledger: deps.ledger,
    accounts: cuentasTodas,
    estimaciones,
    loans: () => deps.store.get('loans'),
    nominas: () => deps.store.get('nominas'),
    tagsConocidas: () => deps.tags.todas(),
    onDatosCambiados: notificar,
    hoy,
  };
  const impDeps = { ledger: deps.ledger, accounts: cuentasTodas, onDatosCambiados: notificar };
  const config = () => deps.store.get('config');
  // El intervalo de la cabecera del dashboard, para cerrar sobre él en vez de
  // mes a mes.
  const periodoHeader = () => ({ desde: config().dashboardStart, hasta: config().dashboardEnd });

  const cierreDeps = {
    ledger: deps.ledger,
    precision: deps.precision,
    adjuster: deps.adjuster,
    estimaciones,
    // Lo previsto no vive solo en `expenses`: la nómina y la cuota del préstamo
    // son lo más previsible que hay, y sin ellas el cierre daba «previsto 0» en
    // ingresos y la hipoteca salía como gasto imprevisto todos los meses.
    nominas: () => deps.store.get('nominas'),
    loans: () => deps.store.get('loans'),
    resolverTramosIRPF: () => crearResolverTramos(deps.store.get('tramosIRPFHistorico'), config().tramos_irpf ?? TRAMOS_IRPF_DEFAULT),
    omitidos: () => config().cierreOmitidos ?? [],
    setOmitidos: (claves: string[]) => deps.store.patchConfig({ cierreOmitidos: claves }),
    onDatosCambiados: notificar,
    periodo: periodoHeader,
    hoy,
  };
  // La tabla de precisión sigue al modo del cierre, que se pinta justo encima.
  const precDeps = {
    precision: deps.precision,
    adjuster: deps.adjuster,
    estimaciones,
    onDatosCambiados: notificar,
    rango: () => (estadoCierre.modo === 'periodo' ? periodoHeader() : null),
    hoy,
  };

  const nombreCuenta = (id: string) => deps.store.get('accounts').find((a) => a._id === id)?.nombre ?? id;

  const tramosIRPF = (): Tramos =>
    crearResolverTramos(deps.store.get('tramosIRPFHistorico'), config().tramos_irpf ?? TRAMOS_IRPF_DEFAULT)(Number(hoy().slice(0, 4)));
  const resolverGanancias = () =>
    crearResolverTramos(deps.store.get('tramosGananciasCapitalHistorico'), config().tramosGananciasCapital ?? TRAMOS_AHORRO_DEFAULT);
  const tramosGanancias = (): Tramos => resolverGanancias()(Number(hoy().slice(0, 4)));

  // ── Flujos proyectados sobre los fondos ─────────────────────────────────────

  /**
   * Aportaciones y reembolsos de cada cuenta dentro del período del dashboard,
   * tal y como los proyecta el motor (una sola pasada para todas las cuentas).
   * De ahí sale también la retención del art. 101 de los reembolsos, que antes
   * la vista aproximaba por su cuenta.
   */
  function calcularFlujos(): Map<string, FlujosCuenta> {
    const cfg = config();
    const accounts = deps.store.get('accounts');
    const eventos = generarExtracto({
      loans: [],
      expenses: deps.store.get('expenses').filter((e) => e.tipo === 'transferencia'),
      accounts: accounts as StatementAccount[],
      config: { dashboardStart: cfg.dashboardStart, dashboardEnd: cfg.dashboardEnd, fechaReferencia: cfg.dashboardStart },
      nominas: [],
      resolverTramosGanancias: resolverGanancias(),
    });

    const mapa = new Map<string, FlujosCuenta>();
    const dameFlujos = (id: string) => {
      let f = mapa.get(id);
      if (!f) {
        f = { entradas: [], salidas: [], totalAportaciones: 0, totalReembolsos: 0, retencion: 0 };
        mapa.set(id, f);
      }
      return f;
    };
    /** Las ocurrencias de una misma transferencia se agrupan en una línea. */
    const acumular = (lineas: LineaFlujo[], ev: CashEvent) => {
      const clave = `${ev.sourceId}`;
      const existente = lineas.find((l) => l.concepto === clave);
      const linea = existente ?? { concepto: clave, contraparte: '', total: 0, ocurrencias: 0 };
      linea.total += Math.abs(ev.cuantia);
      linea.ocurrencias += 1;
      if (!existente) lineas.push(linea);
    };

    for (const ev of eventos) {
      if (!ev.cuenta) continue;
      const f = dameFlujos(ev.cuenta);
      if (ev.sourceType === 'transfer-in' || ev.sourceType === 'traspaso-in') {
        f.totalAportaciones += Math.abs(ev.cuantia);
        acumular(f.entradas, ev);
      } else if (ev.sourceType === 'transfer-out' || ev.sourceType === 'traspaso-out') {
        f.totalReembolsos += Math.abs(ev.cuantia);
        acumular(f.salidas, ev);
      } else if (ev.sourceType === 'investment-tax') {
        f.retencion += Math.abs(ev.cuantia);
      }
    }

    // Las líneas se guardan con el id de la transferencia; se traducen a texto
    const expenses = deps.store.get('expenses');
    for (const f of mapa.values()) {
      for (const [lineas, propia] of [
        [f.entradas, 'cuenta'],
        [f.salidas, 'cuentaDestino'],
      ] as const) {
        for (const l of lineas) {
          const exp = expenses.find((e) => e._id === l.concepto);
          l.contraparte = nombreCuenta(exp?.[propia] ?? 'default');
          l.concepto = exp?.concepto || (propia === 'cuenta' ? 'Aportación' : 'Reembolso');
        }
      }
    }
    return mapa;
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  function render(container: HTMLElement): void {
    const accionesCuentas =
      tabActiva === 'cuentas'
        ? `<div class="page-actions">
          <button class="btn-secondary" data-tramos-ganancias title="Configurar los tramos del impuesto sobre ganancias de capital">⚙ Tramos ganancias capital</button>
          <button class="btn-secondary" data-reset-base>↻ Actualizar saldo base</button>
          <button class="btn-primary" data-nueva-acc>+ Nueva cuenta / fondo</button>
        </div>`
        : '';

    let contenido: string;
    if (tabActiva === 'cuentas') {
      const todas = deps.store.get('accounts');
      // Los planes de pensiones se gestionan en Nóminas: su fiscalidad es la del
      // trabajo (ver features/salaries/pensions.ts).
      const cuentas = todas.filter((a) => modeloFondoDe(a) !== 'pension');
      const flujos = calcularFlujos();
      const ctx: CardCtx = {
        config: config(),
        inflacion: deps.store.get('inflacion'),
        nominas: deps.store.get('nominas'),
        tramosIRPF: tramosIRPF(),
        tramosGanancias: tramosGanancias(),
        flujos: (id) => flujos.get(id) ?? FLUJOS_VACIOS,
        invModo: (id) => invModo.get(id) ?? 'proyeccion',
      };
      contenido = `${carteraFiscalHtml(cuentas, ctx.tramosGanancias)}<div class="grid-3">${cuentas.map((a) => renderAccountCard(a, ctx)).join('')}</div>`;
    } else if (tabActiva === 'movimientos') {
      contenido = `<div id="acc-tx"></div>`;
    } else if (tabActiva === 'importar') {
      contenido = `<div id="acc-import"></div>`;
    } else {
      contenido = `<div id="acc-cierre"></div><div id="acc-precision" data-feature="precision-estimaciones"></div>`;
    }

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Cuentas y <span>Contabilidad</span></h1>
        ${accionesCuentas}
      </div>
      ${pestanasCuentasHtml(tabActiva)}
      ${contenido}`;

    const refrescar = () => render(container);
    if (tabActiva === 'movimientos') {
      const zona = container.querySelector<HTMLElement>('#acc-tx') as HTMLElement;
      zona.innerHTML = renderTransactionsPanel(txDeps, estadoTx);
      wireTransactionsPanel(zona, txDeps, estadoTx, refrescar);
    } else if (tabActiva === 'importar') {
      const zona = container.querySelector<HTMLElement>('#acc-import') as HTMLElement;
      zona.innerHTML = renderImportPanel(impDeps, estadoImport);
      wireImportPanel(zona, impDeps, estadoImport, refrescar);
    } else if (tabActiva === 'cierre') {
      const zonaCierre = container.querySelector<HTMLElement>('#acc-cierre') as HTMLElement;
      const zonaPrec = container.querySelector<HTMLElement>('#acc-precision') as HTMLElement;
      zonaCierre.innerHTML = renderCierrePanel(cierreDeps, estadoCierre);
      zonaPrec.innerHTML = renderPrecisionPanel(precDeps);
      wireCierrePanel(zonaCierre, cierreDeps, estadoCierre, refrescar);
      wirePrecisionPanel(zonaPrec, precDeps, refrescar);
    }
  }

  // ── Modales ─────────────────────────────────────────────────────────────────

  const overlay = () => document.getElementById('modal-overlay');
  const contenido = () => contenedorModalLimpio();
  const cerrarModal = () => overlay()?.classList.add('hidden');

  function abrirModal(titulo: string, html: string): HTMLElement | null {
    const ov = overlay();
    const el = contenido();
    if (!ov || !el) return null;
    el.innerHTML = titulo ? `<div class="modal-title">${esc(titulo)}</div>${html}` : html;
    ov.classList.remove('hidden');
    onClick(el, '[data-cancelar]', cerrarModal);
    return el;
  }

  function abrirFormularioCuenta(id: string | null, refrescar: () => void): void {
    const acc = id ? (deps.store.get('accounts').find((a) => a._id === id) ?? null) : null;
    const plan: PlanAportacion[] = [...(acc?.planAportaciones ?? [])].map((p) => ({ ...p }));
    // El saldo conocido sale del ledger, que es quien manda sobre el pasado
    const saldoAnterior = acc ? saldoConocido(acc) : null;
    const el = abrirModal(
      id ? 'Editar cuenta / fondo' : 'Nueva cuenta / fondo',
      formularioCuenta(acc, {
        nominas: deps.store.get('nominas'),
        hoy: hoy(),
        saldoActual: saldoAnterior ?? 0,
      }),
    );
    if (!el) return;
    wireFormularioCuenta(el, plan, hoy());

    onClick(el, '[data-guardar-acc]', (btn) => {
      const editId = btn.getAttribute('data-guardar-acc') || '';
      const { datos, punto, error } = construirCuenta(el, plan, acc, saldoAnterior, hoy());
      if (error) return toast(error, 'err');

      let cuentaId = editId;
      if (editId) deps.store.updateItem('accounts', editId, datos);
      else cuentaId = deps.store.addItem('accounts', datos as Omit<Account, '_id'>)._id;
      if (punto) deps.ledger.registrarPuntoControl(cuentaId, punto.fecha, punto.saldo, punto.nota);

      toast(editId ? 'Actualizada' : 'Cuenta / fondo creado');
      notificar();
      cerrarModal();
      refrescar();
    });
  }

  /** Último saldo real conocido de la cuenta: su punto de control más reciente. */
  function saldoConocido(acc: Account): number | null {
    const puntos = deps.ledger.puntosControl(acc._id);
    if (puntos.length > 0) return historicoDeCuenta(puntos)[0].saldo;
    return acc.saldo ?? null;
  }

  /**
   * «Trasladar a otra cuenta»: los gastos, ingresos, nóminas y préstamos de
   * una cuenta pasan a otra desde una fecha (cambio de banco o de cuenta
   * principal). Ver las reglas en ./traslado. `intro` explica por qué se abre
   * cuando lo hace sola (al marcar otra cuenta como principal).
   */
  function abrirTraslado(origenPre: string | null, destinoPre: string | null, refrescar: () => void, intro = ''): void {
    const cuentas = cuentasTrasladables(deps.store.get('accounts'));
    if (cuentas.length < 2) {
      toast('Hace falta al menos otra cuenta activa a la que trasladar', 'err');
      return;
    }
    let origen = origenPre && cuentas.some((a) => a._id === origenPre) ? origenPre : cuentas[0]._id;
    let destino =
      destinoPre && destinoPre !== origen && cuentas.some((a) => a._id === destinoPre)
        ? destinoPre
        : (cuentas.find((a) => a._id !== origen) as Account)._id;
    let fecha = hoy();
    let hacerPrincipal = !!cuentas.find((a) => a._id === origen)?.esCuentaPrincipal;
    let desactivarOrigen = false;
    const datos = () => ({ expenses: deps.store.get('expenses'), nominas: deps.store.get('nominas'), loans: deps.store.get('loans') });
    const nombre = (id: string) => cuentas.find((a) => a._id === id)?.nombre ?? id;
    const opciones = (sel: string) =>
      cuentas.map((a) => `<option value="${esc(a._id)}"${a._id === sel ? ' selected' : ''}>${esc(a.nombre)}</option>`).join('');
    const ETIQUETA: Record<CambioTraslado['coleccion'], string> = { expenses: 'Gasto/ingreso', nominas: 'Nómina', loans: 'Préstamo' };

    const el = abrirModal('Trasladar a otra cuenta', '<div data-traslado></div>');
    if (!el) return;
    const caja = el.querySelector('[data-traslado]') as HTMLElement;

    const pintar = () => {
      const cambios = origen === destino ? [] : planTraslado(datos(), origen, fecha);
      const filas = cambios
        .map(
          (c) => `<div class="flex gap-8 items-center" style="padding:6px 0;border-bottom:1px solid var(--border)">
            <span class="badge" style="min-width:92px;text-align:center">${ETIQUETA[c.coleccion]}</span>
            <span style="flex:1">${esc(c.nombre)}${c.campo === 'cuentaDestino' ? ' <span class="text-sm" style="color:var(--text3)">(destino de la transferencia)</span>' : ''}</span>
            <span class="text-sm" style="color:var(--text3)">${c.accion === 'partir' ? 'sigue en la nueva desde la fecha' : 'cambia de cuenta'}</span>
          </div>`,
        )
        .join('');
      caja.innerHTML = `
        ${intro ? `<div class="auth-hint mb-12">${esc(intro)}</div>` : ''}
        <p class="text-sm" style="color:var(--text2);margin:0 0 12px">
          Para cuando cambias de banco o de cuenta principal: lo que se cobraba en una cuenta pasa a la otra desde una fecha.
          Lo anterior se queda donde estaba.
        </p>
        <div class="grid-3">
          <div class="form-group"><label class="form-label" for="tr-origen">Desde la cuenta</label>
            <select class="form-select" id="tr-origen">${opciones(origen)}</select></div>
          <div class="form-group"><label class="form-label" for="tr-destino">A la cuenta</label>
            <select class="form-select" id="tr-destino">${opciones(destino)}</select></div>
          <div class="form-group"><label class="form-label" for="tr-fecha">A partir del</label>
            <input class="form-input" type="date" id="tr-fecha" value="${esc(fecha)}"/></div>
        </div>
        ${
          // Si el destino ya es la principal (por ejemplo, se acaba de marcar
          // con la ★), no hay nada que elegir.
          deps.store.get('accounts').find((a) => a._id === destino)?.esCuentaPrincipal
            ? ''
            : `<div class="form-row mt-8">
          <label class="toggle"><input type="checkbox" id="tr-principal"${hacerPrincipal ? ' checked' : ''}/><span class="toggle-slider"></span></label>
          <label class="form-label" for="tr-principal" style="margin:0">Hacer principal «${esc(nombre(destino))}»</label>
        </div>`
        }
        <div class="form-row mt-8">
          <label class="toggle"><input type="checkbox" id="tr-desactivar"${desactivarOrigen ? ' checked' : ''}/><span class="toggle-slider"></span></label>
          <label class="form-label" for="tr-desactivar" style="margin:0">Desactivar «${esc(nombre(origen))}» (la has cerrado)</label>
        </div>
        <div class="card-title mt-12">${
          origen === destino
            ? 'Elige dos cuentas distintas'
            : cambios.length
              ? `Se trasladan ${cambios.length}`
              : 'No hay nada que trasladar'
        }</div>
        <div style="max-height:220px;overflow-y:auto">${filas || `<div class="text-sm" style="color:var(--text3);padding:8px 0">${origen === destino ? '' : `«${esc(nombre(origen))}» no tiene gastos, nóminas ni préstamos vivos a partir de esa fecha.`}</div>`}</div>
        <div class="text-sm mt-8" style="color:var(--text3)">
          El saldo que quede en «${esc(nombre(origen))}» no se mueve: si lo pasaste a la otra, añade una transferencia en Gastos e Ingresos.
        </div>
        <div class="flex gap-8 mt-16" style="justify-content:flex-end">
          <button class="btn-secondary" data-cancelar>Cancelar</button>
          <button class="btn-primary" data-trasladar ${origen === destino || (!cambios.length && !hacerPrincipal && !desactivarOrigen) ? 'disabled' : ''}>Trasladar</button>
        </div>`;
    };

    caja.addEventListener('change', (ev) => {
      const t = ev.target as HTMLInputElement;
      if (t.id === 'tr-origen') origen = t.value;
      else if (t.id === 'tr-destino') destino = t.value;
      else if (t.id === 'tr-fecha') fecha = t.value || hoy();
      else if (t.id === 'tr-principal') hacerPrincipal = t.checked;
      else if (t.id === 'tr-desactivar') desactivarOrigen = t.checked;
      pintar();
    });
    onClick(caja, '[data-trasladar]', () => {
      if (origen === destino) return;
      const d = datos();
      const cambios = planTraslado(d, origen, fecha);
      const nuevo = aplicarTraslado(
        d,
        cambios,
        destino,
        fecha,
        () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
      );
      deps.store.set('expenses', nuevo.expenses);
      deps.store.set('nominas', nuevo.nominas);
      deps.store.set('loans', nuevo.loans);
      if (hacerPrincipal || desactivarOrigen) {
        deps.store.set(
          'accounts',
          deps.store.get('accounts').map((a) => ({
            ...a,
            ...(hacerPrincipal ? { esCuentaPrincipal: a._id === destino } : {}),
            ...(desactivarOrigen && a._id === origen ? { activo: false, esCuentaPrincipal: false } : {}),
          })),
        );
      }
      toast(`${cambios.length} traslado${cambios.length !== 1 ? 's' : ''} a «${nombre(destino)}» desde el ${fecha}`);
      notificar();
      cerrarModal();
      refrescar();
    });
    pintar();
  }

  function abrirHistorico(accId: string, refrescar: () => void): void {
    const acc = deps.store.get('accounts').find((a) => a._id === accId);
    if (!acc) return;
    const el = abrirModal(
      'Histórico de saldos',
      historicoHtml(acc.nombre, accId, historicoDeCuenta(deps.ledger.puntosControl(accId)), acc.saldoInicial || 0, hoy(), {
        semanalActivo: deps.ledger.historicoSemanalActivo(accId),
      }),
    );
    if (!el) return;

    const reabrir = () => {
      refrescar();
      abrirHistorico(accId, refrescar);
    };

    onClick(el, '[data-hist-anadir]', () => {
      const fecha = (el.querySelector('#hi-fecha') as HTMLInputElement | null)?.value ?? '';
      const saldo = parseFloat((el.querySelector('#hi-saldo') as HTMLInputElement | null)?.value ?? '');
      const nota = (el.querySelector('#hi-nota') as HTMLInputElement | null)?.value.trim() ?? '';
      if (!fecha || !Number.isFinite(saldo)) return toast('Fecha y saldo requeridos', 'err');
      deps.ledger.registrarPuntoControl(accId, fecha, saldo, nota || undefined);
      toast('Punto añadido');
      notificar();
      reabrir();
    });
    onClick(el, '[data-hist-borrar]', (btn) => {
      const [, puntoId] = (btn.getAttribute('data-hist-borrar') || '').split('|');
      deps.ledger.eliminarPuntoControl(puntoId);
      toast('Eliminado');
      notificar();
      reabrir();
    });
    onClick(el, '[data-hist-semanal]', (btn) => {
      const cuentaId = btn.getAttribute('data-hist-semanal') as string;
      const n = deps.ledger.generarPuntosSemanales(cuentaId);
      toast(
        n > 0
          ? `Histórico con ${n} punto${n !== 1 ? 's' : ''} semanal${n !== 1 ? 'es' : ''}`
          : 'Sin movimientos con los que calcular el histórico',
      );
      notificar();
      reabrir();
    });
    onClick(el, '[data-hist-quitar-calculados]', (btn) => {
      const cuentaId = btn.getAttribute('data-hist-quitar-calculados') as string;
      const n = deps.ledger.eliminarPuntosDerivados(cuentaId);
      toast(`${n} punto${n !== 1 ? 's' : ''} calculado${n !== 1 ? 's' : ''} quitado${n !== 1 ? 's' : ''}`);
      notificar();
      reabrir();
    });
    el.querySelector<HTMLInputElement>('[data-hist-semanal-activo]')?.addEventListener('change', (e) => {
      const input = e.currentTarget as HTMLInputElement;
      const cuentaId = input.getAttribute('data-hist-semanal-activo') as string;
      const n = deps.ledger.setHistoricoSemanal(cuentaId, input.checked);
      toast(input.checked ? `Cálculo semanal activado (${n} punto${n !== 1 ? 's' : ''})` : 'Cálculo semanal desactivado');
      notificar();
      reabrir();
    });
    onClick(el, '[data-hist-inicial]', (btn) => {
      const [cuentaId, puntoId] = (btn.getAttribute('data-hist-inicial') || '').split('|');
      const punto = deps.ledger.puntosControl(cuentaId).find((p) => p._id === puntoId);
      if (!punto) return;
      const saldo = historicoDeCuenta([punto])[0].saldo;
      deps.store.updateItem('accounts', cuentaId, { saldoInicial: saldo, fechaInicialSaldo: punto.fecha });
      toast(`Punto inicial → ${punto.fecha} (${formatEUR(saldo)})`);
      notificar();
      reabrir();
    });
  }

  /** Recalibra el arranque del extracto: saldo inicial = saldo real de hoy. */
  function actualizarSaldoBase(refrescar: () => void): void {
    const activas = deps.store.get('accounts').filter((a) => a.activo);
    if (activas.length === 0) return toast('No hay cuentas activas', 'err');
    const t = hoy();
    const lineas = activas.map((a) => `• ${a.nombre}: ${formatEUR(saldoConocido(a) ?? a.saldoInicial ?? 0)}`).join('\n');
    if (
      !confirmar(
        `¿Actualizar el saldo inicial de estas cuentas a su saldo actual (${t})?\n\n${lineas}\n\nEsto recalibra el punto de arranque del dashboard.`,
      )
    )
      return;
    for (const a of activas) {
      deps.store.updateItem('accounts', a._id, { saldoInicial: saldoConocido(a) ?? a.saldoInicial ?? 0, fechaInicialSaldo: t });
    }
    toast('Saldo base actualizado');
    notificar();
    refrescar();
  }

  // ── Cableado ────────────────────────────────────────────────────────────────

  function wire(container: HTMLElement, refrescar: () => void, tramos: ReturnType<typeof createTramosGananciasModal>): void {
    onClick(container, '[data-cuentas-tab]', (el) => {
      tabActiva = (el.getAttribute('data-cuentas-tab') as PestanaCuentas) || 'cuentas';
      refrescar();
    });
    onClick(container, '[data-nueva-acc]', () => abrirFormularioCuenta(null, refrescar));
    onClick(container, '[data-editar-acc]', (el) => abrirFormularioCuenta(el.getAttribute('data-editar-acc'), refrescar));
    onClick(container, '[data-tramos-ganancias]', () => tramos.abrir());
    onClick(container, '[data-reset-base]', () => actualizarSaldoBase(refrescar));
    onClick(container, '[data-hist-acc]', (el) => abrirHistorico(el.getAttribute('data-hist-acc') as string, refrescar));

    onClick(container, '[data-principal-acc]', (el) => {
      const id = el.getAttribute('data-principal-acc') as string;
      const anterior = deps.store.get('accounts').find((a) => a.esCuentaPrincipal && a._id !== id);
      deps.store.set(
        'accounts',
        deps.store.get('accounts').map((a) => ({ ...a, esCuentaPrincipal: a._id === id })),
      );
      toast('Cuenta marcada como principal');
      notificar();
      refrescar();
      // Cambiar la principal no mueve los cobros: si la anterior tiene cosas
      // vivas, se ofrece trasladarlas (se puede cancelar sin más).
      if (
        anterior &&
        planTraslado(
          { expenses: deps.store.get('expenses'), nominas: deps.store.get('nominas'), loans: deps.store.get('loans') },
          anterior._id,
          hoy(),
        ).length > 0
      ) {
        abrirTraslado(
          anterior._id,
          id,
          refrescar,
          `Has cambiado la cuenta principal. Eso solo decide la cuenta que se propone por defecto: lo que se cobraba en «${anterior.nombre}» sigue allí. ¿Lo pasas a la nueva?`,
        );
      }
    });
    onClick(container, '[data-trasladar-acc]', (el) => abrirTraslado(el.getAttribute('data-trasladar-acc'), null, refrescar));

    onClick(container, '[data-borrar-acc]', (el) => {
      const id = el.getAttribute('data-borrar-acc') as string;
      const accounts = deps.store.get('accounts');
      if (accounts.length <= 1) return toast('Debe existir al menos una cuenta', 'err');
      const cuenta = accounts.find((a) => a._id === id);
      if (!cuenta) return;

      // ¿Qué cuelga de esta cuenta? Borrarla sin más dejaba movimientos, puntos
      // de control y estimaciones apuntando a una cuenta que ya no existe
      // (docs/14, BUG-23). Si tiene algo, se ofrece DESACTIVARLA: deja de
      // contar en la proyección y conserva su historial.
      const usos = [
        [deps.ledger?.transacciones({ cuentaId: id }).length ?? 0, 'movimiento', 'movimientos'],
        [deps.ledger?.puntosControl(id).filter((p) => p.origen !== 'derivado').length ?? 0, 'saldo anotado', 'saldos anotados'],
        [
          deps.store.get('expenses').filter((e) => (e.cuenta || 'default') === id || e.cuentaDestino === id).length,
          'gasto o ingreso',
          'gastos o ingresos',
        ],
        [deps.store.get('nominas').filter((n) => n.cuenta === id).length, 'nómina', 'nóminas'],
        [deps.store.get('loans').filter((l) => (l.cuenta || 'default') === id).length, 'préstamo', 'préstamos'],
      ] as [number, string, string][];
      const detalle = usos.filter(([n]) => n > 0).map(([n, uno, varios]) => `${n} ${n === 1 ? uno : varios}`);

      if (detalle.length > 0) {
        if (cuenta.activo === false) return toast('Esta cuenta ya está desactivada y tiene datos: no se puede eliminar', 'warn');
        if (
          !confirmar(
            `«${cuenta.nombre}» tiene ${detalle.join(', ')}.\n\nNo se puede eliminar sin dejar esos datos sueltos. ¿Desactivarla? Dejará de contar en la proyección y conservará su historial; puedes reactivarla al editarla.`,
          )
        )
          return;
        let cuentas = deps.store.get('accounts').map((a) => (a._id === id ? { ...a, activo: false, esCuentaPrincipal: false } : a));
        if (!cuentas.some((a) => a.esCuentaPrincipal)) {
          const sustituta = cuentas.find((a) => a.activo !== false) ?? cuentas[0];
          cuentas = cuentas.map((a) => (a._id === sustituta._id ? { ...a, esCuentaPrincipal: true } : a));
        }
        deps.store.set('accounts', cuentas);
        toast('Cuenta desactivada');
        notificar();
        refrescar();
        return;
      }

      if (!confirmar(`¿Eliminar la cuenta «${cuenta.nombre}»? No tiene movimientos ni nada asociado.`)) return;
      deps.store.removeItem('accounts', id);
      // `removeItem` no revisa invariantes: si se ha ido la principal, hay que
      // designar otra o los gastos nuevos se quedan sin cuenta por defecto.
      const restantes = deps.store.get('accounts');
      if (restantes.length > 0 && !restantes.some((a) => a.esCuentaPrincipal)) {
        deps.store.set(
          'accounts',
          restantes.map((a, i) => (i === 0 ? { ...a, esCuentaPrincipal: true } : a)),
        );
      }
      toast('Cuenta eliminada');
      notificar();
      refrescar();
    });

    onClick(container, '[data-inv-modo]', (el) => {
      const [id, modo] = (el.getAttribute('data-inv-modo') || '').split('|');
      invModo.set(id, modo === 'real' ? 'real' : 'proyeccion');
      refrescar();
    });
  }

  let tramosModal: ReturnType<typeof createTramosGananciasModal> | null = null;

  return {
    id: 'accounts',
    route: 'accounts',
    nombre: 'Cuentas y contabilidad',
    flagId: 'accounts',
    seccion: 1, // "Mi dinero"
    iconoPath: ICONO,
    mount(container: HTMLElement) {
      const refrescar = () => render(container);
      tramosModal ??= createTramosGananciasModal({
        store: deps.store,
        onDatosCambiados: () => {
          notificar();
          refrescar();
        },
        año: () => Number(hoy().slice(0, 4)),
      });
      render(container);
      if (container.dataset.wired !== '1') {
        wire(container, refrescar, tramosModal);
        container.dataset.wired = '1';
      }
    },
  };
}
