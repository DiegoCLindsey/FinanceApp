// Depends on: State, FinanceMath, UI
const DashboardModule = (() => {
  let charts={}, activeTags=new Set(), filtroAccounts=[], chartMode='summed', tagGroupsMode='desglosado', ventanaVelas='mes';
  // Eje Y de «Evolución del saldo» en escala logarítmica. Como chartMode, es
  // un toggle visual que sobrevive a los repintados pero no se guarda.
  let escalaLog=false;
  // Velas: «Real vs previsto» compara las velas del saldo real con las de la
  // previsión (renderChartVelasComparadas). Toggle visual, como chartMode.
  let velasComparar=false;
  // «Este mes» / «Periodo seleccionado»: un único selector para las dos
  // secciones que lo usan (Resumen y Préstamos) — mismo patrón que
  // `ventanaVelas` (mensual/anual) para las velas: un modo, no dos vistas
  // apiladas una debajo de otra.
  let dashScope = 'mes';
  // Pestaña activa del cuadro de mando. Vive fuera de render() para sobrevivir
  // a los repintados (igual que chartMode/ventanaVelas): cambiar un filtro no
  // debe devolver al usuario a la primera pestaña.
  let dashTab = 'resumen';
  const DASH_TABS = [
    ['resumen', 'Resumen'],
    ['prestamos', 'Préstamos'],
    ['personas', 'Por persona'],
    ['analisis', 'Análisis por etiquetas'],
  ];
  // Stable color palette for promoted tags (index 0 reserved for base categories)
  const _TAG_PROMO_PALETTE = ['#f97316','#eab308','#22d3ee','#a78bfa','#34d399','#fb7185','#60a5fa','#c084fc','#4ade80','#f472b6'];
  // colchon + historial toggles driven from config, no local state needed

  // Fecha civil (YYYY-MM-DD) de un Date LOCAL. Ver la nota larga en
  // finance-math.js: toISOString() convierte a UTC y corre las fechas un día
  // atrás en husos con desfase positivo, que es el nuestro.
  function _fechaLocal(d) {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  /**
   * Deja un punto por día: el último de cada `x` (fecha a medianoche). Las
   * líneas del saldo son escalonadas, y lo que pasa dentro de un día no se ve a
   * escala de meses; con 4.000 movimientos se dibujaban 4.000 puntos por línea
   * para pintar a lo sumo uno por día. La entrada viene ordenada por fecha.
   */
  function _ultimoPorDia(puntos) {
    const out = [];
    for (const pt of puntos) {
      if (out.length && out[out.length - 1].x === pt.x) out[out.length - 1] = pt;
      else out.push(pt);
    }
    return out;
  }

  /**
   * Un aviso en lugar de la gráfica, SIN quitar el <canvas>: antes se
   * sustituía el contenedor entero, y al cambiar a otro modo ya no había
   * dónde pintar.
   */
  function _avisoGrafica(ctx, texto) {
    ctx.style.display = 'none';
    const aviso = document.createElement('div');
    aviso.className = 'text-sm';
    aviso.dataset.avisoGrafica = '';
    aviso.style.cssText = 'text-align:center;padding:40px;color:var(--text3)';
    aviso.textContent = texto;
    ctx.parentElement?.appendChild(aviso);
  }
  function _quitarAvisoGrafica(ctx) {
    ctx.style.display = '';
    ctx.parentElement?.querySelectorAll('[data-aviso-grafica]').forEach(a => a.remove());
  }
  /** Las velas son una funcionalidad que se puede apagar (Funcionalidades → Velas del saldo). */
  function _velasActivas() {
    const flags = window.FinanceApp?.flags;
    return !flags?.isEnabled || flags.isEnabled('velas-saldo');
  }

  /**
   * El total de la diferencia de «Corregir con saldo real»: cuánto se había
   * desviado la previsión (desde el inicio del periodo) al llegar al último
   * saldo real conocido. Vacío si no está activo o no hay saldo real.
   */
  function _pintarNotaCorreccion(extracto) {
    const nota = document.getElementById('nota-correccion');
    if (!nota) return;
    const c = extracto.find(e => e.sourceType === 'ajuste-saldo-real' && e.correccionUnica);
    if (!c) { nota.textContent = ''; return; }
    const desde = State.get('config').dashboardStart;
    const dif = c.delta;
    const pct = Math.abs(c.saldoPrevisto) > 0.005 ? ` (${dif >= 0 ? '+' : '−'}${Math.abs(dif / c.saldoPrevisto * 100).toFixed(1)} %)` : '';
    const fmt = f => new Date(f + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    nota.innerHTML = Math.abs(dif) < 0.005
      ? `Corregido con tu saldo real del ${fmt(c.fecha)}: la previsión desde el ${fmt(desde)} acertó (${FinanceMath.eur(c.saldoReal)}).`
      : `Corregido con tu saldo real del ${fmt(c.fecha)}. <strong style="color:${dif >= 0 ? 'var(--accent)' : 'var(--red)'}">Diferencia total: ${dif >= 0 ? '+' : '−'}${FinanceMath.eur(Math.abs(dif))}${pct}</strong> — la previsión desde el ${fmt(desde)} esperaba ${FinanceMath.eur(c.saldoPrevisto)} y había ${FinanceMath.eur(c.saldoReal)}. Desde ahí, parte del saldo real.`;
  }

  /** La bandera 🏁 como imagen para Chart.js (pointStyle); se dibuja una vez. */
  let _bandera = null;
  function _iconoBandera() {
    if (_bandera) return _bandera;
    const ppp = window.devicePixelRatio || 1;
    const lado = 20;
    const c = document.createElement('canvas');
    c.width = lado * ppp; c.height = lado * ppp;
    c.style.width = c.style.height = lado + 'px';
    const g = c.getContext('2d');
    g.scale(ppp, ppp);
    g.font = '16px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('🏁', lado / 2, lado / 2 + 1);
    // Chart.js dibuja la imagen a su tamaño natural: se le da en píxeles CSS.
    const img = new Image(lado, lado);
    // Una data URL no está lista al instante: al cargar, se repinta la gráfica.
    img.onload = () => { try { charts.saldo?.update('none'); } catch {} };
    img.src = c.toDataURL();
    _bandera = img;
    return img;
  }

  /**
   * «Hoy»: una línea vertical continua sobre la gráfica, con su rótulo arriba.
   * Va como plugin y no como serie: no sale en la leyenda ni en los tooltips,
   * y no la confunde nadie con un dato.
   */
  const _lineaHoy = {
    id: 'lineaHoy',
    afterDatasetsDraw(chart) {
      const x = chart.scales?.x;
      const area = chart.chartArea;
      if (!x || !area) return;
      const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
      const px = x.getPixelForValue(hoy.getTime());
      if (!(px >= area.left && px <= area.right)) return;
      const g = chart.ctx;
      const color = colorTema('text2') || '#a9b6cc';
      g.save();
      g.strokeStyle = color;
      g.lineWidth = 1.5;
      g.setLineDash([]);
      g.beginPath(); g.moveTo(px, area.top + 16); g.lineTo(px, area.bottom); g.stroke();
      // Rótulo en una pastilla, para que se lea encima de las líneas.
      g.font = '600 11px Outfit, system-ui, sans-serif';
      const texto = 'Hoy', ancho = g.measureText(texto).width + 12;
      const izq = Math.min(Math.max(px - ancho / 2, area.left), area.right - ancho);
      g.fillStyle = color;
      g.beginPath();
      if (g.roundRect) g.roundRect(izq, area.top, ancho, 16, 8); else g.rect(izq, area.top, ancho, 16);
      g.fill();
      g.fillStyle = colorTema('ink-900') || '#070b12';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(texto, izq + ancho / 2, area.top + 8.5);
      g.restore();
    },
  };

  function destroyCharts() { Object.values(charts).forEach(c=>{try{c.destroy();}catch{}}); charts={}; }

  // Toggles puramente visuales (ventanaVelas, chartMode, tagGroupsMode) no
  // cambian ni un euro del extracto: repintar TODO el dashboard —las otras
  // 3 pestañas incluidas— solo para eso reanima gráficas que no tienen nada
  // que ver. `_ultimasGraficas` guarda los cierres de la última pasada de
  // render() (siguen viendo `extracto`/`config` frescos porque son `const`
  // de esa llamada) para poder repintar solo la(s) gráfica(s) que de verdad
  // cambian, sin tocar el resto del DOM ni de los charts.
  let _ultimasGraficas = null;
  let _ultimoExpensesFiltrados = [];
  // Desglose (concepto a concepto) de la tarjeta «Distribución media
  // mensual»: se rellena en cada render() y lo lee el modal que abre
  // «🔍 Ver datos», para no repetir el mismo filtrado dos veces.
  let _ultimoDesgloseDistribucion = null;
  const _CHARTS_POR_NOMBRE = {
    saldo: ['saldo'],
    tags: ['chart-gastos-tags', 'chart-media-mensual'],
    breakdown: ['chart-breakdown-mensual'],
    gastos: ['chart-expense-donut'],
    otros: ['chart-otros-donut'],
    saldos: ['chart-saldos-donut'],
    personas: ['chart-personas-donut'],
  };
  // Lienzo de cada gráfica, para saber en qué pestaña está.
  const _CANVAS_POR_NOMBRE = {
    saldo: ['chart-saldo'], tags: ['chart-gastos-tags', 'chart-media-mensual'], breakdown: ['chart-breakdown-mensual'],
    gastos: ['chart-expense-donut'], otros: ['chart-otros-donut'], saldos: ['chart-saldos-donut'],
    personas: ['chart-personas-donut'],
  };
  // Gráficas que tocaba pintar pero están en una pestaña oculta. Se pintan al
  // abrirla (setDashTab): crearlas a ciegas costaba su cálculo y su animación
  // a cada repintado del cuadro de mando, y al abrir la pestaña había que
  // redimensionarlas y se volvían a animar enteras.
  let _graficasPendientes = new Set();
  function _graficaOculta(nombre) {
    const lienzo = (_CANVAS_POR_NOMBRE[nombre] || []).map(id => document.getElementById(id)).find(Boolean);
    const panel = lienzo?.closest('[data-dash-tab-panel]');
    return !!panel && panel.style.display === 'none';
  }
  function _pintarGrafica(nombre, pintar) {
    if (_graficaOculta(nombre)) { _graficasPendientes.add(nombre); return; }
    _graficasPendientes.delete(nombre);
    try { pintar(); }
    catch (e) { console.error(`[Dashboard] La gráfica "${nombre}" no se ha podido pintar:`, e); }
  }

  // true si repintó (el dashboard ya se había pintado al menos una vez);
  // false si no había nada que repintar y toca un render() completo.
  function _repintarGraficas(nombres) {
    if (!_ultimasGraficas) return false;
    for (const nombre of nombres) {
      const entry = _ultimasGraficas.find(([n]) => n === nombre);
      if (!entry) continue;
      for (const key of _CHARTS_POR_NOMBRE[nombre] || []) {
        try { charts[key]?.destroy(); } catch {}
        delete charts[key];
      }
      _pintarGrafica(nombre, entry[1]);
    }
    return true;
  }
  function _marcarActivo(toggle, valor) {
    document.querySelectorAll(`[data-toggle="${toggle}"]`).forEach(btn => {
      btn.classList.toggle('active', btn.dataset.valor === valor);
    });
  }

  // Rótulo de la banda de confianza bajo el saldo. Se pinta también cuando NO
  // hay datos suficientes: así el usuario sabe que la línea es una raya sin
  // margen y qué le falta para tenerlo, en vez de no enterarse. Solo tiene
  // sentido en modo "∑ Total" (las demás vistas ya muestran varias líneas).
  // ── Margen de error, medido contra el saldo real ─────────────────────────────
  // Antes salía de la contabilidad de Cuentas (lo estimado frente a los
  // movimientos asignados a cada gasto), que exige tener los movimientos bien
  // clasificados. Ahora sale de los saldos reales: cada mes, lo que preveía la
  // previsión desde el saldo real anterior frente al saldo que hubo (ver
  // src/engine/precision-saldo.ts). Se mide sobre los 13 meses anteriores a hoy,
  // sea cual sea el periodo que se esté mirando y esté o no activo «Corregir con
  // saldo real»: la medida usa siempre las correcciones.
  let _precisionSaldo = null;
  function _medirPrecisionSaldo(config, loans, expenses, accounts, nominas, inflPeriodos) {
    const api = window.FinanceApp?.engine?.precisionSaldo;
    if (!api) return null;
    try {
      const hoy = _fechaLocal(new Date());
      const d = new Date();
      const desde = _fechaLocal(new Date(d.getFullYear(), d.getMonth() - 13, 1));
      const { reservaImprevistos, ...sinReserva } = config;
      const ext = FinanceMath.generarExtracto(loans, expenses, accounts,
        // Por ciclos de cobro: la precisión es el error de CADA ciclo.
        { ...sinReserva, dashboardStart: desde, dashboardEnd: hoy, corregirConSaldoReal: true, modoCorreccion: 'ciclo' },
        filtroAccounts.length > 0 ? filtroAccounts : null, nominas, inflPeriodos);
      return api.medirPrecisionConSaldo(ext, hoy);
    } catch (e) {
      console.error('[Dashboard] No se ha podido medir la precisión con el saldo real:', e);
      return null;
    }
  }

  function _bandaConfianzaHtml(chartMode) {
    const api = window.FinanceApp?.engine?.precisionSaldo;
    if (!api || !_precisionSaldo || chartMode !== 'summed') return '';
    const v = _precisionSaldo.variabilidad;
    return `<div class="text-sm mt-8" data-precision-saldo style="color:var(--text3);line-height:1.6">
        ${v.fiable && v.sigmaMensual > 0 ? '◫ ' : '· '}${_escHtml(api.describirPrecisionSaldo(_precisionSaldo))}
      </div>`;
  }
  function _escHtml(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /** Un par estimado/real con su diferencia, con el mismo diseño que ya usaba «Saldo real vs proyectado hoy». */
  function _tarjetaEstimadoVsReal(etiqueta, estimado, real, sub) {
    const diff = real - estimado;
    const diffPct = estimado !== 0 ? diff / Math.abs(estimado) * 100 : 0;
    const diffColor = diffPct > 20 ? 'var(--accent)' : diffPct < -20 ? 'var(--red)' : 'var(--text)';
    const diffSign = diff >= 0 ? '+' : '';
    return `<div class="stat-card">
      <div class="stat-label">${etiqueta}</div>
      <div style="display:flex;flex-direction:column;gap:4px;margin-top:2px">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
          <span style="font-size:10px;color:var(--text3)">Estimado</span>
          <span class="stat-value" style="font-size:16px">${FinanceMath.eur(estimado)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
          <span style="font-size:10px;color:var(--text3)">Real</span>
          <span style="font-family:var(--font-mono);font-size:14px;color:var(--text2)">${FinanceMath.eur(real)}</span>
        </div>
        <div style="border-top:1px solid var(--border);padding-top:5px;margin-top:2px;display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:10px;color:var(--text3)">Diferencia</span>
          <span style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:${diffColor}">${diffSign}${FinanceMath.eur(diff)} <span style="font-size:10px">(${diffSign}${diffPct.toFixed(1)}%)</span></span>
        </div>
      </div>
      <div class="stat-sub" style="margin-top:4px">${sub}</div>
    </div>`;
  }

  /** Un valor único con su delta contra una referencia — mismo diseño que «Saldo estimado fin». */
  function _tarjetaConDelta(etiqueta, valor, referencia, referenciaLabel, sub) {
    const delta = valor - referencia;
    const deltaColor = delta >= 0 ? 'var(--accent)' : 'var(--red)';
    const deltaSign = delta >= 0 ? '+' : '';
    return `<div class="stat-card">
      <div class="stat-label">${etiqueta}</div>
      <div class="stat-value ${valor>=0?'':'neg'}">${FinanceMath.eur(valor)}</div>
      <div style="font-family:var(--font-mono);font-size:12px;margin-top:4px;color:${deltaColor}">${deltaSign}${FinanceMath.eur(delta)} ${referenciaLabel}</div>
      <div class="stat-sub">${sub}</div>
    </div>`;
  }

  /**
   * La tarjeta de configuración nace PLEGADA: son ajustes que se tocan de vez
   * en cuando y ocupaban la primera pantalla entera, por delante de las cifras
   * que se vienen a mirar (docs/14, UX-12). Solo `false` explícito la abre.
   */
  /** Último contexto pintado, para la ventana «Meses anteriores». */
  let _ctxHistorico = null;

  function _cfgPlegada(cfg) { return cfg.configCollapsed !== false; }

  /** Meses de calendario del periodo; con el paquete nuevo ausente, la aproximación de siempre. */
  function _mesesDelPeriodo(desde, hasta) {
    const f = window.FinanceApp?.engine?.mes?.mesesDeCalendario;
    if (f) return Math.max(1, f(desde, hasta));
    return Math.max(1, (new Date(hasta+'T00:00:00') - new Date(desde+'T00:00:00')) / (30.44*86400000));
  }

  /**
   * Gastos que se repiten (mismo concepto, dos o más veces) en el mes o el
   * periodo: agrupados en una línea con el conteo y la suma, en vez de listarlos
   * sueltos — mismo patrón visual que ya usaba «Gastos extraordinarios».
   */
  function _tarjetaGastosConRepetidos(total, repetidos, sub) {
    if (!repetidos.length) {
      return `<div class="stat-card">
        <div class="stat-label">Gastos estimados</div>
        <div class="stat-value neg">${FinanceMath.eur(total)}</div>
        <div class="stat-sub">${sub}</div>
      </div>`;
    }
    const items = repetidos.slice(0, 4);
    const resto = repetidos.length - items.length;
    return `<div class="stat-card">
      <div class="stat-label">Gastos estimados</div>
      <div class="stat-value neg" style="font-size:18px">${FinanceMath.eur(total)}</div>
      <div style="display:flex;flex-direction:column;gap:3px;margin-top:6px">
        ${items.map(r => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px">
            <span style="color:var(--text3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px" title="${r.concepto}">${r.concepto} ×${r.count}</span>
            <span style="font-family:var(--font-mono);color:var(--red);flex-shrink:0">${FinanceMath.eur(r.total)}</span>
          </div>`).join('')}
        ${resto > 0 ? `<div style="font-size:10px;color:var(--text3);margin-top:1px">+${resto} concepto${resto!==1?'s':''} repetido${resto!==1?'s':''} más…</div>` : ''}
      </div>
      <div class="stat-sub" style="margin-top:4px">${sub}</div>
    </div>`;
  }

  /**
   * Reparto Disfrute (deseo) / Básico / Ahorro, en barra apilada. A propósito
   * DISTINTO del resto del dashboard: aquí lo sin catalogar cuenta como
   * disfrute, no como básico — para no ser optimista con el ahorro real
   * cuando falta clasificar un gasto.
   */
  function _bloqueDisfruteBasicoAhorro(basico, deseo, ingresos) {
    const ahorro = ingresos - basico - deseo;
    const total = Math.max(basico + deseo + Math.max(0, ahorro), 0.01);
    const seg = (v, color) => `<div style="width:${Math.max(0,v)/total*100}%;background:${color};height:100%"></div>`;
    const pct = v => total > 0 ? (Math.max(0,v)/total*100).toFixed(0)+'%' : '—';
    const item = (color, label, valor) =>
      `<div style="display:flex;align-items:center;gap:6px;font-size:11px">
        <span style="width:8px;height:8px;border-radius:2px;background:${color};display:inline-block;flex-shrink:0"></span>
        <span style="color:var(--text2)">${label}</span>
        <span style="font-family:var(--font-mono);margin-left:auto">${FinanceMath.eur(valor)} <span style="color:var(--text3)">${pct(valor)}</span></span>
      </div>`;
    return `<div class="stat-card">
      <div class="stat-label">Disfrute vs básico vs ahorro</div>
      <div style="display:flex;height:10px;border-radius:5px;overflow:hidden;margin:8px 0;background:var(--bg3)">
        ${seg(basico,'#4d9fff')}${seg(deseo,'#ffb020')}${ahorro>0?seg(ahorro,'#2ee6a8'):''}
      </div>
      <div style="display:flex;flex-direction:column;gap:4px">
        ${item('#4d9fff','Básico',basico)}
        ${item('#ffb020','Disfrute (deseo)',deseo)}
        ${item('#2ee6a8','Ahorro',ahorro)}
      </div>
      <div class="stat-sub" style="margin-top:6px">Sin catalogar cuenta como disfrute</div>
    </div>`;
  }

  /** Selector «Este mes» / «Periodo seleccionado» — un solo modo activo, no dos vistas apiladas. */
  function _selectorMesPeriodo(subtituloMes, subtituloPeriodo) {
    return `<div class="flex gap-8 items-center mb-10 flex-wrap" style="margin-top:4px">
      <div class="period-selector">
        <button class="period-btn ${dashScope==='mes'?'active':''}" onclick="DashboardModule.setDashScope('mes')">Este mes</button>
        <button class="period-btn ${dashScope==='periodo'?'active':''}" onclick="DashboardModule.setDashScope('periodo')">Periodo seleccionado</button>
      </div>
      <span style="font-size:11px;color:var(--text3)">${dashScope==='mes'?subtituloMes:subtituloPeriodo}</span>
    </div>`;
  }

  /** Contenido del modal de «🔍 Ver datos» de la tarjeta Distribución media mensual. */
  function _htmlDesgloseDistribucion(d) {
    const seccion = (titulo, color, items, total) => {
      if (!items.length) return '';
      const filas = items.map(i => `<div style="display:flex;justify-content:space-between;gap:10px;font-size:12.5px;padding:3px 0">
        <span style="color:var(--text2)">${i.concepto}</span>
        <span style="font-family:var(--font-mono);white-space:nowrap">${FinanceMath.eur(i.media)}/mes</span>
      </div>`).join('');
      return `<div style="margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
          <span style="width:8px;height:8px;border-radius:2px;background:${color};display:inline-block;flex-shrink:0"></span>
          <span style="font-weight:600;font-size:13px">${titulo}</span>
          <span style="margin-left:auto;font-family:var(--font-mono);font-weight:700;white-space:nowrap">${FinanceMath.eur(total)}/mes</span>
        </div>
        <div style="padding-left:14px;border-left:1px solid var(--border)">${filas}</div>
      </div>`;
    };
    const sum = items => items.reduce((s, i) => s + i.media, 0);
    const totalNecesidades = sum(d.necesidades);
    const totalDeseos = sum(d.deseos);
    const totalDeuda = sum(d.deuda);
    const totalIngresos = sum(d.ingresos);
    const totalTags = d.tags.reduce((s, g) => s + sum(g.items), 0);
    const ahorro = totalIngresos - totalNecesidades - totalDeseos - totalTags - totalDeuda;
    return `<div style="max-height:70vh;overflow-y:auto">
      <p style="font-size:12px;color:var(--text3);margin:0 0 14px">Media mensual del periodo seleccionado, concepto a concepto — la suma de cada apartado es exactamente lo que pinta su porción del donut.</p>
      ${seccion('Necesidades', '#4d9fff', d.necesidades, totalNecesidades)}
      ${d.tags.map((g, i) => seccion(g.tag, _TAG_PROMO_PALETTE[i % _TAG_PROMO_PALETTE.length], g.items, sum(g.items))).join('')}
      ${seccion('Deseos', '#ffb020', d.deseos, totalDeseos)}
      ${seccion('Deuda', '#a855f7', d.deuda, totalDeuda)}
      <div style="margin-bottom:14px;padding-top:10px;border-top:1px solid var(--border)">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
          <span style="width:8px;height:8px;border-radius:2px;background:#2ee6a8;display:inline-block;flex-shrink:0"></span>
          <span style="font-weight:600;font-size:13px">Ahorro est.</span>
          <span style="margin-left:auto;font-family:var(--font-mono);font-weight:700;white-space:nowrap">${FinanceMath.eur(Math.max(0, ahorro))}/mes</span>
        </div>
        <div style="padding-left:14px;border-left:1px solid var(--border);font-size:11.5px;color:var(--text3)">
          Ingresos (${FinanceMath.eur(totalIngresos)}) − Necesidades − Deseos${d.tags.length ? ' − etiquetas' : ''} − Deuda
        </div>
      </div>
      ${seccion('De dónde salen los ingresos', colorTema('text3'), d.ingresos, totalIngresos)}
    </div>`;
  }

  function verDetalleDistribucionMedia() {
    if (!_ultimoDesgloseDistribucion) return;
    UI.openModal(_htmlDesgloseDistribucion(_ultimoDesgloseDistribucion), 'Distribución media mensual — de dónde salen los números');
  }

  /** El contenido de «Este mes» o «Periodo seleccionado» (según el modo elegido en el selector): mismo esqueleto, datos distintos. */
  function _seccionResumenPeriodo(d) {
    return `
      <div class="grid-4 mb-14">
        ${_tarjetaEstimadoVsReal('Apertura (open)', d.openEstimado, d.openReal, d.aperturaFecha)}
        ${_tarjetaEstimadoVsReal('Saldo actual vs proyectado hoy', d.saldoProyectadoHoy, d.saldoActual, d.hoyFecha)}
        ${_tarjetaConDelta('Cierre estimado (close)', d.closeEstimado, d.saldoActual, 'vs actual', d.cierreFecha)}
        ${(()=>{ const color = d.ahorro>=0?'pos':'neg'; return `<div class="stat-card">
          <div class="stat-label">Ahorro esperado</div>
          <div class="stat-value ${color}">${d.ahorro>=0?'+':''}${FinanceMath.eur(d.ahorro)}</div>
          <div class="stat-sub">Ingresos − gastos</div>
        </div>`; })()}
      </div>
      <div class="grid-2 mb-14">
        ${_tarjetaGastosConRepetidos(d.gastos, d.repetidos, d.gastosSub)}
        ${_bloqueDisfruteBasicoAhorro(d.basico, d.deseo, d.ingresos)}
      </div>`;
  }

  /**
   * Una de las dos secciones de Préstamos («Este mes» / «Periodo
   * seleccionado»): cuotas vivas (qué + sumatorio) y qué préstamos empiezan
   * o acaban, con el flujo de caja que añaden o liberan.
   */
  function _seccionPrestamosPeriodo(d) {
    const totalPerdido  = d.empiezan.reduce((s, x) => s + x.cuota, 0);
    const totalLiberado = d.terminan.reduce((s, x) => s + x.cuota, 0);
    return `
      <div class="grid-2 mb-14" style="gap:10px">
        <div class="stat-card">
          <div class="stat-label">Cuotas vivas</div>
          <div class="stat-value neg" style="font-size:18px">${FinanceMath.eur(d.cuotasVivas.total)}</div>
          <div style="display:flex;flex-direction:column;gap:3px;margin-top:6px">
            ${d.cuotasVivas.filas.length === 0 ? `<div style="font-size:11px;color:var(--text3)">Sin préstamos activos.</div>` : ''}
            ${d.cuotasVivas.filas.slice(0, 5).map(f => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px">
                <span style="color:var(--text3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px" title="${f.loan.nombre}">${f.loan.nombre}</span>
                <span style="font-family:var(--font-mono);color:var(--red);flex-shrink:0">${FinanceMath.eur(f.cuota)}</span>
              </div>`).join('')}
            ${d.cuotasVivas.filas.length > 5 ? `<div style="font-size:10px;color:var(--text3);margin-top:1px">+${d.cuotasVivas.filas.length - 5} más…</div>` : ''}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${d.empiezan.length ? `<div style="background:rgba(255,107,107,0.08);border:1px solid rgba(255,107,107,0.25);border-radius:var(--radius);padding:10px 12px">
            <div style="font-size:11px;color:var(--text2);margin-bottom:4px">📌 Empieza${d.empiezan.length>1?'n':''}: ${d.empiezan.map(x=>x.loan.nombre).join(', ')}</div>
            <div style="font-size:12px;color:var(--red)">Añade <strong>${FinanceMath.eur(totalPerdido)}</strong> de cuotas nuevas.</div>
          </div>` : ''}
          ${d.terminan.length ? `<div style="background:rgba(var(--accent-rgb),0.08);border:1px solid rgba(var(--accent-rgb),0.25);border-radius:var(--radius);padding:10px 12px">
            <div style="font-size:11px;color:var(--text2);margin-bottom:4px">🏁 Acaba${d.terminan.length>1?'n':''}: ${d.terminan.map(x=>x.loan.nombre).join(', ')}</div>
            <div style="font-size:12px;color:var(--accent)">Libera <strong>${FinanceMath.eur(totalLiberado)}</strong> de cuotas.</div>
          </div>` : ''}
          ${!d.empiezan.length && !d.terminan.length ? `<div class="stat-card"><div class="stat-label">Empieza / acaba</div><div style="font-size:12px;color:var(--text3);margin-top:6px">Sin cambios en el periodo.</div></div>` : ''}
        </div>
      </div>`;
  }

  /**
   * Modo de interacción "porFecha".
   *
   * El modo 'index' de Chart.js empareja las series por POSICIÓN EN EL ARRAY, no
   * por su valor en el eje. Con series de distinta densidad —el histórico real
   * tiene un puñado de puntos y el extracto proyectado cientos— el tooltip
   * cruzaba el punto n-ésimo de una con el n-ésimo de la otra, que caen en
   * fechas completamente distintas: al señalar julio, el histórico mostraba un
   * saldo de abril. Comparar real contra estimado así no significa nada.
   *
   * Este modo busca, en cada serie, el punto más cercano EN FECHA al cursor, y
   * lo descarta si se aleja más de `TOLERANCIA_PX`. Así una serie que no llega a
   * esa fecha simplemente no aparece en el tooltip, en vez de aportar un dato
   * de otro día.
   */
  const TOLERANCIA_PX = 24;
  /**
   * Animaciones de las gráficas: cortas (0,45 s en vez del segundo que trae
   * Chart.js; cada fotograma de animación repinta la gráfica entera, y en un
   * móvil eso se nota), y ninguna para quien pide menos movimiento.
   */
  function _respetarMenosMovimiento() {
    if (!window.Chart) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) Chart.defaults.animation = false;
    else if (Chart.defaults.animation) Chart.defaults.animation.duration = 450;
  }

  function _registrarModoPorFecha() {
    const I = window.Chart?.Interaction?.modes;
    if (!I || I.porFecha) return;
    I.porFecha = (chart, e, options, useFinalPosition) => {
      const pos = window.Chart.helpers.getRelativePosition(e, chart);
      const items = [];
      for (let di = 0; di < chart.data.datasets.length; di++) {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden || !meta.visible) continue;
        let mejor = null, mejorDist = Infinity;
        for (let i = 0; i < meta.data.length; i++) {
          const el = meta.data[i];
          if (!el || el.skip) continue;
          const { x } = el.getProps(['x'], useFinalPosition);
          const dist = Math.abs(x - pos.x);
          if (dist < mejorDist) { mejorDist = dist; mejor = { element: el, datasetIndex: di, index: i }; }
        }
        if (mejor && mejorDist <= TOLERANCIA_PX) items.push(mejor);
      }
      return items;
    };
  }

  // Las seis gráficas se pintan en un temporizador diferido (hay que esperar a
  // que el navegador dé tamaño a los <canvas> recién insertados). Guardamos el
  // handle: si llega otro render antes de que dispare, el anterior se cancela.
  // Si no, dos renders seguidos encolan dos temporizadores y el destroyCharts()
  // del segundo se cuela entre los `new Chart()` del primero, dejando instancias
  // huérfanas que ya nadie destruye y gráficas que no cuadran con el DOM.
  let _chartTimer = null;
  /** Momento del último repintado completo, para poder mostrarlo. */
  let _ultimaActualizacion = null;


  /**
   * Refresco manual del cuadro de mando.
   *
   * Hace falta porque el dashboard solo se repinta al navegar hasta él: los
   * datos se editan en otras vistas (préstamos, gastos, cuentas…) y esas vistas
   * recargan el State pero no re-renderizan esta. Además el navegador puede
   * dejar la pestaña horas abierta, y entonces "hoy" ya no es hoy.
   *
   * Relee el State del almacenamiento antes de pintar: si el cambio lo escribió
   * el paquete nuevo, la copia en memoria del legacy puede estar atrasada.
   */
  function actualizar() {
    const btn = document.querySelector('[data-dash-actualizar]');
    if (btn) { btn.disabled = true; btn.classList.add('is-loading'); }
    try {
      State.load();
    } catch (e) {
      console.error('[Dashboard] No se ha podido releer el estado:', e);
    }
    try {
      render();
      UI?.toast?.('Cuadro de mando actualizado');
    } catch (e) {
      console.error('[Dashboard] Fallo al actualizar:', e);
      UI?.toast?.('No se ha podido actualizar el cuadro de mando', 'err');
      if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); }
    }
  }

  /** Escribe la hora del último repintado bajo el botón de actualizar. */
  function _pintarSelloActualizacion() {
    const sello = document.querySelector('[data-dash-sello]');
    if (!sello || !_ultimaActualizacion) return;
    sello.textContent = 'Actualizado ' + _ultimaActualizacion.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  }

  function toggleVelasComparar() {
    velasComparar = !velasComparar;
    if (_repintarGraficas(['saldo'])) {
      document.querySelectorAll('[data-velas-comparar]').forEach(b => {
        b.classList.toggle('active', velasComparar);
        b.setAttribute('aria-pressed', String(velasComparar));
      });
      return;
    }
    render();
  }
  function setVentanaVelas(v) {
    ventanaVelas = v;
    if (_repintarGraficas(['saldo'])) { _marcarActivo('ventanaVelas', v); return; }
    render();
  }
  function setDashScope(v) { dashScope = v; render(); }

  /**
   * Cambia de pestaña sin repintar todo el cuadro de mando: las gráficas ya
   * están creadas (todas, en cada render, estén o no a la vista) pero las de
   * una pestaña oculta se crearon contra un `<canvas>` de tamaño 0 —
   * `display:none` en un antepasado hace que Chart.js no tenga donde medir—.
   * `resize()` las obliga a recalcular su tamaño contra el contenedor ya
   * visible, así que basta con pedírselo a todas al cambiar de pestaña en vez
   * de rehacer el render entero.
   */
  function setDashTab(tab) {
    dashTab = tab;
    document.querySelectorAll('[data-dash-tab-panel]').forEach(p => {
      p.style.display = p.getAttribute('data-dash-tab-panel') === tab ? '' : 'none';
    });
    document.querySelectorAll('[data-dash-tab-btn]').forEach(b => {
      const activo = b.getAttribute('data-dash-tab-btn') === tab;
      b.style.background = activo ? 'var(--accent)' : '';
      b.style.color = activo ? 'var(--on-accent)' : '';
      b.style.borderColor = activo ? 'var(--accent)' : '';
    });
    // Las que estaban esperando a esta pestaña, ahora que se ve.
    for (const nombre of [..._graficasPendientes]) {
      const entry = _ultimasGraficas?.find(([n]) => n === nombre);
      if (entry) _pintarGrafica(nombre, entry[1]);
    }
    requestAnimationFrame(() => Object.values(charts).forEach(c => { try { c.resize(); } catch {} }));
  }

  /**
   * Borra todo lo marcado como simulación. Toca datos del usuario, así que
   * confirma primero y dice exactamente qué va a borrar.
   *
   * Las amortizaciones del optimizador entran aquí: hasta ahora solo se podían
   * quitar volviendo a abrir el optimizador y recalculando, cosa que nadie
   * adivina.
   */
  function limpiarSimulaciones() {
    const loans = State.get('loans') || [];
    const expenses = State.get('expenses') || [];
    const accounts = State.get('accounts') || [];

    const nLoans  = loans.filter(l => l.simulacion).length;
    const nAmorts = loans.reduce((s,l) => s + (l.amortizaciones||[]).filter(a => a.simulacion).length, 0);
    const nExp    = expenses.filter(e => e.simulacion).length;
    const nAcc    = accounts.filter(a => a.simulacion).length;
    const total   = nLoans + nAmorts + nExp + nAcc;
    if (total === 0) { UI.toast('No hay nada simulado que quitar'); return; }

    const detalle = [
      nLoans  ? `${nLoans} préstamo${nLoans!==1?'s':''}` : '',
      nAmorts ? `${nAmorts} amortización${nAmorts!==1?'es':''}` : '',
      nExp    ? `${nExp} gasto${nExp!==1?'s':''}` : '',
      nAcc    ? `${nAcc} cuenta${nAcc!==1?'s':''}` : '',
    ].filter(Boolean).join(', ');

    if (!window.confirm(`Se va a borrar todo lo marcado como simulación:\n\n${detalle}\n\nEsto no se puede deshacer. ¿Continuar?`)) return;

    State.set('loans', loans
      .filter(l => !l.simulacion)
      .map(l => ({ ...l, amortizaciones: (l.amortizaciones||[]).filter(a => !a.simulacion) })));
    State.set('expenses', expenses.filter(e => !e.simulacion));
    State.set('accounts', accounts.filter(a => !a.simulacion));

    UI.toast(`Simulaciones eliminadas: ${detalle}`);
    render();
  }

  function toggleAnalisis() {
    const cfg = State.get('config');
    State.set('config', {...cfg, analisisCollapsed: !cfg.analisisCollapsed});
    render();
  }

  // ── Recálculo perezoso ──────────────────────────────────────────────────────
  // El cuadro de mando es caro: proyecta el extracto entero y monta ocho
  // gráficas. Antes había dos opciones malas —recalcular en cada navegación, o
  // no recalcular y obligar a darle a «Actualizar» a mano— y estaba en la
  // segunda: cambiabas un gasto, volvías al cuadro de mando y seguía el de
  // antes.
  //
  // Ahora los datos llevan un contador de revisión (`FinanceApp.cambios`, que se
  // alimenta de TODA escritura en el store) y el cuadro de mando se queda con
  // una marca de agua. Al abrirlo se compara: si nada ha cambiado desde el
  // último pintado, no se toca nada; si algo ha cambiado, se recalcula. El
  // trabajo se hace cuando se va a ver, no cuando se produce el cambio.
  let _marca = null;
  let _yaPintado = false;
  function _marcaCambios() {
    if (_marca) return _marca;
    const reg = window.FinanceApp?.cambios;
    if (!reg?.crearMarca) return null;   // sin el paquete nuevo: siempre repinta
    _marca = reg.crearMarca('dashboard');
    return _marca;
  }

  /**
   * Punto de entrada del router. Decide si hace falta recalcular.
   *
   * `render()` sigue siendo incondicional a propósito: lo llaman los controles
   * del propio cuadro de mando (filtros, pestañas, plegados) y ahí el usuario
   * espera ver el efecto en el momento.
   */
  function abrir() {
    const marca = _marcaCambios();
    if (!_yaPintado || !marca || marca.pendiente()) {
      // Los datos pueden haber cambiado desde otra vista, y `State` es una copia
      // en memoria: releerla es justo lo que hacía a mano el botón «Actualizar».
      if (marca?.pendiente()) {
        try { State.load(); } catch (e) { console.error('[Dashboard] No se ha podido releer el estado:', e); }
      }
      render();
    }
  }

  /**
   * Reserva de imprevistos para la proyección (null si el toggle está apagado
   * o no hay estimación). Sale del motor de meses: la media de lo marcado como
   * imprevisto en los 12 meses anteriores, y lo que falta este mes.
   */
  function _reservaImprevistos(config, loans, expenses, accounts, nominas, inflPeriodos) {
    if (config.contarImprevistos === false) return null;
    const mesApi = window.FinanceApp?.engine?.mes;
    if (!mesApi?.reservaParaProyeccion) return null;
    const hoy = _fechaLocal(new Date());
    const mes = hoy.slice(0, 7);
    const filtro = filtroAccounts.length > 0 ? filtroAccounts : null;
    const generarExtracto = (desde, hasta) => FinanceMath.generarExtracto(
      loans, expenses, accounts, { ...config, dashboardStart: desde, dashboardEnd: hasta }, filtro, nominas, inflPeriodos);
    const movimientos = (window.FinanceApp?.store?.get('transacciones') || [])
      .filter(t => filtroAccounts.length === 0 || filtroAccounts.includes(t.cuentaId));
    try {
      return mesApi.reservaParaProyeccion(
        { generarExtracto, gastos: expenses, prestamos: loans, movimientos, hoy },
        generarExtracto(`${mes}-01`, mesApi.finDeMes(mes)));
    } catch (e) {
      console.error('[Dashboard] No se ha podido estimar la reserva de imprevistos:', e);
      return null;
    }
  }

  function toggleCorregirSaldo(valor) {
    const cfg = State.get('config');
    const nuevo = typeof valor === 'boolean' ? valor : !cfg.corregirConSaldoReal;
    State.set('config', { ...cfg, corregirConSaldoReal: nuevo });
    render();
  }

  function toggleContarImprevistos(valor) {
    const cfg = State.get('config');
    const nuevo = typeof valor === 'boolean' ? valor : cfg.contarImprevistos === false;
    State.set('config', { ...cfg, contarImprevistos: nuevo });
    render();
    return _ctxHistorico;
  }

  function render() {
    if (_chartTimer !== null) { clearTimeout(_chartTimer); _chartTimer = null; }
    // Velas desactivadas en Funcionalidades: se vuelve a la vista total antes
    // de pintar, para que también quede marcado su botón.
    if (chartMode === 'velas' && !_velasActivas()) chartMode = 'summed';
    destroyCharts();
    const view=document.getElementById('view-dashboard');
    const loans=State.get('loans'), expenses=State.get('expenses'), accounts=State.get('accounts'), nominas=State.get('nominas')||[];
    const accountsForExtracto = accounts;
    const inflPeriodos  = State.get('inflacion') || [];
    // La config de ESTE pintado: la guardada más, si está activo «Contar con la
    // estimación de imprevistos», la reserva que la proyección aparta cada mes.
    // Todos los extractos de abajo salen de aquí, así que la línea de saldo,
    // las barras, la tarjeta y «Otros meses» cuentan lo mismo. No se guarda.
    const configGuardada = State.get('config');
    const reservaImprevistos = _reservaImprevistos(configGuardada, loans, expenses, accountsForExtracto, nominas, inflPeriodos);
    const config = reservaImprevistos ? { ...configGuardada, reservaImprevistos } : configGuardada;
    _precisionSaldo = _medirPrecisionSaldo(configGuardada, loans, expenses, accountsForExtracto, nominas, inflPeriodos);

    const usarInflacion = config.usarInflacion||false;
    const extracto=FinanceMath.generarExtracto(loans,expenses,accountsForExtracto,config, filtroAccounts.length>0?filtroAccounts:null, nominas, inflPeriodos);

    // ── Línea canónica ────────────────────────────────────────────────────────
    // Además del extracto de arriba —que incluye TODO, también lo marcado como
    // simulación— se proyecta una segunda versión sin nada simulado. La curva
    // pinta las dos: así una amortización que el optimizador dejó puesta hace
    // semanas se ve como lo que es, en vez de aparecer como un gasto grande
    // imposible de encontrar en la lista de gastos.
    //
    // Solo se calcula si de verdad hay algo simulado; si no, las dos líneas
    // serían idénticas y sobraría el doble de trabajo.
    // `core` es plano: src/core/index.ts reexporta todo sin sub-namespaces.
    const _scn = window.FinanceApp?.core;
    const _entradaSim = { loans, expenses, nominas, accounts: accountsForExtracto };
    const haySimulaciones = !!_scn?.haySimulaciones?.(_entradaSim);
    // Con «Corregir con saldo real», la estimación DESDE EL INICIO DEL PERIODO
    // sin corregir, para pintarla atenuada al lado: se ve cuánto error
    // acumulaba. Se ancla en el inicio (`fechaReferencia = dashboardStart`) y
    // se proyecta hacia delante: si va por debajo de la corregida, te ha ido
    // mejor de lo previsto. (La primera versión usaba la «Simulación desde» de
    // la configuración; siendo hoy, la línea se calculaba HACIA ATRÁS desde el
    // saldo de hoy y se leía al revés: por debajo significaba que te había ido
    // peor.)
    let extractoSinCorregir = null;
    if (config.corregirConSaldoReal) {
      try {
        // Desde el mismo sitio que la corregida: «Simulación desde» si es una
        // fecha pasada (fija: no cambia con el periodo mirado), si no el inicio.
        const _refSinCorregir = config.fechaReferencia && config.fechaReferencia < _fechaLocal(new Date()) ? config.fechaReferencia : config.dashboardStart;
        extractoSinCorregir = FinanceMath.generarExtracto(loans, expenses, accountsForExtracto, { ...config, corregirConSaldoReal: false, fechaReferencia: _refSinCorregir },
          filtroAccounts.length>0?filtroAccounts:null, nominas, inflPeriodos);
      } catch (e) { console.error('[Dashboard] No se ha podido proyectar la línea sin corregir:', e); }
    }
    let extractoCanonico = null;
    if (haySimulaciones && _scn?.sinSimulaciones) {
      try {
        const c = _scn.sinSimulaciones(_entradaSim);
        extractoCanonico = FinanceMath.generarExtracto(
          c.loans, c.expenses, c.accounts, config,
          filtroAccounts.length>0?filtroAccounts:null, c.nominas, inflPeriodos,
        );
      } catch (e) {
        console.error('[Dashboard] No se ha podido proyectar la línea canónica:', e);
      }
    }
    const cuentasActivas=accountsForExtracto.filter(a=>a.activo&&(filtroAccounts.length===0||filtroAccounts.includes(a._id)));
    const saldoBase=cuentasActivas.reduce((s,a)=>s+FinanceMath.saldoRealCuenta(a),0);
    const saldoFinal=extracto.length>0?extracto[extracto.length-1].saldoAcum:saldoBase;
    const saldoHoy=FinanceMath.saldoHoy(extracto, accountsForExtracto, filtroAccounts.length>0?filtroAccounts:null);
    const allTags=[...new Set(extracto.flatMap(e=>e.tags||[]))];
    const alertas = FinanceMath.detectarPuntosCriticos(extracto, 0).slice(0,5);
    const margenesActivosRender = (config.margenesSeguridad||[]).filter(m => m.activo !== false);
    if (activeTags.size===0) {
      const saved = config.activeTagsFilter;
      if (saved && saved.length > 0) saved.forEach(t=>activeTags.add(t));
      else allTags.forEach(t=>activeTags.add(t));
    }

    // ── Métricas financieras KPI ────────────────────────────────────────────────
    // Los KPIs del "mes actual" usan un extracto propio para ese mes, independiente
    // del rango del dashboard. Así funcionan aunque el mes actual esté fuera del rango.
    // La media del intervalo sí usa el extracto del dashboard.
    const hoyStr        = _fechaLocal(new Date());
    const mesActualLabel = hoyStr.slice(0,7);
    const mesIni = mesActualLabel + '-01';
    const mesFin = _fechaLocal(new Date(new Date().getFullYear(), new Date().getMonth()+1, 0));

    // Extracto específico del mes actual (misma lógica: filtroAccounts, saldoReal, sin transferencias)
    const cfgMesActual = { ...config, dashboardStart: mesIni, dashboardEnd: mesFin };
    const extractoMesActual = FinanceMath.generarExtracto(
      loans, expenses, accountsForExtracto, cfgMesActual,
      filtroAccounts.length > 0 ? filtroAccounts : null, nominas, inflPeriodos
    );
    // Mismo filtro que el gráfico breakdown: sin transferencias
    const evsMesActual = extractoMesActual.filter(e => !_esMovimientoInterno(e));

    const ingresosMesActual      = evsMesActual.filter(e=>e.tipo==='ingreso').reduce((s,e)=>s+Math.abs(e.cuantia),0);
    // Solo préstamos cuya fechaInicio <= hoy (ya arrancados)
    const _loanIdsIniciados = new Set(loans.filter(l=>(l.fechaInicio||'')<=hoyStr).map(l=>l._id));
    const cuotasMesActual        = evsMesActual.filter(e=>e.sourceType==='loan'&&e.tipo==='gasto'&&_loanIdsIniciados.has(e.sourceId)).reduce((s,e)=>s+Math.abs(e.cuantia),0);
    // clasificacion: 'necesidad'|undefined = necesidad (default); 'deseo' = deseo; null = excluido
    const _clas = ex => ex?.clasificacion;
    // El IRPF y la SS de una nómina en modo "detallado" son gasto real, pero
    // llegan como `sourceType:'nomina'` (no 'expense': no hay ficha de gasto
    // que consultar) — sin esto, todo lo que filtraba por sourceType==='expense'
    // los perdía del todo y el ahorro salía inflado por exactamente esa cantidad.
    const _esFiscalNomina = e => e.sourceType === 'nomina' && (e.tags||[]).includes('fiscal');
    const _esGastoClasificable = e => e.sourceType === 'expense' || _esFiscalNomina(e);
    const gastosBasicosMesActual = evsMesActual.filter(e=>e.tipo==='gasto'&&_esGastoClasificable(e)).filter(e=>{const c=_clas(expenses.find(ex=>ex._id===e.sourceId));return c!=='deseo'&&c!==null;}).reduce((s,e)=>s+Math.abs(e.cuantia),0);
    const gastosOtrosMesActual   = evsMesActual.filter(e=>e.tipo==='gasto'&&_esGastoClasificable(e)).filter(e=>{const c=_clas(expenses.find(ex=>ex._id===e.sourceId));return c==='deseo';}).reduce((s,e)=>s+Math.abs(e.cuantia),0);
    const gastosTosMesActual     = cuotasMesActual + gastosBasicosMesActual + gastosOtrosMesActual;

    const dS = new Date(config.dashboardStart+'T00:00:00');
    const dE = new Date(config.dashboardEnd+'T00:00:00');
    // Meses POR CALENDARIO, no milisegundos/30,44: con la división antigua las
    // medias mensuales «bailaban» al mover el periodo un par de días aunque no
    // entrara ni saliera ningún cargo (docs/14, MEJ-13).
    const numMeses = _mesesDelPeriodo(config.dashboardStart, config.dashboardEnd);

    // Media mensual en el intervalo del dashboard (extracto del dashboard, sin transferencias)
    const evSinTransf        = extracto.filter(e => !_esMovimientoInterno(e));
    const ingresosMediaMes   = evSinTransf.filter(e=>e.tipo==='ingreso').reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;
    const cuotasMediaMes          = evSinTransf.filter(e=>e.sourceType==='loan'&&e.tipo==='gasto').reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;
    const amortizacionesMediaMes  = evSinTransf.filter(e=>e.sourceType==='loan-amort').reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;
    const gastosMediaMes          = evSinTransf.filter(e=>e.tipo==='gasto'&&e.sourceType!=='loan'&&e.sourceType!=='loan-amort').reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;
    const gastosBasicosMediaMes = evSinTransf.filter(e=>e.tipo==='gasto'&&_esGastoClasificable(e)).filter(e=>{const c=_clas(expenses.find(ex=>ex._id===e.sourceId));return c!=='deseo'&&c!==null;}).reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;
    const gastosDeseoMediaMes   = evSinTransf.filter(e=>e.tipo==='gasto'&&_esGastoClasificable(e)).filter(e=>{const c=_clas(expenses.find(ex=>ex._id===e.sourceId));return c==='deseo';}).reduce((s,e)=>s+Math.abs(e.cuantia),0) / numMeses;

    // ── Consumo y gasto por persona ─────────────────────────────────────────────
    // Mismo extracto (evSinTransf) del que salen el resto de medias mensuales de
    // arriba, para que este desglose cuadre exactamente con las demás cifras del
    // dashboard. `personas` no vive en el State legado a propósito (ver la nota
    // en common/state.js: DEFAULT_STATE nunca la incluyó) — se lee del store
    // nuevo directamente, igual que ya se hace con `core`/`accounting`/`engine`.
    const personas = window.FinanceApp?.store?.get('personas') || [];
    const personasActivas = personas.filter(p => p.activo);
    // Además de la media mensual (de siempre), los totales SIN promediar de
    // este mes y del periodo completo — dos llamadas más a la misma función
    // pura, sobre los mismos extractos que ya usa el resto del dashboard para
    // "este mes"/"el periodo", así que cuadran con esas cifras.
    const agregadoPersonas = (personasActivas.length >= 2 && window.FinanceApp?.core?.agregarPorPersona)
      ? (() => {
          const fuentes = { expenses, loans, nominas };
          const porMedia = window.FinanceApp.core.agregarPorPersona(evSinTransf, fuentes, personas);
          const porMes = window.FinanceApp.core.agregarPorPersona(evsMesActual, fuentes, personas);
          const porPeriodo = window.FinanceApp.core.agregarPorPersona(evSinTransf, fuentes, personas);
          return porMedia
            .filter(a => personasActivas.some(p => p._id === a.personaId))
            .map(a => {
              const mes = porMes.find(x => x.personaId === a.personaId) || { pago: 0, consumo: 0, ingresos: 0 };
              const periodo = porPeriodo.find(x => x.personaId === a.personaId) || { pago: 0, consumo: 0, ingresos: 0 };
              return {
                ...personas.find(p => p._id === a.personaId),
                pagoMes: a.pago / numMeses, consumoMes: a.consumo / numMeses, ingresosMes: a.ingresos / numMeses,
                pagoEsteMes: mes.pago, consumoEsteMes: mes.consumo, ingresosEsteMes: mes.ingresos,
                pagoPeriodo: periodo.pago, consumoPeriodo: periodo.consumo, ingresosPeriodo: periodo.ingresos,
              };
            });
        })()
      : [];

    // ── Cálculos de préstamos compartidos ────────────────────────────────────────
    const loansActivos = loans.filter(l => l.activo && !l.simulacion && (l.fechaInicio||'') <= config.dashboardEnd);
    const _deudaEnFecha = (fecha) => loansActivos.reduce((s, l) => {
      const { tabla } = FinanceMath.resumenPrestamo(l);
      const rows = tabla.filter(r => !r.esAmortizacion && r.fecha <= fecha);
      return s + (rows.length > 0 ? rows[rows.length-1].capitalPendiente : (l.capital||0));
    }, 0);
    const deudaInicio = _deudaEnFecha(config.dashboardStart);
    const deudaFin    = _deudaEnFecha(config.dashboardEnd);
    const ahorroIntereses = loansActivos.reduce((s, l) => {
      const amortsPeriodo = (l.amortizaciones||[]).filter(a => a.fecha>=config.dashboardStart && a.fecha<=config.dashboardEnd);
      if (!amortsPeriodo.length) return s;
      const conAmorts = FinanceMath.resumenPrestamo(l).totalIntereses;
      const loanSin   = { ...l, amortizaciones: (l.amortizaciones||[]).filter(a => a.fecha<config.dashboardStart || a.fecha>config.dashboardEnd) };
      return s + Math.max(0, FinanceMath.resumenPrestamo(loanSin).totalIntereses - conAmorts);
    }, 0);
    const ahorroInteresesMes = numMeses > 0 ? ahorroIntereses / numMeses : 0;
    const loansFinEnPeriodo  = loansActivos.filter(l => l.mostrarFechaFinEnDashboard !== false).map(l => {
      const { fechaFin } = FinanceMath.resumenPrestamo(l);
      if (!fechaFin || fechaFin < config.dashboardStart || fechaFin > config.dashboardEnd) return null;
      return { loan: l, fechaFin };
    }).filter(Boolean);
    // Cuotas al inicio y fin del periodo, leídas de las tablas de amortización
    const _tablasAmort = loansActivos.map(l => FinanceMath.resumenPrestamo(l).tabla);
    const _cuotasDelMes = (mes) => {
      const ini = mes+'-01';
      const fin = _fechaLocal(new Date(parseInt(mes.slice(0,4)), parseInt(mes.slice(5,7)), 0));
      return _tablasAmort.reduce((s, tabla) => {
        const row = tabla.find(r => !r.esAmortizacion && r.fecha >= ini && r.fecha <= fin);
        return s + (row ? row.cuota : 0);
      }, 0);
    };
    const cuotasInicio = _cuotasDelMes(config.dashboardStart.slice(0,7));
    const cuotasFin    = _cuotasDelMes(config.dashboardEnd.slice(0,7));

    // ── Préstamos: cuotas vivas, y qué empieza/acaba, para «este mes» y «el periodo» ──
    /** Préstamos con una cuota ordinaria dentro de [fechaIni,fechaFin], con esa cuota sumada por préstamo. */
    const _cuotasVivasEn = (fechaIni, fechaFin) => {
      const filas = [];
      loansActivos.forEach((l, i) => {
        const suma = _tablasAmort[i].filter(r => !r.esAmortizacion && r.fecha >= fechaIni && r.fecha <= fechaFin).reduce((s, r) => s + r.cuota, 0);
        if (suma > 0.01) filas.push({ loan: l, cuota: suma });
      });
      return { filas, total: filas.reduce((s, f) => s + f.cuota, 0) };
    };
    /** Préstamos cuya fecha de inicio cae dentro de [fechaIni,fechaFin] — lo que "empieza" a pagarse. */
    const _loansEmpiezanEn = (fechaIni, fechaFin) =>
      loansActivos
        .filter(l => (l.fechaInicio||'') >= fechaIni && (l.fechaInicio||'') <= fechaFin)
        .map(l => ({ loan: l, cuota: FinanceMath.resumenPrestamo(l).cuota }));
    /** Préstamos cuya última cuota (ya con amortizaciones aplicadas) cae dentro de [fechaIni,fechaFin]. */
    const _loansTerminanEn = (fechaIni, fechaFin) =>
      loansActivos
        .filter(l => l.mostrarFechaFinEnDashboard !== false)
        .map(l => {
          const r = FinanceMath.resumenPrestamo(l);
          if (!r.fechaFin || r.fechaFin < fechaIni || r.fechaFin > fechaFin) return null;
          return { loan: l, cuota: r.cuota };
        }).filter(Boolean);

    const prestamosEsteMes = {
      cuotasVivas: _cuotasVivasEn(mesIni, mesFin),
      empiezan: _loansEmpiezanEn(mesIni, mesFin),
      terminan: _loansTerminanEn(mesIni, mesFin),
    };
    const prestamosPeriodo = {
      cuotasVivas: _cuotasVivasEn(config.dashboardStart, config.dashboardEnd),
      empiezan: _loansEmpiezanEn(config.dashboardStart, config.dashboardEnd),
      terminan: _loansTerminanEn(config.dashboardStart, config.dashboardEnd),
    };


    const accPills=accounts.map(acc=>`<span class="acc-pill ${filtroAccounts.includes(acc._id)?'active':''} ${acc.simulacion?'sim':''}" onclick="DashboardModule.toggleAccFilter('${acc._id}')">${acc.nombre}${acc.simulacion?' ◌':''}</span>`).join('');
    // All unique tags from expenses (for promoted-tags config UI)
    const allExpTags=[...new Set(expenses.flatMap(e=>e.tags||[]))].filter(Boolean).sort();
    const tagCategorias = config.tagCategorias || [];
    const grupoTags = new Set(config.tagGrupos || []);

    // Helper: returns the first promoted tag for an expense, or null
    const _tagPromocionada = (expId) => {
      const ex = expenses.find(ex => ex._id === expId);
      if (!ex) return null;
      for (const t of tagCategorias) { if ((ex.tags || []).includes(t)) return t; }
      return null;
    };

    // Media mensual por tag promovida (period average) — must be computed before view.innerHTML
    const _tagPromoMediaMes = {};
    for (const t of tagCategorias) _tagPromoMediaMes[t] = 0;
    evSinTransf.filter(e => e.tipo === 'gasto' && e.sourceType === 'expense').forEach(e => {
      const ex = expenses.find(ex => ex._id === e.sourceId);
      if (!ex || ex.basico) return;
      const tp = _tagPromocionada(e.sourceId);
      if (tp) _tagPromoMediaMes[tp] = (_tagPromoMediaMes[tp] || 0) + Math.abs(e.cuantia) / numMeses;
    });
    const totalTagPromoMediaMes = Object.values(_tagPromoMediaMes).reduce((s, v) => s + v, 0);

    // Desglose concepto a concepto de «Distribución media mensual», para el
    // modal que abre «🔍 Ver datos» en esa tarjeta. Mismos filtros que
    // gastosBasicosMediaMes/gastosDeseoMediaMes/cuotasMediaMes/
    // amortizacionesMediaMes/_tagPromoMediaMes de arriba — si esos cambian,
    // esto tiene que cambiar con ellos para que el detalle siga sumando lo
    // mismo que el donut.
    {
      const _conceptoDe = (e) => {
        if (e.sourceType === 'expense') return expenses.find(x => x._id === e.sourceId)?.concepto || 'Gasto';
        if (e.sourceType === 'loan' || e.sourceType === 'loan-amort') return loans.find(x => x._id === e.sourceId)?.nombre || 'Préstamo';
        if (_esFiscalNomina(e)) return e.concepto;
        return e.concepto || 'Otros';
      };
      const _agrupar = (evs) => {
        const m = new Map();
        for (const e of evs) {
          const c = _conceptoDe(e);
          m.set(c, (m.get(c) || 0) + Math.abs(e.cuantia) / numMeses);
        }
        return [...m.entries()].map(([concepto, media]) => ({ concepto, media })).sort((a, b) => b.media - a.media);
      };
      const _esBasicoClasificado = (e) => { const c = _clas(expenses.find(ex => ex._id === e.sourceId)); return c !== 'deseo' && c !== null; };
      const _esDeseoClasificado = (e) => _clas(expenses.find(ex => ex._id === e.sourceId)) === 'deseo';
      const _esTagPromocionadoNoBasico = (e) => {
        if (e.sourceType !== 'expense') return false;
        const ex = expenses.find(x => x._id === e.sourceId);
        return !!ex && !ex.basico && !!_tagPromocionada(e.sourceId);
      };
      const _evsDeseoGasto = evSinTransf.filter(e => e.tipo === 'gasto' && _esGastoClasificable(e) && _esDeseoClasificado(e));
      _ultimoDesgloseDistribucion = {
        necesidades: _agrupar(evSinTransf.filter(e => e.tipo === 'gasto' && _esGastoClasificable(e) && _esBasicoClasificado(e))),
        deseos: _agrupar(_evsDeseoGasto.filter(e => !_esTagPromocionadoNoBasico(e))),
        tags: tagCategorias
          .map(t => ({ tag: t, items: _agrupar(evSinTransf.filter(e => e.sourceType === 'expense' && e.tipo === 'gasto' && !expenses.find(x => x._id === e.sourceId)?.basico && _tagPromocionada(e.sourceId) === t)) }))
          .filter(g => g.items.length > 0),
        deuda: [
          ..._agrupar(evSinTransf.filter(e => e.sourceType === 'loan' && e.tipo === 'gasto')),
          ..._agrupar(evSinTransf.filter(e => e.sourceType === 'loan-amort')).map(i => ({ ...i, concepto: i.concepto + ' (amortización)' })),
        ],
        ingresos: _agrupar(evSinTransf.filter(e => e.tipo === 'ingreso')),
      };
    }

    // ── «Este mes» / «Periodo seleccionado»: apertura, cierre y ahorro ───────────
    // Saldo proyectado en una fecha cualquiera: mismo patrón que `saldoHoy` (el
    // último evento del extracto GLOBAL con fecha <= X, o el saldo real de hoy
    // si el extracto no llega tan atrás) — coherente con lo que ya usan
    // `saldoHoy`/`saldoFinal` para "hoy"/"fin del periodo".
    const _saldoProyectadoEn = (fecha) => {
      const past = extracto.filter(e => e.fecha <= fecha);
      return past.length > 0 ? past[past.length - 1].saldoAcum : saldoBase;
    };
    const _saldoRealEn = (fecha) => cuentasActivas.reduce((s, a) => s + FinanceMath.saldoEnFecha(a, fecha), 0);

    const mesAnteriorFin = _fechaLocal(new Date(new Date().getFullYear(), new Date().getMonth(), 0));
    const periodoAnteriorFin = _fechaLocal(new Date(new Date(config.dashboardStart + 'T00:00:00').getTime() - 86400000));

    // Gastos/ingresos TOTALES del periodo (no la media) — mismo criterio que el
    // resto del dashboard: `evSinTransf`, sin transferencias.
    const gastosTotalPeriodo   = evSinTransf.filter(e=>e.tipo==='gasto').reduce((s,e)=>s+Math.abs(e.cuantia),0);
    const ingresosTotalPeriodo = evSinTransf.filter(e=>e.tipo==='ingreso').reduce((s,e)=>s+Math.abs(e.cuantia),0);
    const ahorroEstMes     = ingresosMesActual - gastosTosMesActual;
    const ahorroEstPeriodo = ingresosTotalPeriodo - gastosTotalPeriodo;

    /** Gastos que se repiten (mismo concepto, dos veces o más) en un conjunto de eventos. */
    const _gastosRepetidos = (evs) => {
      const porConcepto = new Map();
      for (const e of evs) {
        if (e.tipo !== 'gasto' || e.sourceType === 'loan-amort') continue;
        let concepto = null;
        if (e.sourceType === 'expense') concepto = expenses.find(x=>x._id===e.sourceId)?.concepto;
        else if (e.sourceType === 'loan') concepto = loans.find(x=>x._id===e.sourceId)?.nombre;
        else if (_esFiscalNomina(e)) concepto = e.concepto; // "IRPF <nómina>" / "SS <nómina>" ya viene en el evento
        if (!concepto) continue;
        const cur = porConcepto.get(concepto) || { count: 0, total: 0 };
        cur.count++; cur.total += Math.abs(e.cuantia);
        porConcepto.set(concepto, cur);
      }
      return [...porConcepto.entries()]
        .filter(([, v]) => v.count >= 2)
        .map(([concepto, v]) => ({ concepto, ...v }))
        .sort((a, b) => b.total - a.total);
    };
    const repetidosMes = _gastosRepetidos(evsMesActual);
    const repetidosPeriodo = _gastosRepetidos(evSinTransf);

    /**
     * Disfrute (deseo) vs básico, para un conjunto de eventos. A propósito
     * DISTINTO del resto del dashboard (`_clas`, más arriba): aquí lo SIN
     * CATALOGAR cuenta como disfrute, no como básico — para no ser optimista
     * con el ahorro real cuando falta clasificar un gasto. `null` (excluido a
     * propósito) se sigue excluyendo, igual que en el resto de sitios.
     */
    const _splitDisfruteBasico = (evs) => {
      let basico = 0, deseo = 0;
      for (const e of evs) {
        if (e.tipo !== 'gasto') continue;
        if (e.sourceType === 'loan' || _esFiscalNomina(e)) { basico += Math.abs(e.cuantia); continue; }
        if (e.sourceType !== 'expense') continue;
        const ex = expenses.find(x => x._id === e.sourceId);
        if (ex?.clasificacion === null) continue;
        if (ex?.clasificacion === 'necesidad') basico += Math.abs(e.cuantia);
        else deseo += Math.abs(e.cuantia);
      }
      return { basico, deseo };
    };
    const splitMes = _splitDisfruteBasico(evsMesActual);
    const splitPeriodo = _splitDisfruteBasico(evSinTransf);

    // Solo se construye la sección del modo activo — la otra no hace falta
    // calcularla si no se va a pintar.
    const seccionResumenHtml = dashScope === 'mes'
      ? _seccionResumenPeriodo({
          openEstimado: _saldoProyectadoEn(mesAnteriorFin), openReal: _saldoRealEn(mesAnteriorFin), aperturaFecha: mesIni,
          saldoActual: saldoBase, saldoProyectadoHoy: saldoHoy, hoyFecha: hoyStr,
          closeEstimado: _saldoProyectadoEn(mesFin), cierreFecha: mesFin,
          ahorro: ahorroEstMes,
          gastos: gastosTosMesActual, repetidos: repetidosMes, gastosSub: mesActualLabel,
          basico: splitMes.basico, deseo: splitMes.deseo, ingresos: ingresosMesActual,
        })
      : _seccionResumenPeriodo({
          openEstimado: _saldoProyectadoEn(periodoAnteriorFin), openReal: _saldoRealEn(periodoAnteriorFin), aperturaFecha: config.dashboardStart,
          saldoActual: saldoBase, saldoProyectadoHoy: saldoHoy, hoyFecha: hoyStr,
          closeEstimado: saldoFinal, cierreFecha: config.dashboardEnd,
          ahorro: ahorroEstPeriodo,
          gastos: gastosTotalPeriodo, repetidos: repetidosPeriodo, gastosSub: `${config.dashboardStart} → ${config.dashboardEnd}`,
          basico: splitPeriodo.basico, deseo: splitPeriodo.deseo, ingresos: ingresosTotalPeriodo,
        });

    // ── «Este mes»: préstamos, facturas, otros gastos y margen de ahorro ─────────
    // Sale del extracto del MES NATURAL completo (no del periodo elegido), así
    // que no cambia al mover el intervalo ni al avanzar el día (NEW-09).
    // Lo que necesita la ventana «Meses anteriores» para generar otros meses
    // con exactamente los mismos datos y filtros que esta tarjeta.
    _ctxHistorico = {
      generarExtracto: (desde, hasta) => FinanceMath.generarExtracto(
        loans, expenses, accountsForExtracto, { ...config, dashboardStart: desde, dashboardEnd: hasta },
        filtroAccounts.length > 0 ? filtroAccounts : null, nominas, inflPeriodos),
      gastos: expenses, prestamos: loans, hoy: hoyStr,
      // Movimientos reales: de ahí salen los marcados como imprevisto. Con el
      // filtro de cuentas activo, solo los de esas cuentas, igual que el resto.
      movimientos: (window.FinanceApp?.store?.get('transacciones') || [])
        .filter(t => filtroAccounts.length === 0 || filtroAccounts.includes(t.cuentaId)),
      // El toggle: con él, la reserva ya viene dentro del extracto (ver arriba).
      contarImprevistos: configGuardada.contarImprevistos !== false,
      // Cambiarlo desde «Otros meses» repinta el cuadro de mando y devuelve el
      // contexto nuevo para que la ventana se recalcule con él.
      onContarImprevistos: (valor) => toggleContarImprevistos(valor),
    };
    if (!view.dataset.histCableado) {
      // Delegado en la vista, que no se sustituye al repintar: un solo listener.
      view.addEventListener('click', e => {
        if (e.target.closest('[data-crear-informe]')) { window.FinanceApp?.ui?.abrirCrearInforme?.(); return; }
        const toggleCorr = e.target.closest('[data-corregir-saldo]');
        if (toggleCorr) { toggleCorregirSaldo(!!toggleCorr.checked); return; }
        const toggleImp = e.target.closest('[data-contar-imprevistos]');
        if (toggleImp) { toggleContarImprevistos(!!toggleImp.checked); return; }
        if (!e.target.closest('[data-mes-historico]')) return;
        try { window.FinanceApp?.ui?.abrirHistoricoMeses?.(_ctxHistorico); }
        catch (err) { console.error('[Dashboard] No se ha podido abrir «Meses anteriores»:', err); UI.toast('No se ha podido abrir «Meses anteriores»', 'err'); }
      });
      view.dataset.histCableado = '1';
    }
    let tarjetaMesHtml = '';
    try {
      const fa = window.FinanceApp;
      if (fa?.engine?.mes && fa.ui?.tarjetaMes) {
        // Con la reserva de imprevistos: la media de lo marcado como imprevisto
        // en los 12 meses anteriores se aparta del margen de este mes.
        const contar = configGuardada.contarImprevistos !== false;
        const { desglose, estimacion } = fa.engine.mes.mesEnCurso(_ctxHistorico, extractoMesActual, contar);
        tarjetaMesHtml = fa.ui.tarjetaMes(desglose, mesActualLabel, hoyStr, estimacion, contar);
      }
    } catch (e) { console.error('[Dashboard] No se ha podido calcular el desglose del mes:', e); }

    view.innerHTML=`
      <div class="page-header">
        <h1 class="page-title">Cuadro de <span>Mando</span></h1>
        <div class="page-actions" style="display:flex;align-items:center;gap:10px">
          <span class="text-sm" data-dash-sello style="color:var(--text3);font-size:11px"></span>
          <button type="button" class="btn-secondary btn-sm" data-crear-informe title="Pasado real y previsión del periodo, cuadrados al céntimo">Crear informe</button>
          <button class="btn-secondary btn-sm" data-dash-actualizar onclick="DashboardModule.actualizar()" title="Volver a calcular con los datos actuales">&#8635; Actualizar</button>
        </div>
      </div>

      ${tarjetaMesHtml}

      <!-- Config (colapsable) — arriba del todo: sus controles (fecha de
           referencia, filtrar cuentas, histórico, actualizar) afectan a TODAS
           las pestañas, no solo a Resumen. -->
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;${_cfgPlegada(config)?'':'margin-bottom:14px'}">
          <span class="card-title" style="margin:0">Configuración</span>
          <button class="btn-secondary btn-sm" style="padding:4px 10px;font-size:18px;line-height:1" onclick="DashboardModule.toggleConfig()" title="${_cfgPlegada(config)?'Expandir':'Colapsar'}">${_cfgPlegada(config)?'▸':'▾'}</button>
        </div>
        ${_cfgPlegada(config) ? '' : `
        <div class="grid-2" style="gap:10px">
          <div class="form-group">
            <label class="form-label">Fecha referencia</label>
            <input class="form-input" type="date" id="cfg-ref" value="${config.fechaReferencia||_fechaLocal(new Date())}"/>
            <div class="text-sm mt-4" style="color:var(--text3)">Saldo conocido en esta fecha</div>
          </div>
        </div>
        <div class="mt-8">
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)">
            <label class="toggle"><input type="checkbox" id="cfg-show-hist" ${config.showHistorico?'checked':''}/><span class="toggle-slider"></span></label>
            Mostrar histórico real en gráfica
          </label>
          <div class="text-sm mt-6" data-feature="margenes" style="color:var(--text3)">Los márgenes de seguridad se configuran en <a href="#" onclick="Router.navigate('margenes');return false" style="color:var(--accent)">Márgenes de seguridad</a>.</div>
        </div>
        <div class="flex gap-8 mt-8 items-center flex-wrap">
          <span class="text-sm">Filtrar cuentas:</span>
          ${accPills}
          <button class="btn-secondary btn-sm" onclick="DashboardModule.clearAccFilter()">Todas</button>
          <div style="margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;row-gap:6px">
            <button class="btn-primary btn-sm" onclick="DashboardModule.applyConfig()">Actualizar</button>
          </div>
        </div>
        ${allExpTags.length>0?`<div class="mt-10">
          <div class="form-label mb-6">Etiquetas como categoría propia</div>
          <div class="tag-filter-bar" id="cfg-tag-cat-bar">
            ${allExpTags.map((t,i)=>{
              const idx=tagCategorias.indexOf(t);
              const active=idx>=0;
              const color=active?_TAG_PROMO_PALETTE[idx%_TAG_PROMO_PALETTE.length]:'';
              const safeName=t.replace(/'/g,"\\'");
              return `<span class="tag${active?' active':''}" style="${active?`background:${color}22;color:${color};border-color:${color}`:''};cursor:pointer" onclick="DashboardModule.toggleTagCategoria('${safeName}')">${t}</span>`;
            }).join('')}
          </div>
          <div class="text-sm mt-4" style="color:var(--text3)">Las etiquetas activas aparecen como segmento propio en los gráficos en lugar de "Otros gastos".</div>
        </div>`:''}
        ${cuentasActivas.length>0?`<div class="mt-8 text-sm" style="color:var(--text3)">Ref. ${config.fechaReferencia||'—'}: ${cuentasActivas.map(a=>`${a.nombre} ${FinanceMath.eur(FinanceMath.saldoEnFecha(a, config.fechaReferencia||config.dashboardStart))}`).join(' · ')} · Total: ${FinanceMath.eur(cuentasActivas.reduce((s,a)=>s+FinanceMath.saldoEnFecha(a,config.fechaReferencia||config.dashboardStart),0))}</div>`:''}
        `}
      </div>

      <div class="flex gap-6 mb-14 flex-wrap" data-dash-tabs>
        ${DASH_TABS.map(([id, label]) => `<button class="btn-secondary btn-sm" data-dash-tab-btn="${id}" onclick="DashboardModule.setDashTab('${id}')" style="${dashTab===id?'background:var(--accent);color:var(--on-accent);border-color:var(--accent)':''}">${label}</button>`).join('')}
      </div>

      <div data-dash-tab-panel="resumen" style="${dashTab==='resumen'?'':'display:none'}">
      ${haySimulaciones ? (()=>{
        // Inventario de lo que está alterando la proyección. Sin esto, una
        // amortización que dejó el optimizador es un gasto grande que no
        // aparece en ninguna lista y no hay forma de dar con él.
        const sims = [];
        for (const l of loans) {
          if (l.simulacion) sims.push(`préstamo «${l.nombre}»`);
          const na = (l.amortizaciones||[]).filter(a => a.simulacion).length;
          if (na) sims.push(`${na} amortización${na!==1?'es':''} simulada${na!==1?'s':''} en «${l.nombre}»`);
        }
        for (const e of expenses) if (e.simulacion) sims.push(`gasto «${e.concepto||e._id}»`);
        for (const a of accountsForExtracto) if (a.simulacion) sims.push(`cuenta «${a.nombre}»`);
        return `<div class="card mb-14" style="padding:11px 16px;background:rgba(255,209,102,0.06);border:1px solid rgba(255,209,102,0.28);display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <span style="font-size:15px">🧪</span>
          <div style="flex:1;min-width:220px;font-size:12px;line-height:1.6">
            <strong style="color:var(--yellow)">Hay simulaciones activas</strong>
            <span style="color:var(--text2)"> — la línea gruesa las incluye; la discontinua atenuada es tu saldo sin ellas.</span>
            <div style="color:var(--text3);margin-top:3px">${sims.join(' · ')}</div>
          </div>
          <button class="btn-secondary btn-sm" onclick="DashboardModule.limpiarSimulaciones()">Quitar simulaciones</button>
        </div>`;
      })() : ''}

      <!-- Evolución del saldo -->
      <div class="card mb-14">
        <div class="flex justify-between items-center mb-8" style="flex-wrap:wrap;gap:6px">
          <div class="card-title" style="margin:0">Evolución del saldo</div>
          <div class="flex gap-8 items-center flex-wrap">
            <label class="mes-toggle-imp" title="Corregida, la previsión va desde el inicio del periodo hasta tu último saldo real conocido (ahí se ve cuánto se desvió) y, desde ese punto, sigue del saldo real: no arrastra el error. Bajo la gráfica, el total de la diferencia.">
              <span class="toggle"><input type="checkbox" data-corregir-saldo ${configGuardada.corregirConSaldoReal ? 'checked' : ''} aria-label="Corregir la previsión con el último saldo real"/><span class="toggle-slider"></span></span>
              <span>Corregir con saldo real</span>
            </label>
            <div class="period-selector">
              <button class="period-btn ${chartMode==='summed'?'active':''}" data-toggle="chartMode" data-valor="summed" onclick="DashboardModule.setChartMode('summed')" title="Suma de cuentas seleccionadas">∑ Total</button>
              <button class="period-btn ${chartMode==='lines'?'active':''}" data-toggle="chartMode" data-valor="lines" onclick="DashboardModule.setChartMode('lines')" title="Una línea independiente por cuenta">∥ Líneas</button>
              <button class="period-btn ${chartMode==='stacked'?'active':''}" data-toggle="chartMode" data-valor="stacked" onclick="DashboardModule.setChartMode('stacked')" title="Apilado — más área debajo">▲ Apilado</button>
              <button class="period-btn ${chartMode==='stacked-rev'?'active':''}" data-toggle="chartMode" data-valor="stacked-rev" onclick="DashboardModule.setChartMode('stacked-rev')" title="Apilado — menos área debajo">▽ Apilado</button>
              <button class="period-btn ${chartMode==='velas'?'active':''}" data-toggle="chartMode" data-valor="velas" data-feature="velas-saldo" onclick="DashboardModule.setChartMode('velas')" title="Velas: apertura, cierre, máximo y mínimo del saldo de cada mes o año">🕯 Velas</button>
            </div>
            <!-- Solo con las velas: de cada cuánto es cada vela. El envoltorio
                 lleva data-feature (el gating le reescribe el display) y el
                 selector de dentro se muestra u oculta según el modo. -->
            <span data-feature="velas-saldo">
              <div class="period-selector" data-velas-ventana style="${chartMode==='velas'?'':'display:none'}">
                <button class="period-btn ${ventanaVelas==='mes'?'active':''}" data-toggle="ventanaVelas" data-valor="mes" onclick="DashboardModule.setVentanaVelas('mes')">Mensual</button>
                <button class="period-btn ${ventanaVelas==='anio'?'active':''}" data-toggle="ventanaVelas" data-valor="anio" onclick="DashboardModule.setVentanaVelas('anio')">Anual</button>
                <button class="period-btn ${velasComparar?'active':''}" data-velas-comparar aria-pressed="${velasComparar}" onclick="DashboardModule.toggleVelasComparar()" title="Compara las velas del saldo real con las de la previsión, y cuánto se desvía al cierre de cada periodo">Real vs previsto</button>
              </div>
            </span>
            <div class="period-selector">
              <button class="period-btn ${escalaLog?'active':''}" data-escala-log aria-pressed="${escalaLog}" onclick="DashboardModule.toggleEscalaLog()" title="Escala logarítmica en el eje Y: cada marca multiplica en vez de sumar, así se aprecian a la vez cuentas pequeñas y grandes. Los saldos de 0 € o negativos no se pueden dibujar en esta escala.">㏒ Log</button>
            </div>
            <span data-solo-lineas style="${chartMode==='velas'?'display:none':''}">${alertas.length>0?`<button class="btn-secondary btn-sm" data-feature="puntos-criticos" style="font-size:11px;color:${config.showCriticos!==false?'var(--yellow)':'var(--text3)'}" onclick="DashboardModule.toggleCriticos()">
              ⚠️ ${alertas.length} punto${alertas.length>1?'s':''} crítico${alertas.length>1?'s':''} ${config.showCriticos!==false?'(visible)':'(oculto)'}
            </button>`:''}</span>
          </div>
        </div>
        <div class="chart-wrap-lg"><canvas id="chart-saldo"></canvas></div>
        <div id="banda-confianza">${_bandaConfianzaHtml(chartMode)}</div>
        <div class="text-sm" data-velas-nota style="color:var(--text3);margin-top:6px;${chartMode==='velas'?'':'display:none'}">
          Cada vela abre donde cerró la anterior. El cuerpo va de apertura a cierre —verde si el saldo sube, rojo si baja— y la mecha marca el máximo y el mínimo del periodo.
        </div>
        <div id="nota-escala-log" class="text-sm mt-4" style="color:var(--text3)"></div>
        <div id="nota-correccion" class="text-sm mt-4" style="color:var(--text2)"></div>
        <div id="resumen-correcciones" class="text-sm mt-4" style="color:var(--text3)"></div>
      </div>

      <!-- Coronas, en una sola fila -->
      <div class="grid-2 mb-14" style="gap:14px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">

        <!-- Donut distribución de ingresos (media mensual del periodo) -->
        <div class="card">
          <div class="flex justify-between items-center mb-8">
            <div class="card-title" style="margin:0">Distribución media mensual (periodo)</div>
            <button class="btn-secondary btn-sm" style="font-size:11px" onclick="DashboardModule.verDetalleDistribucionMedia()" title="Ver qué gastos e ingresos concretos componen cada apartado">🔍 Ver datos</button>
          </div>
          ${(()=>{
            const deseosMed      = Math.max(0, gastosDeseoMediaMes - totalTagPromoMediaMes);
            const ahorroMed      = Math.max(0, ingresosMediaMes - cuotasMediaMes - gastosBasicosMediaMes - gastosDeseoMediaMes - amortizacionesMediaMes);
            const totalRef       = ingresosMediaMes > 0 ? ingresosMediaMes : (cuotasMediaMes + gastosBasicosMediaMes + gastosDeseoMediaMes + amortizacionesMediaMes + 0.01);
            const pctBasicos = (gastosBasicosMediaMes / totalRef * 100).toFixed(1);
            const pctOtros   = (deseosMed / totalRef * 100).toFixed(1);
            const pctDeuda   = ((cuotasMediaMes + amortizacionesMediaMes) / totalRef * 100).toFixed(1);
            const pctAhorro  = (ahorroMed / totalRef * 100).toFixed(1);
            const ahorroColor = ahorroMed > 0 ? 'var(--accent)' : 'var(--text3)';
            const legendRow = (color, label, amount, pct) =>
              `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px">
                <span style="display:flex;align-items:center;gap:5px"><span style="width:10px;height:10px;border-radius:2px;background:${color};display:inline-block"></span><span style="color:var(--text2)">${label}</span></span>
                <span style="font-family:var(--font-mono)">${FinanceMath.eur(amount)}<span style="color:var(--text3);margin-left:4px">${pct}%</span></span>
              </div>`;
            return `
            <div class="chart-expense-donut-wrap">
              <div class="donut-canvas"><canvas id="chart-expense-donut"></canvas></div>
              <div style="flex:1;min-width:130px;display:flex;flex-direction:column;gap:7px">
                ${legendRow('#4d9fff','Necesidades',gastosBasicosMediaMes,pctBasicos)}
                ${tagCategorias.map((t,i)=>{
                  const v=_tagPromoMediaMes[t]||0; if(v<0.01)return '';
                  const c=_TAG_PROMO_PALETTE[i%_TAG_PROMO_PALETTE.length];
                  return legendRow(c,t,v,(v/totalRef*100).toFixed(1));
                }).join('')}
                ${deseosMed > 0.01 ? legendRow('#ffb020','Deseos',deseosMed,pctOtros) : ''}
                ${legendRow('#a855f7','Deuda',cuotasMediaMes + amortizacionesMediaMes,pctDeuda)}
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;border-top:1px solid var(--border);padding-top:6px">
                  <span style="display:flex;align-items:center;gap:5px"><span style="width:10px;height:10px;border-radius:2px;background:#2ee6a8;display:inline-block"></span><span style="color:var(--text2)">Ahorro est.</span></span>
                  <span style="font-family:var(--font-mono);font-weight:700;color:${ahorroColor}">${FinanceMath.eur(ahorroMed)}<span style="margin-left:4px">${pctAhorro}%</span></span>
                </div>
                <div style="font-size:10px;color:var(--text3);margin-top:2px">Ingresos: ${FinanceMath.eur(ingresosMediaMes)}/mes</div>
              </div>
            </div>`;
          })()}
        </div>

        <!-- Donut desglose "Otros gastos" por categoría/tag -->
        <div class="card">
          <div class="card-title mb-8">Desglose otros gastos</div>
          <div id="dash-otros-donut-wrap" class="chart-expense-donut-wrap">
            <div class="donut-canvas"><canvas id="chart-otros-donut"></canvas></div>
            <div id="dash-otros-legend" style="flex:1;min-width:120px;display:flex;flex-direction:column;gap:6px;font-size:12px"></div>
          </div>
        </div>

        <div class="card">
          <div class="card-title mb-8">Distribución de saldos</div>
          ${(()=>{
            const cuentasActivas = accounts.filter(a => a.activo && !a.simulacion);
            const saldoTotal = cuentasActivas.reduce((s, a) => s + FinanceMath.saldoRealCuenta(a), 0);
            // Límite más alto activo hoy: max(colchón, márgenes de seguridad)
            const colchonHoy = FinanceMath.calcColchonEnFecha(expenses, config, loans, hoyStr);
            const margenesHoy = margenesActivosRender.map(m =>
              FinanceMath.calcMargenEnFecha(m, expenses, config, loans, hoyStr, true)
            );
            const limiteHoy = Math.max(colchonHoy, ...margenesHoy, 0);
            const saldoDisponible = saldoTotal - limiteHoy;
            const _SALDO_PALETTE = ['#2ee6a8','#4d9fff','#a855f7','#f97316','#eab308','#22d3ee','#fb7185','#34d399','#60a5fa','#c084fc'];
            const segments = cuentasActivas
              .map((a, i) => ({ label: a.nombre, value: Math.max(0, FinanceMath.saldoRealCuenta(a)), color: _SALDO_PALETTE[i % _SALDO_PALETTE.length] }))
              .filter(s => s.value > 0.01);
            if (!segments.length) return '<div style="font-size:12px;color:var(--text3);padding:20px 0">Sin cuentas con saldo</div>';
            const legendRow = (color, label, amount) =>
              `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px">
                <span style="display:flex;align-items:center;gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block;flex-shrink:0"></span><span style="color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px" title="${label}">${label}</span></span>
                <span style="font-family:var(--font-mono);flex-shrink:0">${FinanceMath.eur(amount)}</span>
              </div>`;
            return `
            <div class="chart-expense-donut-wrap">
              <div class="donut-canvas"><canvas id="chart-saldos-donut"></canvas></div>
              <div style="flex:1;min-width:130px;display:flex;flex-direction:column;gap:6px">
                ${segments.map(s => legendRow(s.color, s.label, s.value)).join('')}
                <div style="border-top:1px solid var(--border);padding-top:6px;margin-top:2px;display:flex;flex-direction:column;gap:4px">
                  <div style="display:flex;justify-content:space-between;font-size:12px">
                    <span style="color:var(--text3)">Total</span>
                    <span style="font-family:var(--font-mono);font-weight:700">${FinanceMath.eur(saldoTotal)}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:12px" title="Saldo total menos el límite más alto activo hoy (colchón/margen: ${FinanceMath.eur(limiteHoy)})">
                    <span style="color:var(--text3)">Disponible</span>
                    <span style="font-family:var(--font-mono);font-weight:700;color:${saldoDisponible>=0?'var(--accent)':'var(--red)'}">${FinanceMath.eur(saldoDisponible)}</span>
                  </div>
                  ${limiteHoy > 0 ? `<div style="font-size:10px;color:var(--text3)">Reserva: ${FinanceMath.eur(limiteHoy)}</div>` : ''}
                </div>
              </div>
            </div>`;
          })()}
        </div>
      </div>

      ${_selectorMesPeriodo(`(${mesActualLabel})`, `(${config.dashboardStart} → ${config.dashboardEnd})`)}
      ${seccionResumenHtml}
      </div><!-- /panel resumen -->

      <div data-dash-tab-panel="prestamos" style="${dashTab==='prestamos'?'':'display:none'}">
      <!-- ── Sección Préstamos ── -->
      ${loansActivos.length > 0 ? (()=>{
        const deudaDelta    = deudaFin - deudaInicio;
        const deudaDeltaPct = deudaInicio > 0.01 ? deudaDelta / deudaInicio * 100 : 0;
        const deudaColor    = deudaDelta <= 0 ? 'var(--accent)' : 'var(--red)';
        return `<div class="card mb-14">
          <div class="card-title mb-12">Préstamos</div>
          <div class="grid-3" style="gap:10px;margin-bottom:${(loansFinEnPeriodo.length>0||ahorroIntereses>0.01)?'14px':'0'}">
            <!-- Deuda -->
            <div style="background:var(--bg3);border-radius:var(--radius);padding:12px;border:1px solid var(--border)">
              <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Deuda viva</div>
              <div style="display:flex;flex-direction:column;gap:4px">
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Inicio</span><span style="font-family:var(--font-mono)">${FinanceMath.eur(deudaInicio)}</span></div>
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Fin</span><span style="font-family:var(--font-mono)">${FinanceMath.eur(deudaFin)}</span></div>
                <div style="display:flex;justify-content:space-between;font-size:12px;border-top:1px solid var(--border);padding-top:4px;margin-top:2px">
                  <span style="color:var(--text3)">Reducción</span>
                  <span style="font-family:var(--font-mono);font-weight:700;color:${deudaColor}">${deudaDelta<=0?'':'+'}${FinanceMath.eur(deudaDelta)} <span style="font-size:10px">(${deudaDeltaPct.toFixed(1)}%)</span></span>
                </div>
              </div>
            </div>
            <!-- Cuota mensual total -->
            ${(()=>{
              const cuotasDelta = cuotasFin - cuotasInicio;
              const cuotasColor = cuotasDelta <= 0 ? 'var(--accent)' : 'var(--red)';
              return `<div style="background:var(--bg3);border-radius:var(--radius);padding:12px;border:1px solid var(--border)">
              <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Cuota mensual total</div>
              <div style="display:flex;flex-direction:column;gap:4px">
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Inicio</span><span style="font-family:var(--font-mono)">${FinanceMath.eur(cuotasInicio)}</span></div>
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Fin</span><span style="font-family:var(--font-mono)">${FinanceMath.eur(cuotasFin)}</span></div>
                <div style="display:flex;justify-content:space-between;font-size:12px;border-top:1px solid var(--border);padding-top:4px;margin-top:2px">
                  <span style="color:var(--text3)">Diferencia</span>
                  <span style="font-family:var(--font-mono);font-weight:700;color:${cuotasColor}">${cuotasDelta<=0?'':'+'}${FinanceMath.eur(cuotasDelta)}</span>
                </div>
              </div>
            </div>`;
            })()}
            <!-- Ahorro intereses -->
            <div style="background:var(--bg3);border-radius:var(--radius);padding:12px;border:1px solid var(--border)">
              <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Ahorro de intereses</div>
              ${ahorroIntereses > 0.01 ? `
              <div style="display:flex;flex-direction:column;gap:4px">
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Total periodo</span><span style="font-family:var(--font-mono);font-weight:700;color:var(--accent)">+${FinanceMath.eur(ahorroIntereses)}</span></div>
                <div style="display:flex;justify-content:space-between;font-size:12px"><span style="color:var(--text3)">Mensual medio</span><span style="font-family:var(--font-mono);color:var(--accent)">+${FinanceMath.eur(ahorroInteresesMes)}</span></div>
              </div>` : `<div style="font-size:12px;color:var(--text3)">Sin amortizaciones extraordinarias en el periodo.</div>`}
            </div>
          </div>
          ${loansFinEnPeriodo.length > 0 ? `
          <div style="border-top:1px solid var(--border);padding-top:12px">
            <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Préstamos que finalizan en el periodo</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${loansFinEnPeriodo.map(({loan,fechaFin})=>`
              <div style="display:flex;justify-content:space-between;align-items:center;background:var(--accent-dim);border:1px solid rgba(var(--accent-rgb),0.2);border-radius:var(--radius);padding:8px 12px;flex-wrap:wrap;gap:6px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:16px">🏁</span>
                  <span style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--accent)">${loan.nombre}</span>
                </div>
                <span style="font-size:11px;color:var(--text2)">Última cuota: <strong>${fechaFin}</strong></span>
              </div>`).join('')}
            </div>
          </div>` : ''}
        </div>`;
      })() : ''}
      ${_selectorMesPeriodo(`(${mesActualLabel})`, `(${config.dashboardStart} → ${config.dashboardEnd})`)}
      ${_seccionPrestamosPeriodo(dashScope === 'mes' ? prestamosEsteMes : prestamosPeriodo)}
      </div><!-- /panel prestamos -->

      <div data-dash-tab-panel="personas" style="${dashTab==='personas'?'':'display:none'}">
      <!-- Consumo y gasto por persona -->
      ${personasActivas.length < 2 ? `<div class="card mb-14" style="padding:16px;color:var(--text3);font-size:13px">Añade una segunda persona activa (icono de personas en el menú lateral) para ver aquí el reparto de consumo y gasto.</div>` : (() => {
        const maxRef = Math.max(1, ...agregadoPersonas.map(p => Math.max(p.pagoMes, p.consumoMes, p.ingresosMes)));
        const barra = (val, color) => `<div style="flex:1;background:var(--bg3);border-radius:4px;height:8px;overflow:hidden"><div style="width:${Math.min(100, val/maxRef*100)}%;height:100%;background:${color}"></div></div>`;
        const filaTotales = (label, mes, periodo, media) =>
          `<div style="display:grid;grid-template-columns:56px 1fr 1fr 1fr;gap:6px;font-size:11px;align-items:baseline">
            <span style="color:var(--text3)">${label}</span>
            <span style="font-family:var(--font-mono);text-align:right">${FinanceMath.eur(mes)}</span>
            <span style="font-family:var(--font-mono);text-align:right">${FinanceMath.eur(periodo)}</span>
            <span style="font-family:var(--font-mono);text-align:right;color:var(--text3)">${FinanceMath.eur(media)}</span>
          </div>`;
        return `<div class="card mb-14">
        <div class="card-title mb-12">Consumo y gasto por persona</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${agregadoPersonas.map(p => `<div style="padding:10px 12px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border)">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
              <span style="width:10px;height:10px;border-radius:50%;background:${p.color||'#6366f1'};flex-shrink:0"></span>
              <span style="font-weight:600;font-size:13px">${p.nombre}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:5px;font-size:11px;margin-bottom:8px">
              <div style="display:flex;align-items:center;gap:8px"><span style="width:56px;color:var(--text3)">Paga</span>${barra(p.pagoMes,'var(--red)')}<span style="font-family:var(--font-mono);width:70px;text-align:right">${FinanceMath.eur(p.pagoMes)}</span></div>
              <div style="display:flex;align-items:center;gap:8px"><span style="width:56px;color:var(--text3)">Consume</span>${barra(p.consumoMes,'var(--yellow)')}<span style="font-family:var(--font-mono);width:70px;text-align:right">${FinanceMath.eur(p.consumoMes)}</span></div>
              <div style="display:flex;align-items:center;gap:8px"><span style="width:56px;color:var(--text3)">Ingresa</span>${barra(p.ingresosMes,'var(--accent)')}<span style="font-family:var(--font-mono);width:70px;text-align:right">${FinanceMath.eur(p.ingresosMes)}</span></div>
            </div>
            <div style="border-top:1px solid var(--border);padding-top:6px;display:flex;flex-direction:column;gap:3px">
              <div style="display:grid;grid-template-columns:56px 1fr 1fr 1fr;gap:6px;font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:0.4px">
                <span></span><span style="text-align:right">Este mes</span><span style="text-align:right">Periodo</span><span style="text-align:right">Media/mes</span>
              </div>
              ${filaTotales('Paga', p.pagoEsteMes, p.pagoPeriodo, p.pagoMes)}
              ${filaTotales('Consume', p.consumoEsteMes, p.consumoPeriodo, p.consumoMes)}
              ${filaTotales('Ingresa', p.ingresosEsteMes, p.ingresosPeriodo, p.ingresosMes)}
            </div>
          </div>`).join('')}
        </div>
      </div>`;
      })()}
      </div><!-- /panel personas -->

      <div data-dash-tab-panel="analisis" style="${dashTab==='analisis'?'':'display:none'}">
      <!-- ── Análisis por etiquetas (colapsable) ────────────────────────────── -->
      <div class="card mb-14" style="padding:12px 16px">
        <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer" onclick="DashboardModule.toggleAnalisis()">
          <span class="card-title" style="margin:0">Análisis por etiquetas</span>
          <button class="btn-secondary btn-sm" style="pointer-events:none">${config.analisisCollapsed?'▸ Mostrar':'▾ Ocultar'}</button>
        </div>
      </div>
      ${config.analisisCollapsed ? '' : `

      <!-- Charts row 2 -->
      <div class="grid-2 mb-14">
        <div class="card">
          <div class="card-title">Ingresos vs Gastos por categoría (mensual)</div>
          <div class="chart-wrap-lg"><canvas id="chart-breakdown-mensual"></canvas></div>
        </div>
        <div class="card" data-feature="graficos-etiquetas">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <div class="card-title" style="margin:0">Gastos por etiqueta</div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <div class="period-selector">
                <button class="period-btn ${tagGroupsMode==='desglosado'?'active':''}" data-toggle="tagGroupsMode" data-valor="desglosado" onclick="DashboardModule.setTagGroupsMode('desglosado')" title="Muestra cada etiqueta de forma independiente">Desglosado</button>
                <button class="period-btn ${tagGroupsMode==='porgrupos'?'active':''}" data-toggle="tagGroupsMode" data-valor="porgrupos" onclick="DashboardModule.setTagGroupsMode('porgrupos')" title="Agrupa los gastos bajo su etiqueta de grupo">Por grupos</button>
              </div>
              <button class="btn-secondary btn-sm" onclick="DashboardModule.toggleGruposPanel()" title="Configurar qué etiquetas actúan como grupos">⚙ Grupos</button>
            </div>
          </div>
          <div id="dash-grupos-panel" style="display:none;margin-bottom:10px;padding:10px;background:var(--bg3);border-radius:var(--radius);border:1px solid var(--border2)">
            <div style="font-size:11px;color:var(--text3);margin-bottom:8px">Marca una etiqueta como <strong style="color:var(--text2)">grupo</strong>: en modo "Por grupos" los gastos que tengan esa etiqueta junto a otras se mostrarán solo bajo el grupo.</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              ${allTags.map(t=>`<span class="tag ${grupoTags.has(t)?'active':''}" onclick="DashboardModule.toggleTagGrupo('${t}')" style="cursor:pointer" title="${grupoTags.has(t)?'Quitar como grupo':'Marcar como grupo'}">${t}${grupoTags.has(t)?' <span style="font-size:9px;opacity:.8">GRUPO</span>':''}</span>`).join('')}
            </div>
          </div>
          <div class="tag-list mb-8">${allTags.map(t=>`<span class="tag ${activeTags.has(t)?'active':''}" onclick="DashboardModule.toggleTag('${t}')" title="${grupoTags.has(t)?'Etiqueta de grupo':''}">${t}${grupoTags.has(t)?'&nbsp;<span style="font-size:9px;opacity:.6">●</span>':''}</span>`).join('')}</div>
          <div class="chart-wrap"><canvas id="chart-gastos-tags"></canvas></div>
        </div>
      </div>
      <!-- Charts row 3 -->
      <div class="grid-2 mb-14">
        <div class="card" data-feature="graficos-etiquetas">
          <div class="card-title">Media mensual de gastos por etiqueta <span id="media-mensual-modo" style="font-size:11px;color:var(--text3);font-weight:400">(${tagGroupsMode==='porgrupos'?'por grupos':'desglosado'})</span></div>
          <div class="chart-wrap"><canvas id="chart-media-mensual"></canvas></div>
        </div>
        <div class="card">
          <div class="card-title mb-8">Gasto e ingreso por persona <span style="font-size:11px;color:var(--text3);font-weight:400">(impacto en el proyecto, periodo)</span></div>
          ${personasActivas.length < 2 ? `<div style="font-size:12px;color:var(--text3);padding:20px 0">Añade una segunda persona activa para ver este desglose.</div>` : (() => {
            const totalConsumo  = agregadoPersonas.reduce((s,p) => s + Math.max(0,p.consumoPeriodo), 0) || 0.01;
            const totalIngresos = agregadoPersonas.reduce((s,p) => s + Math.max(0,p.ingresosPeriodo), 0) || 0.01;
            const legendRow = (p) =>
              `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px">
                <span style="display:flex;align-items:center;gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:${p.color||'#6366f1'};display:inline-block;flex-shrink:0"></span><span style="color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100px" title="${p.nombre}">${p.nombre}</span></span>
                <span style="font-family:var(--font-mono);flex-shrink:0;font-size:11px">${(Math.max(0,p.consumoPeriodo)/totalConsumo*100).toFixed(0)}% gasto · ${(Math.max(0,p.ingresosPeriodo)/totalIngresos*100).toFixed(0)}% ingreso</span>
              </div>`;
            return `
            <div class="chart-expense-donut-wrap">
              <div class="donut-canvas"><canvas id="chart-personas-donut"></canvas></div>
              <div style="flex:1;min-width:150px;display:flex;flex-direction:column;gap:6px">
                ${agregadoPersonas.map(legendRow).join('')}
                <div style="font-size:10px;color:var(--text3);margin-top:2px">Gasto: por quién lo consume, no quién lo paga.</div>
              </div>
            </div>`;
          })()}
        </div>
      </div>


      `}
      </div><!-- /panel analisis -->
`;

    // Pass computed metrics to chart functions
    const _metricasGraficos = { loans, expenses, config, numMeses, extracto, tagCategorias };
    const _donutMetrics = { gastosBasicosMediaMes, gastosDeseoMediaMes, gastosMediaMes, cuotasMediaMes, ingresosMediaMes, amortizacionesMediaMes, tagPromoMediaMes: _tagPromoMediaMes };
    // Breakdown "otros gastos" por tag (media mensual del periodo), excluding promoted tags
    const _otrosTagMap = {};
    evSinTransf.filter(e => e.tipo === 'gasto' && e.sourceType === 'expense').forEach(e => {
      const ex = expenses.find(ex => ex._id === e.sourceId);
      if (!ex || ex.basico) return;
      if (_tagPromocionada(e.sourceId)) return; // already a promoted category
      const cat = (ex.tags && ex.tags.length > 0) ? ex.tags[0] : (ex.concepto || 'Sin categoría');
      _otrosTagMap[cat] = (_otrosTagMap[cat] || 0) + Math.abs(e.cuantia);
    });
    const _otrosTagData = Object.entries(_otrosTagMap)
      .map(([label, total]) => ({ label, value: total / numMeses }))
      .sort((a, b) => b.value - a.value);
    // Al día aquí y no dentro del temporizador de las gráficas: el HTML y todos
    // los cálculos ya están hechos, y solo queda pintar. Marcarlo dentro del
    // temporizador dejaba una ventana de 60 ms en la que dos navegaciones
    // seguidas recalculaban dos veces el cuadro de mando entero.
    _yaPintado = true;
    _marcaCambios()?.alDia();

    _chartTimer = setTimeout(()=>{
      _chartTimer = null;
      _registrarModoPorFecha();
      _respetarMenosMovimiento();
      // Cada gráfica va aislada: un fallo en una no puede dejar sin pintar a las
      // que vienen detrás, que es justo lo que pasó con `_tagMapConGrupos`.
      const _graficas = [
        ['saldo',      () => renderChartSaldo(extracto, extractoCanonico, extractoSinCorregir)],
        ['tags',       () => renderChartTags(extracto, activeTags, grupoTags, tagGroupsMode)],
        ['breakdown',  () => renderChartBreakdown(_metricasGraficos)],
        ['gastos',     () => renderChartExpenseDonut(_donutMetrics)],
        ['otros',      () => renderChartOtrosDonut(_otrosTagData)],
        ['saldos',     () => renderChartSaldosDonut(accounts.filter(a => a.activo && !a.simulacion))],
        ['personas',   () => renderChartPersonasDonut(agregadoPersonas)],
      ];
      _graficasPendientes = new Set();
      for (const [nombre, pintar] of _graficas) _pintarGrafica(nombre, pintar);
      _ultimasGraficas = _graficas;
      _ultimoExpensesFiltrados = expenses;
      _ultimaActualizacion = new Date();
      _pintarSelloActualizacion();
    }, 60);
  }

  function renderChartSaldo(extracto, extractoCanonico, extractoSinCorregir = null) {
    const ctx=document.getElementById('chart-saldo'); if(!ctx)return;
    _pintarNotaCorreccion(extracto);
    _quitarAvisoGrafica(ctx);
    // Las velas son un modo más de esta gráfica (si su funcionalidad está
    // activa; si no, se vuelve a la vista total).
    if (chartMode === 'velas' && !_velasActivas()) chartMode = 'summed';
    if (chartMode === 'velas') return renderChartVelas(extracto, ctx);
    const config = State.get('config');
    const expenses = State.get('expenses');
    const loans = State.get('loans');
    const accounts = State.get('accounts');
    const nominas = State.get('nominas') || [];
    const SCN_COLORS = ['#a855f7','#fb923c','#f472b6','#60a5fa','#34d399','#facc15'];

    // Convert extracto to {x: timestamp, y: saldo} for time axis (summed total)
    const saldoXY = _ultimoPorDia(extracto.map(e=>({ x: new Date(e.fecha+'T00:00:00').getTime(), y: e.saldoAcum })));

    // Saldo de cada cuenta en cada evento, con las mismas reglas que la línea
    // total (ancla en el saldo real y, si está activo, corregido con el saldo
    // real cada mes): FinanceMath.saldosPorCuentaAnclados.
    const ACC_COLORS = ['#2ee6a8','#a855f7','#fb923c','#f472b6','#60a5fa','#34d399','#facc15','#f87171','#e879f9','#22d3ee'];
    const selectedAccs = accounts.filter(a => a.activo && (filtroAccounts.length === 0 || filtroAccounts.includes(a._id)));
    const perAccXY = FinanceMath.saldosPorCuentaAnclados(extracto, selectedAccs, config)
      .map(pt => ({ x: new Date(pt.fecha+'T00:00:00').getTime(), saldos: pt.saldos }));
    // Un punto por día (el último), igual que la línea total: ver _ultimoPorDia.
    const perAccDia = _ultimoPorDia(perAccXY).map(pt => ({ ts: pt.x, saldos: pt.saldos }));

    // Sort accounts by area under curve for stacked modes.
    const _auc = acc => perAccDia.reduce((s, pt) => s + Math.max(0, pt.saldos[acc._id] ?? 0), 0);
    if (chartMode === 'stacked') selectedAccs.sort((a, b) => _auc(b) - _auc(a));       // largest at bottom
    if (chartMode === 'stacked-rev') selectedAccs.sort((a, b) => _auc(a) - _auc(b));   // smallest at bottom

    const isStacked = chartMode === 'stacked' || chartMode === 'stacked-rev';

    // Historial scatter — LOCF por cuenta: para cada fecha en cualquier cuenta,
    // suma el saldo más reciente de CADA cuenta hasta esa fecha.
    //
    // En «∑ Total» es UNA serie sumada; en «∥ Líneas» y en los apilados, una
    // por cuenta y del mismo color que su línea o su banda: un total real al
    // lado de líneas por cuenta no se puede comparar con ninguna de ellas.
    const histDatasets = [];
    if (config.showHistorico && chartMode !== 'summed') {
      const enVentana = (f) => f >= config.dashboardStart && f <= config.dashboardEnd;
      selectedAccs.forEach((acc, idx) => {
        const fechas = new Set();
        if (acc.fechaInicialSaldo) fechas.add(acc.fechaInicialSaldo);
        for (const h of (acc.historicoSaldos || [])) fechas.add(h.fecha);
        const pts = [...fechas].filter(enVentana).sort().map(fecha => {
          const propio = FinanceMath.saldoEnFecha(acc, fecha);
          // Apilado: el punto se pinta sobre el borde de SU banda (suma de las
          // cuentas de debajo más la suya, como las bandas estimadas); el
          // tooltip enseña el saldo propio, que va en `propio`.
          const y = isStacked
            ? selectedAccs.slice(0, idx + 1).reduce((s, a) => s + FinanceMath.saldoEnFecha(a, fecha), 0)
            : propio;
          return { x: new Date(fecha+'T00:00:00').getTime(), y, propio };
        });
        if (pts.length === 0) return;
        const hex = ACC_COLORS[idx % ACC_COLORS.length];
        histDatasets.push({
          label: `Real · ${acc.nombre}`,
          data: pts,
          type: 'scatter',
          backgroundColor: hex,
          borderColor: hex,
          pointStyle: 'rectRot',
          pointRadius: 4,
          pointHoverRadius: 6,
          showLine: pts.length > 1,
          borderWidth: 1.2,
          borderDash: [4,3],
          tension: 0,
          order: 0
        });
      });
    }
    if (config.showHistorico && chartMode === 'summed') {
      // Mismo predicado que el extracto (activa + filtrada). Sin el `activo` se
      // colaban cuentas cerradas en la serie real y no cuadraba con la estimada.
      const visibles = accounts.filter(a =>
        a.activo && (filtroAccounts.length === 0 || filtroAccounts.includes(a._id))
      );
      // Fechas en las que hay dato real de alguna cuenta. El VALOR de cada fecha
      // lo da FinanceMath.saldoEnFecha, el mismo que usa el motor para anclar la
      // simulación: si esta serie usara su propia regla, la línea real y la
      // estimada podrían no cuadrar aunque las dos estuvieran «bien».
      const allDates = new Set();
      for (const acc of visibles) {
        if (acc.fechaInicialSaldo) allDates.add(acc.fechaInicialSaldo);
        for (const h of (acc.historicoSaldos || [])) allDates.add(h.fecha);
      }
      // Solo se dibuja lo que cae DENTRO de la ventana del periodo. Los puntos
      // anteriores siguen contando para el valor (el saldo de una fecha es el
      // último punto conocido hasta ella), pero no se pintan: si no, al acotar
      // el periodo la serie real seguía enseñando todo el histórico y no cuadraba
      // con la estimada, que sí empieza en `dashboardStart`. Antes pasaba
      // desapercibido porque el histórico tenía cuatro puntos sueltos; con la
      // curva semanal salta a la vista.
      const enVentana = (f) => f >= config.dashboardStart && f <= config.dashboardEnd;
      const byFecha = {};
      for (const fecha of [...allDates].filter(enVentana).sort()) {
        byFecha[fecha] = visibles.reduce((s, acc) => s + FinanceMath.saldoEnFecha(acc, fecha), 0);
      }
      const pts = Object.entries(byFecha)
        .sort(([a],[b]) => a.localeCompare(b))
        .map(([fecha, saldo]) => ({ x: new Date(fecha+'T00:00:00').getTime(), y: saldo }));
      if (pts.length > 0) {
        const label = filtroAccounts.length === 0
          ? 'Histórico (todas las cuentas)'
          : 'Histórico (' + visibles.map(a=>a.nombre).join(', ') + ')';
        histDatasets.push({
          label,
          data: pts,
          type: 'scatter',
          backgroundColor: '#ffb020',
          borderColor: '#ffb020',
          pointRadius: 3,
          pointHoverRadius: 6,
          showLine: pts.length > 1,
          borderWidth: 1.5,
          borderDash: [4,3],
          tension: 0.2,
          order: 0
        });
      }
    }

    // Per-account running saldo for margen crossing detection
    const margenesSeguridad = (config.margenesSeguridad || []).filter(m => m.activo !== false);
    // Para los cruces de márgenes por cuenta: el mismo saldo por cuenta que las líneas.
    const saldosPorCuenta = FinanceMath.saldosPorCuentaAnclados(extracto, selectedAccs, config);

    // Margen threshold lines — one per active margen
    const MARGEN_COLORS = ['rgba(251,146,60,0.8)','rgba(244,114,182,0.8)','rgba(167,139,250,0.8)','rgba(52,211,153,0.8)','rgba(96,165,250,0.8)','rgba(250,204,21,0.8)'];
    const margenDatasets = margenesSeguridad.map((mg, idx) => {
      const color = MARGEN_COLORS[idx % MARGEN_COLORS.length];
      const data = saldoXY.map(({x}) => ({ x, y: FinanceMath.calcMargenEnFecha(mg, expenses, config, loans, _fechaLocal(new Date(x))) }));
      const valorHoy = FinanceMath.calcMargenEnFecha(mg, expenses, config, loans, _fechaLocal(new Date()));
      return { label: `${mg.nombre} — ${FinanceMath.eur(valorHoy)}`, data, borderColor: color, backgroundColor: 'transparent', borderWidth: 1.5, borderDash: [3,3], pointRadius: 0, tension: 0, fill: false, order: 4 };
    });

    // Critical point vertical lines (saldo negativo + márgenes)
    // Extremos verticales de las rayas de puntos críticos y de hitos. En escala
    // logarítmica no hay 0 ni negativos: la raya va entre el menor y el mayor
    // saldo POSITIVO, con un margen multiplicativo en vez de sumado.
    const _extremosRaya = (fraccion) => {
      const yVals = saldoXY.map(p => p.y);
      if (escalaLog) {
        const pos = yVals.filter(v => v > 0);
        if (pos.length === 0) return null;
        return [Math.min(...pos) / (1 + fraccion * 4), Math.max(...pos) * (1 + fraccion * 4)];
      }
      const yMin = Math.min(...yVals), yMax = Math.max(...yVals);
      const span = Math.max(Math.abs(yMax - yMin) * fraccion, fraccion > 0.05 ? 1 : 0);
      return [yMin - span, yMax + span];
    };
    const alertasChart = FinanceMath.detectarPuntosCriticos(extracto, 0);
    const alertasMargenes = FinanceMath.detectarCrucesMargenes(margenesSeguridad, extracto, saldosPorCuenta, expenses, config, loans);
    const todasAlertas = [...alertasChart, ...alertasMargenes];
    const rangoCritico = _extremosRaya(0.05);
    const criticoDatasets = (config.showCriticos !== false && rangoCritico) ? todasAlertas.map(alerta => {
      const ts = new Date(alerta.fecha+'T00:00:00').getTime();
      const color = alerta.tipo==='saldo_negativo' ? 'rgba(255,77,109,0.6)' :
                    alerta.tipo==='bajo_colchon'    ? 'rgba(255,209,102,0.5)' :
                    alerta.tipo==='bajo_margen'     ? 'rgba(251,146,60,0.6)' : 'rgba(46,230,168,0.4)';
      return { label:alerta.mensaje, data:[{x:ts,y:rangoCritico[0]},{x:ts,y:rangoCritico[1]}],
        borderColor:color, backgroundColor:color, borderWidth:1.5, borderDash:[4,4],
        pointRadius:[6,0], pointStyle:['crossRot',false], showLine:true, tension:0, fill:false, order:3 };
    }) : [];

    // Stacked area: pass CUMULATIVE values per dataset so the y-axis stays
    // unstacked (decorative overlays — limits, flags, historical — render at
    // their true y values). fill:'-1' draws each band between adjacent lines.
    const stackedDatasets = selectedAccs.map((acc, idx) => {
      const hex = ACC_COLORS[idx % ACC_COLORS.length];
      return {
        label: acc.nombre,
        data: perAccDia.map(pt => ({
          x: pt.ts,
          y: selectedAccs.slice(0, idx + 1).reduce((s, a) => s + (pt.saldos[a._id] ?? 0), 0),
        })),
        borderColor: hex,
        backgroundColor: hex + '40',
        fill: idx === 0 ? 'origin' : '-1',
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 1.5,
        pointHitRadius: 20,
        order: 6 + idx,
      };
    });

    // Independent lines: one dataset per account, raw (non-cumulative) values, no fill.
    const linesDatasets = selectedAccs.map((acc, idx) => {
      const hex = ACC_COLORS[idx % ACC_COLORS.length];
      return {
        label: acc.nombre,
        data: perAccDia.map(pt => ({ x: pt.ts, y: pt.saldos[acc._id] ?? 0 })),
        borderColor: hex,
        backgroundColor: hex + '22',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 1.5,
        pointHitRadius: 20,
        order: 6 + idx,
      };
    });

    const datasets = [
      ...(isStacked
        ? stackedDatasets
        : chartMode === 'lines'
          ? linesDatasets
          : [{ label:'Saldo estimado', data:saldoXY, borderColor:colorTema('accent'), backgroundColor:rgbaTema('accent-rgb', 0.07),
               fill:true, tension:0, stepped:'after', pointRadius:0, borderWidth:2, pointHitRadius:20, order:5 }]
      ),
    ];
    datasets.push(...histDatasets);

    // Banda de confianza: cuánto puede desviarse la proyección, medido contra el
    // saldo real (src/engine/precision-saldo.ts; la forma de la banda, en
    // src/accounting/confianza.ts). Solo en modo suma: en apilado o por líneas
    // no hay UNA proyección que envolver.
    //
    // Si no hay al menos tres meses de datos reales no se pinta nada, a
    // propósito: una banda inventada da falsa sensación de rigor justo en la
    // pantalla donde se decide.
    if (chartMode === 'summed' && config.showBanda !== false) {
      const _acc = window.FinanceApp?.accounting;
      if (_acc?.bandaDeConfianza && _precisionSaldo) {
        try {
          const variabilidad = _precisionSaldo.variabilidad;
          // Con sigma 0 la banda existe pero tiene ancho cero: serían dos rayas
          // encima de la línea y dos entradas más en la leyenda para no decir
          // nada. El rótulo de debajo del gráfico sí explica ese caso.
          const banda = variabilidad.sigmaMensual > 0
            ? _acc.bandaDeConfianza(extracto, variabilidad, { desde: _fechaLocal(new Date()) })
            : [];
          if (banda.length > 0) {
            const ts = p => new Date(p.fecha + 'T00:00:00').getTime();
            // El relleno va del techo al suelo: `fill:'+1'` apunta al dataset
            // siguiente, que es el suelo, y solo pinta el hueco entre ambos.
            // Ámbar y no verde: la línea del saldo ya lleva su propio relleno
            // verde hasta el eje, y una banda verde encima se confunde con él
            // justo donde tiene que distinguirse. El ámbar es además el color
            // con el que el resto de la aplicación marca «ojo con esto».
            datasets.push({
              label: 'Margen de error (arriba)',
              data: banda.map(p => ({ x: ts(p), y: p.arriba })),
              borderColor: 'rgba(255,176,32,0.45)', backgroundColor: 'rgba(255,176,32,0.13)',
              borderWidth: 1, borderDash: [3,3], pointRadius: 0, pointHitRadius: 0,
              // En escalones, como la línea del saldo: suavizada en curva, en
              // cada bajada brusca llegaba tarde y el saldo parecía salirse.
              fill: '+1', tension: 0, stepped: 'after', order: 9,
            });
            datasets.push({
              label: 'Margen de error (abajo)',
              data: banda.map(p => ({ x: ts(p), y: p.abajo })),
              borderColor: 'rgba(255,176,32,0.45)', backgroundColor: 'transparent',
              borderWidth: 1, borderDash: [3,3], pointRadius: 0, pointHitRadius: 0,
              fill: false, tension: 0, stepped: 'after', order: 10,
            });
          }
        } catch (e) {
          console.warn('[dashboard] no se pudo calcular la banda de confianza:', e.message);
        }
      }
    }

    // Previsión corregida con saldo real: la línea sin corregir, atenuada, y un
    // punto en cada corrección (el salto entre lo previsto y el saldo real).
    const correcciones = extracto.filter(e => e.sourceType === 'ajuste-saldo-real' && Math.abs(e.delta) >= 0.005);
    if (chartMode === 'summed' && extractoSinCorregir && extractoSinCorregir.length > 0) {
      datasets.push({
        label: 'Estimación desde el inicio (sin corregir)',
        data: _ultimoPorDia(extractoSinCorregir.map(e => ({ x: new Date(e.fecha+'T00:00:00').getTime(), y: e.saldoAcum }))),
        borderColor: 'rgba(201,211,227,0.45)', backgroundColor: 'transparent',
        borderWidth: 1.5, borderDash: [6,4], pointRadius: 0, pointHitRadius: 20,
        fill: false, tension: 0, stepped: 'after', order: 6,
      });
    }
    if (chartMode === 'summed' && correcciones.length > 0) {
      datasets.push({
        label: 'Corrección con saldo real',
        data: correcciones.map(e => ({ x: new Date(e.fecha+'T00:00:00').getTime(), y: e.saldoAcum, ajuste: e })),
        type: 'scatter', showLine: false,
        backgroundColor: correcciones.map(e => e.delta >= 0 ? '#2ee6a8' : '#ff6b6b'),
        borderColor: colorTema('ink-800'), borderWidth: 1.5, pointRadius: 5, pointHoverRadius: 7, pointStyle: 'rectRot',
        order: 1,
      });
    }

    // Suma acumulada de las correcciones: deja ver los «huecos» de la
    // previsión. Si va bajando mes a mes, se va más dinero del previsto de
    // forma sistemática (algo sin apuntar); si sube, entra más de lo que se
    // prevé. Eje propio a la derecha (son cientos de euros, no miles).
    // Solo con varias correcciones (por ciclos). Con la corrección única en el
    // último saldo real, su total ya lo dice «Diferencia total» bajo la gráfica.
    const correccionesPeriodo = correcciones.filter(e => !e.correccionUnica && e.fecha >= config.dashboardStart && e.fecha <= config.dashboardEnd);
    let acumuladoCorrecciones = null;
    if (chartMode === 'summed' && correccionesPeriodo.length > 0) {
      let suma = 0;
      acumuladoCorrecciones = correccionesPeriodo.map((e, i) => {
        suma = Math.round((suma + e.delta) * 100) / 100;
        return { x: new Date(e.fecha+'T00:00:00').getTime(), y: suma, acumuladoCorrecciones: { suma, n: i + 1 } };
      });
      datasets.push({
        label: 'Correcciones acumuladas',
        data: acumuladoCorrecciones,
        yAxisID: 'y2',
        borderColor: colorTema('violet'), backgroundColor: colorTema('violet'),
        borderWidth: 2, borderDash: [2, 3], pointRadius: 2.5, pointHoverRadius: 5, pointHitRadius: 12,
        fill: false, tension: 0, stepped: 'after', order: 0,
      });
    }
    _pintarResumenCorrecciones(chartMode === 'summed' ? correccionesPeriodo : []);

    // Línea canónica: el saldo SIN nada de lo marcado como simulación. Va
    // atenuada y por detrás, como referencia contra la que comparar; la línea
    // gruesa sigue siendo la que incluye las simulaciones, que es la que
    // responde a "¿qué pasa si mantengo esto?".
    if (extractoCanonico && extractoCanonico.length > 0) {
      datasets.push({
        label: 'Saldo canónico (sin simulaciones)',
        data: _ultimoPorDia(extractoCanonico.map(e => ({ x: new Date(e.fecha+'T00:00:00').getTime(), y: e.saldoAcum }))),
        borderColor: rgbaTema('accent-rgb', 0.32),
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderDash: [5,4],
        pointRadius: 0,
        pointHitRadius: 20,
        fill: false,
        tension: 0,
        stepped: 'after',
        order: 7,
      });
    }

    margenDatasets.forEach(d => datasets.push(d));

    // Fondos bloqueados en pensiones — línea horizontal por fecha de desbloqueo progresivo
    const pensionesActivas = accounts.filter(a => a.activo && a.esFondoPension);
    if (pensionesActivas.length > 0) {
      // Proyectar saldo bloqueado mes a mes en el horizonte
      const bloqPts = [];
      const dSb = new Date(config.dashboardStart+'T00:00:00');
      const dEb = new Date(config.dashboardEnd+'T00:00:00');
      let _db = new Date(dSb.getFullYear(), dSb.getMonth(), 1);
      while (_db <= dEb) {
        const fechaSim = _fechaLocal(_db);
        const ts = _db.getTime();
        // Calcular fondos bloqueados en esa fecha simulando el estado del fondo
        let totalBloq = 0;
        for (const acc of pensionesActivas) {
          const bloqueo = acc.bloqueoMeses || 120;
          const fechaLim = _fechaLocal(new Date(_db.getFullYear(), _db.getMonth() - bloqueo, _db.getDate()));
          const apBlq = (acc.aportaciones||[]).filter(ap => ap.fecha > fechaLim).reduce((s,ap)=>s+ap.cantidad,0);
          totalBloq += apBlq;
        }
        if (totalBloq > 0) bloqPts.push({ x: ts, y: totalBloq });
        _db = new Date(_db.getFullYear(), _db.getMonth()+1, 1);
      }
      if (bloqPts.length > 0) {
        datasets.push({
          label: '🔒 Fondos bloqueados (pensión)',
          data: bloqPts,
          borderColor: 'rgba(255,209,102,0.8)',
          backgroundColor: 'rgba(255,209,102,0.08)',
          fill: false,
          tension: 0.2,
          pointRadius: 0,
          borderWidth: 2,
          borderDash: [6, 4],
          order: 4,
        });
      }
    }

    datasets.push(...criticoDatasets);

    // Hitos de préstamos: línea vertical en la fecha de última cuota/amortización total
    // Fin de cada préstamo: una bandera 🏁 sobre la propia línea del saldo, el
    // día en que se paga la última cuota. Antes era una raya vertical de arriba
    // abajo, y se confundía con la marca de «hoy»; así se lee como un hito de
    // la curva. Todos los préstamos van en una sola serie (una entrada en la
    // leyenda) y el tooltip dice cuál termina y cuánto deja de cobrarse al mes.
    const loansConFin = loans.filter(l => l.activo && !l.simulacion && l.mostrarFechaFinEnDashboard !== false);
    const finPrestamos = [];
    for (const l of loansConFin) {
      const { fechaFin, tabla } = FinanceMath.resumenPrestamo(l);
      if (!fechaFin || fechaFin < config.dashboardStart || fechaFin > config.dashboardEnd) continue;
      const ts = new Date(fechaFin + 'T00:00:00').getTime();
      // En la vista por líneas, sobre la línea de la cuenta del préstamo; si
      // no, sobre el total (que en apilado es el borde de arriba).
      const enCuenta = chartMode === 'lines' && l.cuenta ? perAccDia : null;
      const serie = enCuenta ? enCuenta.map(pt => ({ x: pt.ts, y: pt.saldos[l.cuenta] })) : saldoXY;
      const anterior = serie.filter(pt => pt.x <= ts && typeof pt.y === 'number').pop() ?? serie[0];
      if (!anterior) continue;
      const cuotas = (tabla || []).filter(r => !r.esAmortizacion);
      const cuota = (cuotas.length > 1 ? cuotas[cuotas.length - 2] : cuotas[0])?.cuota ?? 0;
      finPrestamos.push({ x: ts, y: anterior.y, finPrestamo: { nombre: l.nombre, fecha: fechaFin, cuota } });
    }
    if (finPrestamos.length > 0) {
      datasets.push({
        label: '🏁 Fin de préstamo',
        data: finPrestamos,
        type: 'scatter',
        showLine: false,
        pointStyle: _iconoBandera(),
        pointRadius: 10,
        pointHoverRadius: 12,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        order: 0,
      });
    }

    // La escala logarítmica no puede dibujar 0 € ni saldos negativos (Chart.js
    // los deja como huecos). Se avisa debajo para que no parezca que faltan datos.
    const nota = document.getElementById('nota-escala-log');
    if (nota) {
      const principales = datasets.filter(d => d.order >= 5 && d.order < 9 || d.type === 'scatter');
      const hayNoPositivos = escalaLog && principales.some(d => d.data.some(p => p && typeof p.y === 'number' && p.y <= 0));
      nota.textContent = hayNoPositivos
        ? 'Escala logarítmica: los tramos con saldo de 0 € o negativo no se pueden dibujar y aparecen como huecos.'
        : '';
    }

    // Marcas del eje logarítmico: solo 1, 2 y 5 de cada potencia de diez. Con
    // todas (1, 2, 3 … 9) los importes se pisan unos a otros. Si el rango es
    // tan estrecho que de esas quedan menos de tres, se rotulan todas.
    const _es125 = v => {
      if (!(v > 0)) return false;
      const mantisa = v / Math.pow(10, Math.floor(Math.log10(v)));
      return [1, 2, 5].some(k => Math.abs(mantisa - k) < 1e-6);
    };
    const _tickY = (v, _i, ticks) => {
      if (!escalaLog) return FinanceMath.eur(v);
      if (v <= 0) return '';
      const pocas = ticks.filter(t => _es125(t.value)).length < 3;
      return pocas || _es125(v) ? FinanceMath.eur(v) : '';
    };

    // Animar miles de puntos cuesta más que pintarlos: con muchos, sin animación.
    const _puntosSaldo = datasets.reduce((s, d) => s + (d.data?.length || 0), 0);
    charts.saldo = new Chart(ctx, {
      type: 'line',
      data: { datasets },
      plugins: [_lineaHoy],
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: _puntosSaldo > 1500 ? false : { duration: 400 },
        interaction: { mode: 'porFecha', intersect: false },
        plugins: {
          legend: {
            display: isStacked || chartMode === 'lines' || histDatasets.length > 0 || (extractoSinCorregir != null) || margenDatasets.length>0 || criticoDatasets.length>0 || (extractoCanonico != null) || datasets.some(d=>d.label?.startsWith('🏁')),
            labels: { color:colorTema('text2'), font:{size:11}, boxWidth:12, filter: i => !['MC p25','MC p10','MC p75','MC p90'].includes(i.text) }
          },
          tooltip: {
            backgroundColor: colorTema('ink-800'), borderColor: rgbaTema('contrast-rgb', 0.12), borderWidth: 1,
            titleColor: colorTema('text2'), bodyColor: colorTema('text'),
            filter: item => item.dataset.label !== 'MC p25' && item.dataset.label !== 'MC p10' && item.dataset.label !== 'MC p75' && item.dataset.label !== 'MC p90',
            callbacks: {
              title: items => {
                const d = new Date(items[0].parsed.x);
                return d.toLocaleDateString('es-ES', { year:'numeric', month:'short', day:'numeric' });
              },
              // Cada serie aporta su punto más cercano en fecha, y no tienen por
              // qué caer todas en el mismo día: el histórico real se anota
              // cuando se anota. Si el punto es de otro día se dice, en vez de
              // dejar que parezca del día del título.
              afterLabel: ctx => {
                const dia = t => new Date(t).toLocaleDateString('es-ES', { year:'numeric', month:'short', day:'numeric' });
                const propio = dia(ctx.parsed.x);
                const titulo = dia(ctx.chart.tooltip?.dataPoints?.[0]?.parsed.x ?? ctx.parsed.x);
                return propio === titulo ? '' : `   ↳ dato del ${propio}`;
              },
              label: ctx => {
                const acum = ctx.raw?.acumuladoCorrecciones;
                if (acum) {
                  return ` Correcciones acumuladas: ${acum.suma >= 0 ? '+' : '−'}${FinanceMath.eur(Math.abs(acum.suma))} (${acum.n} corrección${acum.n !== 1 ? 'es' : ''})`;
                }
                const fin = ctx.raw?.finPrestamo;
                if (fin) {
                  return ` 🏁 Termina «${fin.nombre}»` + (fin.cuota > 0 ? `: deja de cobrarse ${FinanceMath.eur(fin.cuota)}/mes` : '');
                }
                const aj = ctx.raw?.ajuste;
                if (aj) {
                  const signo = aj.delta >= 0 ? '+' : '−';
                  return ` Corrección con saldo real: ${signo}${FinanceMath.eur(Math.abs(aj.delta))} (se preveían ${FinanceMath.eur(aj.saldoPrevisto)}, había ${FinanceMath.eur(aj.saldoReal)})`;
                }
                // Histórico real por cuenta: en apilado `y` es el borde de la
                // banda; el saldo de la cuenta es `propio`.
                if (ctx.raw?.propio !== undefined) return ` ${ctx.dataset.label}: ${FinanceMath.eur(ctx.raw.propio)}`;
                if (isStacked) {
                  const dsIdx = stackedDatasets.findIndex(d => d.label === ctx.dataset.label);
                  if (dsIdx >= 0) {
                    const prevY = dsIdx > 0 ? (ctx.chart.data.datasets[ctx.chart.data.datasets.indexOf(ctx.dataset) - 1]?.data[ctx.dataIndex]?.y ?? 0) : 0;
                    return ` ${ctx.dataset.label}: ${FinanceMath.eur(ctx.parsed.y - prevY)}`;
                  }
                }
                return ` ${ctx.dataset.label}: ${FinanceMath.eur(ctx.parsed.y)}`;
              },
              ...(isStacked ? {
                footer: items => {
                  const accItems = items.filter(i => stackedDatasets.some(d => d.label === i.dataset.label));
                  if (!accItems.length) return '';
                  const total = accItems[accItems.length - 1]?.parsed.y ?? 0;
                  return `Total: ${FinanceMath.eur(total)}`;
                }
              } : {})
            }
          }
        },
        scales: {
          x: {
            type: 'time',
            time: { unit: 'month', tooltipFormat: 'dd/MM/yyyy' },
            ticks: { color: colorTema('text3'), maxTicksLimit: 10 },
            grid: { color: rgbaTema('contrast-rgb', 0.07) }
          },
          y: {
            type: escalaLog ? 'logarithmic' : 'linear',
            ticks: { color: colorTema('text3'), callback: _tickY, autoSkip: !escalaLog },
            grid: { color: ctx => ctx.tick.value === 0 ? rgbaTema('contrast-rgb', 0.22) : rgbaTema('contrast-rgb', 0.07) }
          },
          ...(acumuladoCorrecciones ? {
            y2: {
              position: 'right',
              title: { display: true, text: 'Correcciones acumuladas', color: colorTema('text3'), font: { size: 11 } },
              ticks: { color: colorTema('violet'), callback: v => (v > 0 ? '+' : v < 0 ? '−' : '') + FinanceMath.eur(Math.abs(v)) },
              grid: { drawOnChartArea: false },
            },
          } : {}),
        }
      }
    });
  }

  /**
   * Bajo la gráfica: cuántas correcciones hubo en el periodo y cuánto suman.
   * Vacío si no hay corrección (o en las vistas por cuenta, donde no aplica).
   */
  function _pintarResumenCorrecciones(correcciones) {
    const caja = document.getElementById('resumen-correcciones');
    if (!caja) return;
    if (!correcciones.length) { caja.innerHTML = ''; return; }
    const suma = correcciones.reduce((s, e) => s + e.delta, 0);
    const media = suma / correcciones.length;
    const fmt = v => (v > 0.005 ? '+' : v < -0.005 ? '−' : '') + FinanceMath.eur(Math.abs(v));
    const sentido = suma < -0.005
      ? 'Negativo: se fue más dinero del previsto; si se repite, hay algún gasto sin apuntar.'
      : suma > 0.005
        ? 'Positivo: entró más (o salió menos) de lo previsto; puede haber un ingreso sin apuntar.'
        : 'Las correcciones se compensan: la previsión acierta en conjunto.';
    caja.innerHTML = `<span style="color:var(--violet)">●</span> ${correcciones.length} corrección${correcciones.length !== 1 ? 'es' : ''} con saldo real en el periodo: suman <strong style="color:var(--text)">${fmt(suma)}</strong> (${fmt(media)} de media por corrección). ${sentido}`;
  }

  /**
   * Velas del saldo por mes o por año.
   *
   * Se dibuja con barras flotantes de Chart.js (`[min, max]`), no con el plugin
   * `chartjs-chart-financial` que traía la versión retirada en 8f64dfb: aquello
   * era una dependencia más de CDN, y ya sabemos lo que pasa cuando un recurso
   * externo no llega. Dos datasets superpuestos: la mecha (mínimo→máximo, fina)
   * y el cuerpo (apertura→cierre, grueso), coloreados según suba o baje.
   */
  function renderChartVelas(extracto, ctx) {
    if (!ctx) return;
    const nota = document.querySelector('[data-velas-nota]');
    if (nota) {
      nota.textContent = velasComparar
        ? 'Vela sólida: el saldo real (los saldos que has apuntado o los calculados de tus movimientos). Contorno: lo que preveía la app desde el inicio del periodo. La línea es la diferencia al cierre: por encima de cero, acabaste con más de lo previsto; con «Corregir con saldo real», en el último saldo real se ve la diferencia total.'
        : 'Cada vela abre donde cerró la anterior. El cuerpo va de apertura a cierre —verde si el saldo sube, rojo si baja— y la mecha marca el máximo y el mínimo del periodo.';
    }
    if (velasComparar) return renderChartVelasComparadas(extracto, ctx);
    const dash = window.FinanceApp?.engine?.dashboard;
    if (!dash?.agruparOHLC) return _avisoGrafica(ctx, 'Las velas las calcula el módulo principal, que no se ha cargado.');
    const velas = dash.agruparOHLC(extracto, ventanaVelas);
    if (velas.length === 0) return _avisoGrafica(ctx, 'Sin movimientos en el período seleccionado.');

    const sube = v => v.cierre >= v.apertura;
    const VERDE = '#2ee6a8', ROJO = '#ff6b6b';
    const etiquetas = velas.map(v => v.periodo);

    charts.saldo = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: etiquetas,
        datasets: [
          {
            label: 'Recorrido',
            // La mecha: del mínimo al máximo del periodo.
            data: velas.map(v => [v.minimo, v.maximo]),
            backgroundColor: velas.map(v => (sube(v) ? VERDE : ROJO) + '55'),
            barPercentage: 0.12,
            // Mecha y cuerpo superpuestos, no uno al lado del otro.
            grouped: false,
            categoryPercentage: 0.9,
            order: 2,
          },
          {
            label: 'Apertura → cierre',
            // El cuerpo. Un periodo plano quedaría invisible como barra de
            // altura cero, así que se le da un grosor mínimo visible.
            data: velas.map(v => {
              const a = v.apertura, c = v.cierre;
              if (Math.abs(c - a) > 0.005) return [Math.min(a, c), Math.max(a, c)];
              const eps = Math.max(1, Math.abs(a) * 0.001);
              return [a - eps, a + eps];
            }),
            backgroundColor: velas.map(v => sube(v) ? VERDE : ROJO),
            barPercentage: 0.6,
            grouped: false,
            categoryPercentage: 0.9,
            order: 1,
          },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: {
          duration: 500, easing: 'easeOutQuad',
          delay: ctx => ctx.type === 'data' ? ctx.dataIndex * Math.min(90, 450 / velas.length) : 0,
        },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colorTema('ink-800'), borderColor: rgbaTema('contrast-rgb', 0.12), borderWidth: 1,
            titleColor: colorTema('text2'), bodyColor: colorTema('text'),
            // Un tooltip por vela, no uno por dataset: los dos datasets son la
            // misma vela partida en cuerpo y mecha.
            filter: item => item.datasetIndex === 0,
            callbacks: {
              title: items => items[0].label,
              label: item => {
                const v = velas[item.dataIndex];
                const signo = v.cierre - v.apertura;
                return [
                  ` Apertura: ${FinanceMath.eur(v.apertura)}`,
                  ` Cierre:   ${FinanceMath.eur(v.cierre)}`,
                  ` Máximo:   ${FinanceMath.eur(v.maximo)}`,
                  ` Mínimo:   ${FinanceMath.eur(v.minimo)}`,
                  ` Variación: ${signo >= 0 ? '+' : ''}${FinanceMath.eur(signo)}`,
                  ` ${v.eventos} movimiento${v.eventos !== 1 ? 's' : ''}`,
                ];
              },
            },
          },
        },
        scales: {
          x: { ticks: { color: colorTema('text3'), maxTicksLimit: 14 }, grid: { display: false }, stacked: false },
          y: {
            type: escalaLog ? 'logarithmic' : 'linear',
            ticks: { color: colorTema('text3'), callback: v => FinanceMath.eur(v) },
            grid: { color: c => c.tick.value === 0 ? rgbaTema('contrast-rgb', 0.22) : rgbaTema('contrast-rgb', 0.07) },
          },
        },
      },
    });
  }

  /**
   * «Real vs previsto»: por cada mes (o año) con saldos reales, la vela del
   * saldo real —sólida— sobre la vela que preveía la app —contorno—, y la
   * diferencia al cierre (real − previsto) en un eje propio. La previsión es la
   * del extracto, así que le afecta «Corregir con saldo real»: corregida, cada
   * periodo se prevé desde el último saldo real y la diferencia es el error de
   * ese periodo; sin corregir, el error se va acumulando.
   */
  function renderChartVelasComparadas(extracto, ctx) {
    const dash = window.FinanceApp?.engine?.dashboard;
    if (!dash?.agruparOHLCReal) return _avisoGrafica(ctx, 'Las velas las calcula el módulo principal, que no se ha cargado.');
    const config = State.get('config');
    const hoy = _fechaLocal(new Date());
    const cuentas = State.get('accounts').filter(a => a.activo && (filtroAccounts.length === 0 || filtroAccounts.includes(a._id)));
    // Fechas con saldo real conocido de alguna cuenta (hasta hoy). El saldo de
    // cada fecha es la suma de saldoEnFecha, la misma regla que el histórico.
    const fechas = new Set();
    for (const a of cuentas) {
      if (a.fechaInicialSaldo) fechas.add(a.fechaInicialSaldo);
      for (const h of (a.historicoSaldos || [])) fechas.add(h.fecha);
    }
    const puntos = [...fechas].filter(f => f && f <= hoy && f <= config.dashboardEnd).sort()
      .map(fecha => ({ fecha, saldo: cuentas.reduce((s, a) => s + FinanceMath.saldoEnFecha(a, fecha), 0) }));
    const clave = f => ventanaVelas === 'mes' ? f.slice(0, 7) : f.slice(0, 4);
    const desde = clave(config.dashboardStart);
    // Los puntos anteriores al periodo cuentan para la apertura de la primera vela.
    const reales = dash.agruparOHLCReal(puntos, ventanaVelas).filter(v => v.periodo >= desde);
    if (reales.length === 0) return _avisoGrafica(ctx, 'No hay saldos reales en el periodo: apúntalos en Cuentas → Histórico de saldos, o importa los movimientos del banco.');
    // Con «Corregir con saldo real», en cada corrección la previsión vuelve al
    // saldo real: comparada tal cual, cerraría siempre igual que lo real y la
    // diferencia saldría 0. Lo que interesa es lo que la app PREVEÍA antes de
    // corregir (saldoPrevisto): ese punto es el error del periodo, previsto
    // desde el último saldo real. Lo de después sigue desde lo real.
    const extractoPrevision = extracto.map(e => e.sourceType === 'ajuste-saldo-real'
      ? { ...e, delta: 0, saldoAcum: typeof e.saldoPrevisto === 'number' ? e.saldoPrevisto : e.saldoAcum }
      : e);
    const comp = dash.compararOHLC(reales, dash.agruparOHLC(extractoPrevision, ventanaVelas));

    const VERDE = '#2ee6a8', ROJO = '#ff6b6b';
    const sube = v => v.cierre >= v.apertura;
    const cuerpo = v => {
      if (Math.abs(v.cierre - v.apertura) > 0.005) return [Math.min(v.apertura, v.cierre), Math.max(v.apertura, v.cierre)];
      const eps = Math.max(1, Math.abs(v.apertura) * 0.001);
      return [v.apertura - eps, v.apertura + eps];
    };
    const signo = n => (n > 0 ? '+' : n < 0 ? '−' : '') + FinanceMath.eur(Math.abs(n));

    charts.saldo = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: comp.map(c => c.periodo),
        datasets: [
          {
            label: 'Previsto',
            data: comp.map(c => c.previsto ? cuerpo(c.previsto) : null),
            backgroundColor: rgbaTema('contrast-rgb', 0.06),
            borderColor: colorTema('text3'),
            borderWidth: 1.5, borderSkipped: false,
            barPercentage: 0.8, categoryPercentage: 0.9, grouped: false, order: 4,
          },
          {
            label: 'Real (máx.–mín.)',
            data: comp.map(c => [c.real.minimo, c.real.maximo]),
            backgroundColor: comp.map(c => (sube(c.real) ? VERDE : ROJO) + '66'),
            barPercentage: 0.08, categoryPercentage: 0.9, grouped: false, order: 3,
          },
          {
            label: 'Real',
            data: comp.map(c => cuerpo(c.real)),
            backgroundColor: comp.map(c => sube(c.real) ? VERDE : ROJO),
            barPercentage: 0.42, categoryPercentage: 0.9, grouped: false, order: 2,
          },
          {
            type: 'line',
            label: 'Real − previsto (al cierre)',
            data: comp.map(c => c.diferenciaCierre),
            yAxisID: 'y2',
            // Violeta y no el acento: con la paleta menta, el acento es el mismo
            // verde que las velas que suben y la línea se confundía con ellas.
            borderColor: colorTema('violet'), backgroundColor: colorTema('violet'),
            borderWidth: 2, pointRadius: 3.5, pointHoverRadius: 5, tension: 0, spanGaps: true, order: 1,
          },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: { duration: 450 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            display: true,
            labels: { color: colorTema('text2'), font: { size: 11 }, boxWidth: 12, filter: i => i.text !== 'Real (máx.–mín.)' },
          },
          tooltip: {
            backgroundColor: colorTema('ink-800'), borderColor: rgbaTema('contrast-rgb', 0.12), borderWidth: 1,
            titleColor: colorTema('text2'), bodyColor: colorTema('text'),
            // Un único tooltip por periodo, con todo.
            filter: item => item.datasetIndex === 2,
            callbacks: {
              title: items => items[0].label,
              label: item => {
                const c = comp[item.dataIndex];
                const r = c.real, p = c.previsto;
                const lineas = [
                  ` Real:     ${FinanceMath.eur(r.apertura)} → ${FinanceMath.eur(r.cierre)}  (máx. ${FinanceMath.eur(r.maximo)}, mín. ${FinanceMath.eur(r.minimo)})`,
                  p ? ` Previsto: ${FinanceMath.eur(p.apertura)} → ${FinanceMath.eur(p.cierre)}  (máx. ${FinanceMath.eur(p.maximo)}, mín. ${FinanceMath.eur(p.minimo)})` : ' Previsto: la previsión no cubre este periodo',
                ];
                if (c.diferenciaCierre !== null) {
                  lineas.push(` Al cierre: ${signo(c.diferenciaCierre)}${c.diferenciaPct !== null ? ` (${c.diferenciaPct >= 0 ? '+' : '−'}${Math.abs(c.diferenciaPct).toFixed(1)} %)` : ''} ${c.diferenciaCierre >= 0 ? 'más' : 'menos'} de lo previsto`);
                }
                lineas.push(` ${r.eventos} saldo${r.eventos !== 1 ? 's' : ''} real${r.eventos !== 1 ? 'es' : ''} en el periodo`);
                return lineas;
              },
            },
          },
        },
        scales: {
          x: { ticks: { color: colorTema('text3'), maxTicksLimit: 14 }, grid: { display: false }, stacked: false },
          y: {
            type: escalaLog ? 'logarithmic' : 'linear',
            ticks: { color: colorTema('text3'), callback: v => FinanceMath.eur(v) },
            grid: { color: c => c.tick.value === 0 ? rgbaTema('contrast-rgb', 0.22) : rgbaTema('contrast-rgb', 0.07) },
          },
          y2: {
            position: 'right',
            title: { display: true, text: 'Real − previsto', color: colorTema('text3'), font: { size: 11 } },
            ticks: { color: colorTema('violet'), callback: v => signo(v) },
            grid: { drawOnChartArea: false },
          },
        },
      },
    });
  }

  // Reparto del gasto por etiqueta, teniendo en cuenta los grupos de etiquetas.
  // Vivía aquí como `_tagMapConGrupos` y el commit que retiró el gráfico de velas
  // OHLC (8f64dfb, 2026-07-30) se la llevó por delante dejando las llamadas en
  // pie: desde entonces `renderChartTags` lanzaba ReferenceError y, como las seis
  // gráficas se pintan en el mismo setTimeout, tumbaba también las cuatro
  // siguientes. Ahora vive en engine/dashboard, con tests.
  function _tagMapConGrupos(extracto, grupoTags, mode) {
    const dash = window.FinanceApp?.engine?.dashboard;
    if (dash?.sumarGastosPorTag) return dash.sumarGastosPorTag(extracto, grupoTags, mode);
    return FinanceMath.sumarPorTags(extracto, 'gasto'); // sin bundle: sin agrupar
  }

  function renderChartTags(extracto, activeTags, grupoTags=new Set(), mode='desglosado') {
    const COLORS=['#2ee6a8','#4d9fff','#ffb020','#ff6b6b','#a855f7','#fb923c','#34d399','#f472b6','#60a5fa','#facc15'];

    // Donut gastos con valor en leyenda
    const ctx=document.getElementById('chart-gastos-tags'); if(!ctx) return;
    const tagMap=_tagMapConGrupos(extracto, grupoTags, mode);
    const filtered=[...tagMap.entries()].filter(([t])=>activeTags.size===0||activeTags.has(t)).sort((a,b)=>b[1]-a[1]);
    if (filtered.length===0) { ctx.parentElement.innerHTML='<div class="text-sm" style="text-align:center;padding:40px">Sin datos.</div>'; }
    else {
      const labels=filtered.map(([t,v])=>`${t} — ${FinanceMath.eur(v)}`);
      const rawLabels=filtered.map(([t])=>t);
      const data=filtered.map(([,v])=>v);
      charts['chart-gastos-tags']=new Chart(ctx,{
        type:'doughnut',
        data:{ labels, datasets:[{ data, backgroundColor:COLORS.slice(0,labels.length), borderWidth:0, hoverOffset:6 }] },
        options:{
          responsive:true, maintainAspectRatio:false,
          plugins:{
            legend:{ position:'right', labels:{ color:colorTema('text2'), font:{size:11}, boxWidth:12, padding:8 } },
            tooltip:{ callbacks:{ label:ctx=>` ${rawLabels[ctx.dataIndex]}: ${FinanceMath.eur(ctx.parsed)}` } }
          }
        }
      });
    }

    // Media mensual de gastos por tag — barra horizontal
    renderChartMediaMensual(extracto, activeTags, COLORS, grupoTags, mode);
  }

  function renderChartMediaMensual(extracto, activeTags, COLORS=['#2ee6a8','#4d9fff','#ffb020','#ff6b6b','#a855f7','#fb923c','#34d399','#f472b6'], grupoTags=new Set(), mode='desglosado') {
    const config=State.get('config');
    const ctx=document.getElementById('chart-media-mensual'); if(!ctx) return;
    const tagMap=_tagMapConGrupos(extracto, grupoTags, mode);
    const dS=new Date(config.dashboardStart+'T00:00:00'), dE=new Date(config.dashboardEnd+'T00:00:00');
    const meses=_mesesDelPeriodo(config.dashboardStart, config.dashboardEnd);
    const filtered=[...tagMap.entries()]
      .filter(([t])=>activeTags.size===0||activeTags.has(t))
      .map(([t,v])=>({label:t, media:v/meses}))
      .sort((a,b)=>b.media-a.media);
    if (filtered.length===0) { ctx.parentElement.innerHTML='<div class="text-sm" style="text-align:center;padding:40px">Sin datos.</div>'; return; }
    charts['chart-media-mensual']=new Chart(ctx,{
      type:'bar',
      data:{
        labels:filtered.map(d=>d.label),
        datasets:[{ data:filtered.map(d=>d.media), backgroundColor:COLORS.slice(0,filtered.length), borderWidth:0, borderRadius:4 }]
      },
      options:{
        indexAxis:'y',
        responsive:true, maintainAspectRatio:false,
        animation:{ duration:450, easing:'easeOutQuad', delay: ctx => ctx.type==='data' ? ctx.dataIndex * Math.min(100, 450 / Math.max(1, ctx.chart.data.labels?.length || 1)) : 0 },
        plugins:{
          legend:{display:false},
          tooltip:{ backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1, titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks:{ label:ctx=>`Media: ${FinanceMath.eur(ctx.parsed.x)}/mes` }
          }
        },
        scales:{
          x:{ ticks:{color:colorTema('text3'), callback:v=>FinanceMath.eur(v)}, grid:{color:rgbaTema('contrast-rgb', 0.07)} },
          y:{ ticks:{color:colorTema('text2')}, grid:{color:rgbaTema('contrast-rgb', 0.06)} }
        }
      }
    });
  }

  // Traspasos y aportaciones entre cuentas propias: el dinero cambia de sitio,
  // no entra ni se gasta. Antes solo se quitaban los traspasos, y una
  // aportación a un fondo contaba como ingreso (la entrada en el fondo) sin
  // contar como gasto (la salida no es de un gasto), inflando los ingresos.
  // Mismo criterio que el desglose de «Este mes» (src/engine/mes.ts, INTERNOS).
  const _INTERNOS = new Set(['transfer-out', 'transfer-in', 'aportacion-out', 'aportacion-in']);
  function _esMovimientoInterno(e) { return _INTERNOS.has(e.sourceType); }

  function renderChartBreakdown({ loans, expenses, config, numMeses, extracto, tagCategorias=[] }) {
    const ctx = document.getElementById('chart-breakdown-mensual'); if (!ctx) return;
    const dS = new Date(config.dashboardStart+'T00:00:00');
    const dE = new Date(config.dashboardEnd+'T00:00:00');
    const months = [];
    let _d = new Date(dS.getFullYear(), dS.getMonth(), 1);
    while (_d <= dE) {
      months.push(_d.getFullYear() + '-' + String(_d.getMonth()+1).padStart(2,'0'));
      _d = new Date(_d.getFullYear(), _d.getMonth()+1, 1);
    }
    if (months.length > 48) {
      ctx.parentElement.innerHTML = '<div class="text-sm" style="text-align:center;padding:20px;color:var(--text3)">Intervalo demasiado largo para vista mensual. Reduce el período del dashboard.</div>';
      return;
    }

    const dataIngresos = [], dataRend = [], dataCuotas = [], dataBasicos = [], dataOtros = [], dataFiscal = [], dataReserva = [];
    const dataTagPromo = tagCategorias.map(() => []);

    // Helper: first promoted tag for expense (same priority logic as render)
    const _tagPromo = (expId) => {
      const ex = expenses.find(ex => ex._id === expId);
      if (!ex) return null;
      for (const t of tagCategorias) { if ((ex.tags || []).includes(t)) return t; }
      return null;
    };

    for (const mesLabel of months) {
      const mesIni = mesLabel + '-01';
      const [_my, _mm] = mesLabel.split('-').map(Number);
      const mesFin = _fechaLocal(new Date(_my, _mm, 0));

      // Misma fuente que la línea de saldo: el extracto proyectado, sin
      // traspasos ni aportaciones entre cuentas propias. Así ingresos +
      // rentabilidad − gastos − reserva de cada mes es lo que se mueve el saldo.
      const evsMes = extracto.filter(e => e.fecha >= mesIni && e.fecha <= mesFin && !_esMovimientoInterno(e));
      const suma = lista => lista.reduce((s,e)=>s+Math.abs(e.cuantia),0);

      const esFiscal = e => e.tipo === 'gasto' && (e.tags || []).includes('fiscal');
      const esRend = e => e.sourceType === 'account-interest';
      const esReserva = e => e.sourceType === 'imprevisto-estimado';
      const esCuota = e => e.sourceType === 'loan' || e.sourceType === 'loan-amort';

      dataIngresos.push(suma(evsMes.filter(e=>e.tipo==='ingreso'&&!esRend(e))));
      // Intereses y rentabilidad, netos (un fondo puede prever pérdidas).
      dataRend.push(evsMes.filter(esRend).reduce((s,e)=>s+(e.tipo==='ingreso'?1:-1)*Math.abs(e.cuantia),0));
      dataReserva.push(suma(evsMes.filter(esReserva)));
      const gastosMes = evsMes.filter(e=>e.tipo==='gasto'&&!esRend(e)&&!esReserva(e));
      dataCuotas.push(suma(gastosMes.filter(esCuota)));
      dataFiscal.push(suma(gastosMes.filter(e=>!esCuota(e)&&esFiscal(e))));
      // El resto de gastos: los de la lista (básicos, etiquetas destacadas) y
      // lo que no viene de una ficha de gasto (IRPF de fondos, inflación…),
      // que antes no salía en ninguna barra.
      const resto = gastosMes.filter(e=>!esCuota(e)&&!esFiscal(e));
      const ficha = e => e.sourceType==='expense' ? expenses.find(ex=>ex._id===e.sourceId) : null;
      dataBasicos.push(suma(resto.filter(e=>ficha(e)?.basico)));
      // Promoted tags: per-tag buckets
      tagCategorias.forEach((tag, ti) => {
        dataTagPromo[ti].push(suma(resto.filter(e=>ficha(e)&&!ficha(e).basico&&_tagPromo(e.sourceId)===tag)));
      });
      // Otros: non-basic, non-promoted
      dataOtros.push(suma(resto.filter(e=>!ficha(e)?.basico&&!(ficha(e)&&_tagPromo(e.sourceId)))));
    }

    const labels = months.map(m => {
      const [y, mo] = m.split('-');
      return new Date(+y, +mo-1, 1).toLocaleDateString('es-ES', {month:'short', year:'2-digit'});
    });

    const promoDatasets = tagCategorias.map((tag, i) => ({
      label: tag,
      data: dataTagPromo[i],
      backgroundColor: _TAG_PROMO_PALETTE[i % _TAG_PROMO_PALETTE.length] + 'bf',
      borderWidth: 0, borderRadius: 2, stack: 'gastos', order: 2,
    }));

    charts['chart-breakdown-mensual'] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label:'Ingresos', data:dataIngresos, backgroundColor:'rgba(46,230,168,0.7)', borderWidth:0, borderRadius:2, stack:'ingresos', order:1 },
          ...(dataRend.some(v => Math.abs(v) >= 0.005)
            ? [{ label:'Intereses y rentabilidad', data:dataRend, backgroundColor:rgbaTema('accent-rgb', 0.32), borderWidth:0, borderRadius:2, stack:'ingresos', order:1 }]
            : []),
          { label:'Cuotas préstamos', data:dataCuotas, backgroundColor:'rgba(168,85,247,0.75)', borderWidth:0, borderRadius:2, stack:'gastos', order:2 },
          { label:'Gastos básicos', data:dataBasicos, backgroundColor:'rgba(77,159,255,0.75)', borderWidth:0, borderRadius:2, stack:'gastos', order:2 },
          { label:'Fiscal / IRPF', data:dataFiscal, backgroundColor:'rgba(251,146,60,0.75)', borderWidth:0, borderRadius:2, stack:'gastos', order:2 },
          ...promoDatasets,
          { label:'Otros gastos', data:dataOtros, backgroundColor:'rgba(255,77,109,0.65)', borderWidth:0, borderRadius:2, stack:'gastos', order:2 },
          ...(dataReserva.some(v => v > 0.004)
            ? [{ label:'Imprevistos estimados', data:dataReserva, backgroundColor:'rgba(213,81,129,0.4)', borderWidth:0, borderRadius:2, stack:'gastos', order:2 }]
            : []),
        ]
      },
      options: {
        responsive:true, maintainAspectRatio:false,
        animation:{ duration:450, easing:'easeOutQuad', delay: ctx => ctx.type==='data' ? ctx.dataIndex * Math.min(100, 450 / Math.max(1, ctx.chart.data.labels?.length || 1)) : 0 },
        interaction:{ mode:'index', intersect:false },
        plugins:{
          legend:{ labels:{ color:colorTema('text2'), font:{size:11}, boxWidth:12 } },
          tooltip:{
            backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1,
            titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks:{
              label: ctx => ` ${ctx.dataset.label}: ${FinanceMath.eur(ctx.parsed.y)}`,
              // Lo que se mueve el saldo ese mes: cuadra con la línea de saldo.
              footer: items => {
                const i = items[0]?.dataIndex ?? 0;
                const gastos = dataCuotas[i] + dataBasicos[i] + dataFiscal[i] + dataOtros[i] + dataReserva[i]
                  + dataTagPromo.reduce((s, d) => s + (d[i] || 0), 0);
                const neto = dataIngresos[i] + dataRend[i] - gastos;
                return `Variación del saldo: ${neto >= 0 ? '+' : '−'}${FinanceMath.eur(Math.abs(neto))}`;
              },
            }
          }
        },
        scales:{
          x:{ ticks:{color:colorTema('text3'), maxTicksLimit:12}, grid:{color:rgbaTema('contrast-rgb', 0.07)} },
          y:{ stacked:true, ticks:{color:colorTema('text3'), callback:v=>FinanceMath.eur(v)}, grid:{color:rgbaTema('contrast-rgb', 0.07)} }
        }
      }
    });
  }

  function renderChartExpenseDonut({ gastosBasicosMediaMes, gastosDeseoMediaMes=0, gastosMediaMes, cuotasMediaMes, ingresosMediaMes, amortizacionesMediaMes=0, tagPromoMediaMes={} }) {
    const ctx = document.getElementById('chart-expense-donut'); if (!ctx) return;
    const tagCategorias = State.get('config').tagCategorias || [];
    const totalTagPromo = tagCategorias.reduce((s, t) => s + (tagPromoMediaMes[t] || 0), 0);
    const otrosGastos = Math.max(0, gastosDeseoMediaMes - totalTagPromo);
    const ahorro      = Math.max(0, ingresosMediaMes - cuotasMediaMes - gastosBasicosMediaMes - gastosDeseoMediaMes - amortizacionesMediaMes);
    const promoSegments = tagCategorias
      .map((t, i) => ({ label: t, value: tagPromoMediaMes[t] || 0, color: _TAG_PROMO_PALETTE[i % _TAG_PROMO_PALETTE.length] }))
      .filter(s => s.value > 0.01);
    const segments = [
      { label:'Necesidades',     value: gastosBasicosMediaMes, color:'#4d9fff' },
      ...promoSegments,
      { label:'Deseos',          value: otrosGastos,           color:'#ffb020' },
      { label:'Deuda',           value: cuotasMediaMes + amortizacionesMediaMes, color:'#a855f7' },
      { label:'Ahorro est.',     value: ahorro,                color:'#2ee6a8' },
    ].filter(s => s.value > 0);
    if (!segments.length) return;
    const existing = charts['chart-expense-donut'];
    if (existing && existing.data.labels.length === segments.length) {
      // Update in place — avoids canvas teardown on every period change
      existing.data.labels = segments.map(s=>s.label);
      existing.data.datasets[0].data = segments.map(s=>s.value);
      existing.data.datasets[0].backgroundColor = segments.map(s=>s.color);
      // El tooltip se recalcula a partir de `existing.data`, NO del `segments`
      // capturado al crear la gráfica: al actualizar en sitio ese cierre se
      // queda con los importes viejos y el porcentaje mostrado no cuadraba con
      // el trozo del donut que estabas señalando.
      existing.update('none');
      return;
    }
    if (existing) { try { existing.destroy(); } catch{} }
    charts['chart-expense-donut'] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: segments.map(s=>s.label),
        datasets: [{ data: segments.map(s=>s.value), backgroundColor: segments.map(s=>s.color), borderWidth: 0, hoverOffset: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1,
            titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks: { label: c => { const d=c.chart.data.datasets[0].data; const t=d.reduce((s,x)=>s+x,0); return ` ${c.label}: ${FinanceMath.eur(c.parsed)} (${(c.parsed/(t||c.parsed)*100).toFixed(1)}%)`; } }
          }
        }
      }
    });
  }

  // Paleta de colores para el desglose de otros gastos
  const _OTROS_PALETTE = ['#ff6b6b','#f97316','#eab308','#22d3ee','#a78bfa','#34d399','#fb7185','#60a5fa','#c084fc','#4ade80'];

  function renderChartOtrosDonut(tagData) {
    const ctx = document.getElementById('chart-otros-donut'); if (!ctx) return;
    const legend = document.getElementById('dash-otros-legend');

    if (!tagData.length) {
      if (legend) legend.innerHTML = `<span style="color:var(--text3);font-size:11px">Sin gastos no básicos en el periodo</span>`;
      return;
    }

    // Agrupar en "Otros" si hay más de 8 categorías
    let segments = tagData.slice(0, 8);
    if (tagData.length > 8) {
      const resto = tagData.slice(8).reduce((s, x) => s + x.value, 0);
      segments = [...segments, { label: 'Otros', value: resto }];
    }
    const total = segments.reduce((s, x) => s + x.value, 0);
    segments = segments.map((s, i) => ({ ...s, color: _OTROS_PALETTE[i % _OTROS_PALETTE.length] }));

    if (charts['chart-otros-donut']) { try { charts['chart-otros-donut'].destroy(); } catch {} }
    charts['chart-otros-donut'] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: segments.map(s => s.label),
        datasets: [{ data: segments.map(s => s.value), backgroundColor: segments.map(s => s.color), borderWidth: 0, hoverOffset: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1,
            titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks: { label: c => ` ${c.label}: ${FinanceMath.eur(c.parsed)} (${(c.parsed/(total||1)*100).toFixed(1)}%)` }
          }
        }
      }
    });

    if (legend) legend.innerHTML = segments.map(s => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span style="display:flex;align-items:center;gap:5px">
          <span style="width:10px;height:10px;border-radius:2px;background:${s.color};display:inline-block;flex-shrink:0"></span>
          <span style="color:var(--text2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100px" title="${s.label}">${s.label}</span>
        </span>
        <span style="font-family:var(--font-mono);white-space:nowrap">${FinanceMath.eur(s.value)}<span style="color:var(--text3);margin-left:4px">${(s.value/total*100).toFixed(1)}%</span></span>
      </div>`).join('');
  }

  function renderChartSaldosDonut(cuentasActivas) {
    const ctx = document.getElementById('chart-saldos-donut'); if (!ctx) return;
    const _SALDO_PALETTE = ['#2ee6a8','#4d9fff','#a855f7','#f97316','#eab308','#22d3ee','#fb7185','#34d399','#60a5fa','#c084fc'];
    const segments = cuentasActivas
      .map((a, i) => ({ label: a.nombre, value: Math.max(0, FinanceMath.saldoRealCuenta(a)), color: _SALDO_PALETTE[i % _SALDO_PALETTE.length] }))
      .filter(s => s.value > 0.01);
    if (!segments.length) return;
    const total = segments.reduce((s, x) => s + x.value, 0);
    if (charts['chart-saldos-donut']) { try { charts['chart-saldos-donut'].destroy(); } catch {} }
    charts['chart-saldos-donut'] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: segments.map(s => s.label),
        datasets: [{ data: segments.map(s => s.value), backgroundColor: segments.map(s => s.color), borderWidth: 0, hoverOffset: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1,
            titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks: { label: c => ` ${c.label}: ${FinanceMath.eur(c.parsed)} (${(c.parsed/(total||1)*100).toFixed(1)}%)` }
          }
        }
      }
    });
  }

  /** Rosco de gasto (consumo) por persona en el periodo — el reparto de PAGO no importa aquí, solo quién consume. */
  function renderChartPersonasDonut(agregadoPersonas) {
    const ctx = document.getElementById('chart-personas-donut'); if (!ctx) return;
    const segments = (agregadoPersonas || [])
      .map(p => ({ label: p.nombre, value: Math.max(0, p.consumoPeriodo || 0), color: p.color || '#6366f1' }))
      .filter(s => s.value > 0.01);
    if (!segments.length) return;
    const total = segments.reduce((s, x) => s + x.value, 0);
    if (charts['chart-personas-donut']) { try { charts['chart-personas-donut'].destroy(); } catch {} }
    charts['chart-personas-donut'] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: segments.map(s => s.label),
        datasets: [{ data: segments.map(s => s.value), backgroundColor: segments.map(s => s.color), borderWidth: 0, hoverOffset: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor:colorTema('ink-800'), borderColor:rgbaTema('contrast-rgb', 0.12), borderWidth:1,
            titleColor:colorTema('text2'), bodyColor:colorTema('text'),
            callbacks: { label: c => ` ${c.label}: ${FinanceMath.eur(c.parsed)} (${(c.parsed/(total||1)*100).toFixed(1)}%)` }
          }
        }
      }
    });
  }

  function toggleConfig() {
    const cfg = State.get('config');
    State.set('config', { ...cfg, configCollapsed: !_cfgPlegada(cfg) });
    render();
  }

  function applyConfig() {
    const existing = State.get('config');
    const config={
      ...existing,
      fechaReferencia: document.getElementById('cfg-ref')?.value || existing.fechaReferencia || _fechaLocal(new Date()),
      showHistorico:   document.getElementById('cfg-show-hist')?.checked??true,
    };
    State.set('config',config);
    // La fecha de simulación también vive en la barra de periodo: si se cambia
    // aquí hay que reflejarla allí, o quedan dos controles diciendo cosas
    // distintas del mismo campo.
    if (typeof PeriodBar !== 'undefined') PeriodBar.init(config);
    render();
  }
  function applyPreset(preset) { PeriodBar.applyPreset(preset); }
  function setChartMode(m) {
    chartMode = m;
    if (_repintarGraficas(['saldo'])) {
      _marcarActivo('chartMode', chartMode);
      // Lo que solo tiene sentido con las velas: su ventana y su explicación.
      document.querySelectorAll('[data-velas-ventana], [data-velas-nota]').forEach(el => {
        el.style.display = chartMode === 'velas' ? '' : 'none';
      });
      // Y al revés: los puntos críticos son de las líneas, no de las velas.
      document.querySelectorAll('[data-solo-lineas]').forEach(el => {
        el.style.display = chartMode === 'velas' ? 'none' : '';
      });
      const banda = document.getElementById('banda-confianza');
      // _bandaConfianzaHtml solo recibe el modo: con los gastos delante, el
      // rótulo de la banda desaparecía al volver a «∑ Total».
      if (banda) banda.innerHTML = _bandaConfianzaHtml(chartMode);
      return;
    }
    render();
  }
  function toggleEscalaLog() {
    escalaLog = !escalaLog;
    if (_repintarGraficas(['saldo'])) {
      document.querySelectorAll('[data-escala-log]').forEach(btn => {
        btn.classList.toggle('active', escalaLog);
        btn.setAttribute('aria-pressed', String(escalaLog));
      });
      return;
    }
    render();
  }
  function setTagGroupsMode(m) {
    tagGroupsMode = m;
    if (_repintarGraficas(['tags'])) {
      _marcarActivo('tagGroupsMode', m);
      const modo = document.getElementById('media-mensual-modo');
      if (modo) modo.textContent = tagGroupsMode==='porgrupos' ? '(por grupos)' : '(desglosado)';
      return;
    }
    render();
  }
  function toggleTagGrupo(tag) {
    const cfg = State.get('config');
    const grupos = [...(cfg.tagGrupos || [])];
    const idx = grupos.indexOf(tag);
    if (idx >= 0) grupos.splice(idx, 1); else grupos.push(tag);
    State.set('config', { ...cfg, tagGrupos: grupos });
    render();
  }
  function toggleGruposPanel() {
    const panel = document.getElementById('dash-grupos-panel');
    if (panel) panel.style.display = panel.style.display === 'none' ? '' : 'none';
  }
  function toggleTag(t) {
    if(activeTags.has(t))activeTags.delete(t); else activeTags.add(t);
    State.set('config', {...State.get('config'), activeTagsFilter: [...activeTags]});
    render();
  }
  function toggleTagCategoria(tag) {
    const cfg = State.get('config');
    const cats = [...(cfg.tagCategorias || [])];
    const idx = cats.indexOf(tag);
    if (idx >= 0) cats.splice(idx, 1); else cats.push(tag);
    State.set('config', { ...cfg, tagCategorias: cats });
    render();
  }
  function toggleAccFilter(id) { if(filtroAccounts.includes(id)) filtroAccounts=filtroAccounts.filter(a=>a!==id); else filtroAccounts.push(id); render(); }
  function clearAccFilter() { filtroAccounts=[]; render(); }
  function toggleCriticos() {
    const cfg = State.get('config');
    State.set('config', {...cfg, showCriticos: !(cfg.showCriticos !== false)});
    render();
  }

  return { render, abrir, actualizar, toggleContarImprevistos, toggleCorregirSaldo, setVentanaVelas, setDashScope, setDashTab, limpiarSimulaciones, applyConfig, applyPreset, setChartMode, toggleEscalaLog, toggleVelasComparar, setTagGroupsMode, toggleTag, toggleTagGrupo, toggleGruposPanel, toggleTagCategoria, toggleAccFilter, clearAccFilter, toggleCriticos, toggleConfig, toggleAnalisis, verDetalleDistribucionMedia };
})();

// Publicado para el paquete nuevo: ver la nota al final de common/state.js.
globalThis.DashboardModule = DashboardModule;
