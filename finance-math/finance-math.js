// ==================== FINANCE_MATH ====================
// Depends on: State (common/state.js)
const FinanceMath = (() => {
  function cuotaMensual(capital, tinAnual, meses) {
    const r = tinAnual / 100 / 12;
    if (r === 0) return capital / meses;
    return capital * r * Math.pow(1+r, meses) / (Math.pow(1+r, meses) - 1);
  }
  function calcTAE(capital, tinAnual, meses, comApertura=0) {
    const cuota = cuotaMensual(capital, tinAnual, meses);
    const neto = capital * (1 - comApertura/100);
    let r = tinAnual/100/12;
    for (let i=0; i<200; i++) {
      const vp = cuota * (1-Math.pow(1+r,-meses))/r;
      const f = vp - neto;
      const df = cuota*(meses*Math.pow(1+r,-(meses+1))/r - (1-Math.pow(1+r,-meses))/(r*r));
      const nr = r - f/df;
      if (Math.abs(nr-r)<1e-10) { r=nr; break; } r=nr;
    }
    return (Math.pow(1+r,12)-1)*100;
  }

  // ── Día efectivo ──────────────────────────────────────────────────────────
  // Formato diaPago:
  //   ''               → sin ajuste
  //   'dia:N'          → día N del mes (1-31, clamped)
  //   'dia:ultimo'     → último día del mes
  //   'nthweekday:N:W' → N-ésimo (1-5) día de la semana W (0=Dom…6=Sáb)
  //                      N=-1 → último de ese weekday en el mes

  // Fecha civil (YYYY-MM-DD) de un Date LOCAL.
  //
  // NUNCA uses toISOString().slice(0,10) para esto. toISOString() convierte a
  // UTC, y una fecha construida con `new Date(a, m, d)` es medianoche LOCAL: en
  // husos con desfase positivo —el nuestro— esa medianoche cae el día ANTERIOR
  // en UTC. Todos los días de pago salían corridos un día: `dia:1` de noviembre
  // aterrizaba el 31 de octubre, y `dia:1` de enero en el 31 de diciembre del
  // año anterior, con lo que eso implica para el ejercicio fiscal.
  //
  // Los tests corrían en UTC, donde el fallo es invisible; por eso sobrevivió.
  function _fechaLocal(d) {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  // Dado año y mes (0-based), devuelve la fecha ISO del día efectivo
  // Primer periodo a evaluar de una serie mensual, saltando hasta la ventana sin
  // perder la fase. Los bucles mensuales se recorrían desde fechaInicio con un
  // tope de iteraciones por seguridad, así que ese tope era en realidad un
  // límite de EDAD: un recibo domiciliado desde hace más de veinte años no
  // proyectaba ni un evento, sin avisar de nada. Saltar floor(meses/freq)
  // periodos cae en la ventana o justo antes, nunca después.
  function _arranqueMensual(inicio, ventana, freq) {
    const paso = Math.max(1, freq);
    const year = inicio.getFullYear(), month = inicio.getMonth();
    const meses = (ventana.getFullYear() - year) * 12 + (ventana.getMonth() - month);
    if (meses <= 0) return { year, month };
    const total = month + Math.floor(meses / paso) * paso;
    return { year: year + Math.floor(total / 12), month: total % 12 };
  }

  function resolverDiaEfectivo(year, month0, diaPago) {
    if (!diaPago) return null;
    if (diaPago.startsWith('dia:')) {
      const spec = diaPago.slice(4);
      if (spec === 'ultimo') return _fechaLocal(new Date(year, month0+1, 0));
      const n = parseInt(spec);
      if (!isNaN(n)) {
        const maxDay = new Date(year, month0+1, 0).getDate();
        return _fechaLocal(new Date(year, month0, Math.min(n, maxDay)));
      }
    }
    if (diaPago.startsWith('nthweekday:')) {
      const parts = diaPago.split(':');
      const nth = parseInt(parts[1]), wd = parseInt(parts[2]);
      if (nth === -1) {
        const last = new Date(year, month0+1, 0);
        while (last.getDay() !== wd) last.setDate(last.getDate()-1);
        return _fechaLocal(last);
      }
      const d = new Date(year, month0, 1);
      while (d.getDay() !== wd) d.setDate(d.getDate()+1);
      d.setDate(d.getDate() + (nth-1)*7);
      if (d.getMonth() !== month0) d.setDate(d.getDate()-7);
      return _fechaLocal(d);
    }
    return null;
  }

  // Aplica diaPago a una fecha ISO manteniendo año/mes, cambiando sólo el día
  function ajustarFechaPago(fechaISO, diaPago) {
    if (!diaPago) return fechaISO;
    const d = new Date(fechaISO+'T00:00:00');
    return resolverDiaEfectivo(d.getFullYear(), d.getMonth(), diaPago) || fechaISO;
  }

  // Etiqueta legible
  const _DIAS_SEMANA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const _ORDINAL = {'-1':'último','1':'1º','2':'2º','3':'3º','4':'4º','5':'5º'};
  function labelDiaPago(diaPago) {
    if (!diaPago) return '';
    if (diaPago.startsWith('dia:')) {
      const s = diaPago.slice(4);
      return s === 'ultimo' ? 'Último día del mes' : `Día ${s} del mes`;
    }
    if (diaPago.startsWith('nthweekday:')) {
      const parts = diaPago.split(':');
      const nth = parts[1], wd = parseInt(parts[2]);
      return `${_ORDINAL[nth]||nth+'º'} ${_DIAS_SEMANA[wd]} del mes`;
    }
    return diaPago;
  }
  // ── Fin día efectivo ───────────────────────────────────────────────────────

  function tablaAmortizacion(capital, tinAnual, meses, fechaInicio, comAmort=0, amortizaciones=[], loan={}) {
    const rows = [];
    let cap = capital;
    let cur = new Date(fechaInicio+'T00:00:00');
    const r = tinAnual/100/12;
    let mr = meses;
    let cuota = cuotaMensual(cap, tinAnual, mr);
    const amorts = [...amortizaciones].sort((a,b) => new Date(a.fecha)-new Date(b.fecha));
    let ai = 0;
    for (let mes=1; mes<=meses*2 && cap>0.01; mes++) {
      const fd = new Date(cur);
      cur.setMonth(cur.getMonth()+1);
      const fs = ajustarFechaPago(_fechaLocal(fd), loan.diaPago||'');
      while (ai<amorts.length && amorts[ai].fecha<=fs) {
        const am = amorts[ai];
        const cost = am.cantidad*(comAmort/100);
        cap -= am.cantidad; cap=Math.max(0,cap);
        if (am.tipo==='plazo') { mr=Math.ceil(-Math.log(1-cap*r/cuota)/Math.log(1+r)); }
        else { mr=meses-mes+1; cuota=cuotaMensual(cap,tinAnual,mr); }
        rows.push({ mes:'AMORT', fecha:am.fecha, cuota:0, interes:0, amortizacion:am.cantidad, comisionAmort:cost, capitalPendiente:cap, esAmortizacion:true, simulacion:am.simulacion||false });
        ai++;
        if (cap<0.01) break;
      }
      if (cap<0.01) break;
      const int = cap*r;
      const am = Math.min(cuota-int, cap);
      cap -= am; if (cap<0.01) cap=0;
      rows.push({ mes, fecha:fs, cuota, interes:int, amortizacion:am, comisionAmort:0, capitalPendiente:cap, esAmortizacion:false, simulacion:false });
      mr--;
      if (mr<=0||cap<0.01) break;
    }
    return rows;
  }

  // Cache de tablas de amortización — clave basada en todos los inputs deterministas.
  // Evita recalcular la misma tabla cientos de veces en MC y en optimizarAmortizaciones.
  const _resumenCache = new Map();
  function resumenPrestamo(loan) {
    const amorts = loan.amortizaciones || [];
    const key = `${loan.capital}|${loan.tin}|${loan.meses}|${loan.fechaInicio}|${loan.comisionAmort||0}|${loan.comisionApertura||0}|${loan.diaPago||''}|${amorts.slice().sort((a,b)=>`${a.fecha}|${a.cantidad}|${a.tipo||''}`.localeCompare(`${b.fecha}|${b.cantidad}|${b.tipo||''}`)).map(a=>`${a.fecha}:${a.cantidad}:${a.tipo||''}`).join(';')}`;
    if (_resumenCache.has(key)) return _resumenCache.get(key);
    const { capital, tin, meses, fechaInicio, comisionAmort, comisionApertura } = loan;
    const tabla = tablaAmortizacion(capital, tin, meses, fechaInicio, comisionAmort||0, amorts, loan);
    const totalIntereses = tabla.reduce((s,r)=>s+r.interes,0);
    const totalComAm = tabla.reduce((s,r)=>s+r.comisionAmort,0);
    const comAp = capital*((comisionApertura||0)/100);
    const result = { cuota:cuotaMensual(capital,tin,meses), totalIntereses, tae:calcTAE(capital,tin,meses,comisionApertura||0), costoTotal:totalIntereses+totalComAm+comAp, comAp, totalComAm, fechaFin:(tabla.filter(r=>!r.esAmortizacion).slice(-1)[0]?.fecha||''), mesesReales:tabla.filter(r=>!r.esAmortizacion).length, tabla };
    _resumenCache.set(key, result);
    return result;
  }

  function proyectarGastos(expenses, dateStart, dateEnd, filtroAccounts=null) {
    const events = [];
    const dS = new Date(dateStart+'T00:00:00'), dE = new Date(dateEnd+'T00:00:00');
    for (const exp of expenses) {
      if (!exp.activo) continue;
      if (filtroAccounts && filtroAccounts.length>0 && !filtroAccounts.includes(exp.cuenta||'default')) continue;
      const dI = new Date((exp.fechaInicio||dateStart)+'T00:00:00');
      const dF = exp.fechaFin ? new Date(exp.fechaFin+'T00:00:00') : dE;
      const cuantia = exp.cuantia;
      const push = (fecha) => events.push({
        fecha, concepto:exp.concepto, cuantia, tipo:exp.tipo,
        tags:exp.tags, cuenta:exp.cuenta||'default', sourceId:exp._id, sourceType:'expense'
      });

      if (exp.tipoFrecuencia === 'extraordinario') {
        if (dI >= dS && dI <= dE && dI <= dF) push(exp.fechaInicio);

      } else if (exp.tipoFrecuencia === 'mensual') {
        const freq = Math.max(1, exp.frecuencia || 1);
        // Punto de partida: la ventana, no dI (ver _arranqueMensual)
        let { year, month } = _arranqueMensual(dI, dS, freq);
        // Límite de seguridad: no más de 20 años hacia adelante
        const maxIter = freq > 0 ? Math.ceil(240 / freq) + 2 : 300;
        for (let iter = 0; iter < maxIter; iter++) {
          // Calcular día efectivo en este mes
          const fechaEfectiva = resolverDiaEfectivo(year, month, exp.diaPago||'') ||
            (() => {
              const dayOfMonth = dI.getDate();
              const lastDay = new Date(year, month+1, 0).getDate();
              return _fechaLocal(new Date(year, month, Math.min(dayOfMonth, lastDay)));
            })();
          const dEfect = new Date(fechaEfectiva+'T00:00:00');
          // Salir si superamos el fin del rango o de la vigencia
          if (dEfect > dE || dEfect > dF) break;
          // Emitir sólo si está dentro del rango y después del inicio
          if (dEfect >= dS && dEfect >= dI) push(fechaEfectiva);
          // Avanzar freq meses
          month += freq;
          if (month >= 12) { year += Math.floor(month/12); month = month % 12; }
        }

      } else if (exp.tipoFrecuencia === 'diaria') {
        const stepMs = Math.max(1, exp.frecuencia) * 86400000;
        let d = new Date(Math.max(dI.getTime(), dS.getTime()));
        if (dI < dS) {
          const steps = Math.ceil((dS.getTime() - dI.getTime()) / stepMs);
          d = new Date(dI.getTime() + steps * stepMs);
        }
        while (d <= dE && d <= dF) {
          push(_fechaLocal(d));
          d = new Date(d.getTime() + stepMs);
        }
      }
    }
    return events;
  }

  function proyectarPrestamos(loans, dateStart, dateEnd, filtroAccounts=null) {
    const events = [];
    for (const loan of loans) {
      if (!loan.activo) continue;
      if (filtroAccounts && filtroAccounts.length>0 && !filtroAccounts.includes(loan.cuenta||'default')) continue;
      const { tabla } = resumenPrestamo(loan);
      for (const row of tabla) {
        if (row.fecha>=dateStart && row.fecha<=dateEnd) {
          if (!row.esAmortizacion) events.push({ fecha:row.fecha, concepto:`Cuota ${loan.nombre}`, cuantia:-row.cuota, tipo:'gasto', tags:['prestamo', ...(loan.tags||[])], cuenta:loan.cuenta||'default', sourceId:loan._id, sourceType:'loan', simulacion:loan.simulacion||false });
          else events.push({ fecha:row.fecha, concepto:`Amort. ${loan.nombre}`, cuantia:-(row.amortizacion+row.comisionAmort), tipo:'gasto', tags:['amortizacion', ...(loan.tags||[])], cuenta:loan.cuenta||'default', sourceId:loan._id, sourceType:'loan-amort', simulacion:row.simulacion||false });
        }
      }
    }
    return events;
  }

  // Transferencias: tipo especial que resta de origen y suma a destino
  function proyectarTransferencias(expenses, dateStart, dateEnd, filtroAccounts=null) {
    const events = [];
    const dS = new Date(dateStart+'T00:00:00'), dE = new Date(dateEnd+'T00:00:00');
    for (const exp of expenses) {
      if (!exp.activo || exp.tipo !== 'transferencia') continue;
      if (filtroAccounts && filtroAccounts.length > 0) {
        const involucra = filtroAccounts.includes(exp.cuenta||'default') || filtroAccounts.includes(exp.cuentaDestino||'default');
        if (!involucra) continue;
      }
      const dI = new Date((exp.fechaInicio||dateStart)+'T00:00:00');
      const dF = exp.fechaFin ? new Date(exp.fechaFin+'T00:00:00') : dE;
      const pushPair = (fecha) => {
        const allAccounts  = typeof State !== 'undefined' ? State.get('accounts') : [];
        const cuentaOrigen = allAccounts.find(a => a._id === (exp.cuenta||'default'));
        const cuentaDest   = allAccounts.find(a => a._id === (exp.cuentaDestino||'default'));
        const _modelo = a => a?.modeloFondo || (a?.esFondoPension ? 'pension' : 'cuenta');
        const originModel  = _modelo(cuentaOrigen);
        const destModel    = _modelo(cuentaDest);

        // Traspaso: fondo→fondo o plan→plan (sin tributación, diferimiento fiscal)
        const esTraspaso = (originModel === 'inversion' && destModel === 'inversion') ||
                           (originModel === 'pension'   && destModel === 'pension');
        const tagsBase = ['transferencia', ...(esTraspaso ? ['traspaso'] : []), ...(exp.tags||[])];
        const srcOut   = esTraspaso ? 'traspaso-out' : 'transfer-out';
        const srcIn    = esTraspaso ? 'traspaso-in'  : 'transfer-in';

        const addOrigen  = !filtroAccounts || filtroAccounts.length===0 || filtroAccounts.includes(exp.cuenta||'default');
        const addDestino = !filtroAccounts || filtroAccounts.length===0 || filtroAccounts.includes(exp.cuentaDestino||'default');

        if (addOrigen)  events.push({ fecha, concepto:`Transf. → ${State.accountName(exp.cuentaDestino||'default')}: ${exp.concepto}`, cuantia: exp.cuantia, tipo:'gasto',   tags:tagsBase, cuenta:exp.cuenta||'default',       sourceId:exp._id, sourceType:srcOut });
        if (addDestino) events.push({ fecha, concepto:`Transf. ← ${State.accountName(exp.cuenta||'default')}: ${exp.concepto}`,       cuantia: exp.cuantia, tipo:'ingreso', tags:tagsBase, cuenta:exp.cuentaDestino||'default', sourceId:exp._id, sourceType:srcIn  });

        if (addOrigen && !esTraspaso) {
          if (originModel === 'inversion') {
            // REEMBOLSO: retención 19% sobre la plusvalía proporcional al importe retirado
            const añoFecha = parseInt(fecha.slice(0, 4));
            const inv = calcFondoInversion(cuentaOrigen, null, añoFecha);
            if (inv && inv.saldo > 0 && inv.plusvalia > 0) {
              const proporcion  = Math.min(1, exp.cuantia / inv.saldo);
              const plusvProp   = inv.plusvalia * proporcion;
              const retencion   = plusvProp * 0.19; // Art. 101 LIRPF: retención 19% a cuenta
              if (retencion > 0.01) {
                events.push({ fecha, concepto:`Retención IRPF reembolso ${cuentaOrigen.nombre} (19% s/plusvalía)`, cuantia: retencion, tipo:'gasto', tags:['impuesto','capital-mobiliario','retencion'], cuenta:exp.cuenta||'default', sourceId:exp._id, sourceType:'investment-tax' });
              }
            }
          } else if (originModel === 'pension') {
            // RESCATE: rendimiento del trabajo; usar tipo marginal real del grupo si está configurado
            const nominas_ = typeof State !== 'undefined' ? State.get('nominas') : [];
            const tramos_  = tramosIRPFParaAño(parseInt(fecha.slice(0, 4)));
            const tipoEf   = calcTipoMarginalPension(cuentaOrigen, nominas_, tramos_);
            const impuesto = calcImpuestoPension(cuentaOrigen, exp.cuantia, tipoEf || undefined);
            if (impuesto > 0) {
              const label = cuentaOrigen.grupoNomina
                ? `IRPF rescate ${cuentaOrigen.nombre} (tipo marginal grupo "${cuentaOrigen.grupoNomina}": ${tipoEf}%)`
                : `Retención rescate ${cuentaOrigen.nombre} (${cuentaOrigen.impuestoRetirada}% s/beneficio)`;
              events.push({ fecha, concepto: label, cuantia: impuesto, tipo:'gasto', tags:['impuesto','rendimientos-trabajo','pension'], cuenta:exp.cuenta||'default', sourceId:exp._id, sourceType:'pension-tax' });
            }
          }
        }
      };
      if (exp.tipoFrecuencia === 'extraordinario') {
        if (dI >= dS && dI <= dE && dI <= dF) pushPair(exp.fechaInicio);
      } else if (exp.tipoFrecuencia === 'mensual') {
        const freq = Math.max(1, exp.frecuencia||1);
        let { year, month } = _arranqueMensual(dI, dS, freq);
        const maxIter = Math.ceil(240/freq)+2;
        for (let i=0; i<maxIter; i++) {
          const fe = resolverDiaEfectivo(year,month,exp.diaPago||'') || (() => { const d=dI.getDate(),l=new Date(year,month+1,0).getDate(); return _fechaLocal(new Date(year,month,Math.min(d,l))); })();
          const dE2 = new Date(fe+'T00:00:00');
          if (dE2 > dE || dE2 > dF) break;
          if (dE2 >= dS && dE2 >= dI) pushPair(fe);
          month += freq; if (month>=12){year+=Math.floor(month/12);month=month%12;}
        }
      } else if (exp.tipoFrecuencia === 'diaria') {
        const stepMs = Math.max(1,exp.frecuencia)*86400000;
        let d = new Date(Math.max(dI.getTime(),dS.getTime()));
        if (dI<dS){const st=Math.ceil((dS-dI)/stepMs);d=new Date(dI.getTime()+st*stepMs);}
        while(d<=dE&&d<=dF){pushPair(_fechaLocal(d));d=new Date(d.getTime()+stepMs);}
      }
    }
    return events;
  }

  // Interés de cuenta remunerada con saldo dinámico por periodo.
  // Recibe todos los eventos proyectados (gastos, préstamos, transferencias) SIN intereses,
  // y por cada cuenta remunerada calcula el saldo real periodo a periodo incluyendo
  // entradas y salidas de esa cuenta (incluidas transferencias de/hacia ella).
  function proyectarInteresesCuentas(accounts, dateStart, dateEnd, filtroAccounts=null, extractoSinIntereses=[]) {
    const events = [];
    for (const acc of accounts) {
      if (!acc.activo || !acc.interes || acc.interes <= 0) continue;
      if (filtroAccounts && filtroAccounts.length>0 && !filtroAccounts.includes(acc._id)) continue;
      const dS = new Date(dateStart+'T00:00:00'), dE = new Date(dateEnd+'T00:00:00');
      const periodoCobro = acc.periodoCobro || 'mensual';
      const isMonthly = periodoCobro === 'mensual';
      // Para mensual: aritmética de calendario (evita drift de 30.44 días)
      // Para diario/semanal: ms fijos siguen siendo correctos
      const periodoMsFixed = isMonthly ? null : { diario:86400000, semanal:7*86400000 }[periodoCobro] || 86400000;
      const paFijo = isMonthly ? 1/12 : periodoMsFixed / (365.25*86400000);

      // Arranque desde el saldo conocido en dateStart, alineado con generarExtracto
      let saldoCuenta = saldoEnFecha(acc, dateStart);

      const movsCuenta = extractoSinIntereses
        .filter(e => e.cuenta === acc._id)
        .map(e => ({ fecha: e.fecha, delta: e.tipo==='ingreso' ? Math.abs(e.cuantia) : -Math.abs(e.cuantia) }))
        .sort((a, b) => a.fecha.localeCompare(b.fecha));

      let movIdx = 0;
      let d = new Date(dS);

      while (d <= dE) {
        // Siguiente inicio de periodo según aritmética correcta
        const dNext = isMonthly
          ? new Date(d.getFullYear(), d.getMonth()+1, d.getDate())
          : new Date(d.getTime() + periodoMsFixed);
        const periodoFin = new Date(Math.min(dNext.getTime(), dE.getTime() + 1));
        const periodoFinStr = _fechaLocal(periodoFin);

        let deltaTotal = 0;
        while (movIdx < movsCuenta.length && movsCuenta[movIdx].fecha < periodoFinStr) {
          deltaTotal += movsCuenta[movIdx].delta;
          movIdx++;
        }

        const saldoInicio = saldoCuenta;
        const saldoFin    = saldoCuenta + deltaTotal;
        const saldoMedio  = Math.max(0, (saldoInicio + saldoFin) / 2);
        saldoCuenta = saldoFin;

        // pa proporcional al periodo real (útil para el último periodo truncado)
        const pa = isMonthly ? paFijo : (periodoFin.getTime() - d.getTime()) / (365.25*86400000);
        const ip = saldoMedio * (Math.pow(1 + acc.interes / 100, pa) - 1);
        if (ip > 0.001) {
          events.push({
            fecha: _fechaLocal(d),
            concepto: `Interés ${acc.nombre}`,
            cuantia: ip,
            tipo: 'ingreso',
            tags: ['interes', 'cuenta'],
            cuenta: acc._id,
            sourceId: acc._id,
            sourceType: 'account-interest',
          });
        }

        d = dNext;
      }
    }
    return events;
  }

  // ── Fondos de pensiones ──────────────────────────────────────────────────────
  // Calcula qué parte del saldo está disponible (bloqueo cumplido) y qué está bloqueada.
  // FIFO: las aportaciones más antiguas se consideran disponibles primero.

  // Devuelve los tramos IRPF para un ejercicio dado.
  // Busca coincidencia exacta, luego el más reciente anterior, luego el default de config.
  function tramosIRPFParaAño(año) {
    if (typeof State === 'undefined') return [[0,19],[12450,24],[20200,30],[35200,37],[60000,45],[300000,47]];
    const historico = State.get('tramosIRPFHistorico') || [];
    const config    = State.get('config') || {};
    const def       = config.tramos_irpf || [[0,19],[12450,24],[20200,30],[35200,37],[60000,45],[300000,47]];
    if (!historico.length) return def;
    const match = historico.find(e => e.año === año);
    if (match) return match.tramos;
    const earlier = historico.filter(e => e.año < año).sort((a,b) => b.año - a.año);
    return earlier.length ? earlier[0].tramos : def;
  }

  // Devuelve la tabla de tramos de ganancias de capital para un ejercicio dado.
  // Busca primero coincidencia exacta de año en el histórico, luego la entrada más reciente
  // anterior a ese año, y si no encuentra nada usa la tabla por defecto de config.
  function tramosGananciasParaAño(año) {
    if (typeof State === 'undefined') return [[0,19],[6000,21],[50000,23],[200000,27],[300000,28]];
    const historico = State.get('tramosGananciasCapitalHistorico') || [];
    const config    = State.get('config') || {};
    const def       = config.tramosGananciasCapital || [[0,19],[6000,21],[50000,23],[200000,27],[300000,28]];
    if (!historico.length) return def;
    const match = historico.find(e => e.año === año);
    if (match) return match.tramos;
    const earlier = historico.filter(e => e.año < año).sort((a,b) => b.año - a.año);
    return earlier.length ? earlier[0].tramos : def;
  }

  // Capital gains tax using progressive brackets [[desde, pct], ...]
  function calcGananciasCapital(plusvalia, tramos) {
    if (!plusvalia || plusvalia <= 0) return 0;
    const t = tramos || [[0,19],[6000,21],[50000,23],[200000,27],[300000,28]];
    let impuesto = 0, restante = plusvalia;
    for (let i = 0; i < t.length; i++) {
      const [desde, pct] = t[i];
      const hasta = i < t.length-1 ? t[i+1][0] : Infinity;
      const tributa = Math.min(restante, hasta - desde);
      if (tributa <= 0) continue;
      impuesto += tributa * (pct/100);
      restante -= tributa;
      if (restante <= 0) break;
    }
    return impuesto;
  }

  // Fiscal summary for investment funds (modeloFondo === 'inversion')
  // año: ejercicio fiscal a usar para seleccionar la tabla de tramos (por defecto el año actual)
  function calcFondoInversion(acc, tramosGanancias, año) {
    if ((acc.modeloFondo || (acc.esFondoPension ? 'pension' : 'cuenta')) !== 'inversion') return null;
    const saldo = saldoRealCuenta(acc);
    const costBase = (acc.aportaciones || []).reduce((s, a) => s + a.cantidad, 0) || (acc.saldoInicial || 0);
    const plusvalia = Math.max(0, saldo - costBase);
    const tramos = tramosGananciasParaAño(año || new Date().getFullYear());
    const impuesto  = calcGananciasCapital(plusvalia, tramos);
    return { saldo, costBase, plusvalia, impuesto, neto: saldo - impuesto };
  }

  function calcFondosPension(acc) {
    const modeloFondo = acc.modeloFondo || (acc.esFondoPension ? 'pension' : 'cuenta');
    if (modeloFondo !== 'pension') return null;
    const hoy     = new Date();
    const bloqueo = acc.bloqueoMeses || 120; // meses de bloqueo por defecto = 10 años
    const saldo   = saldoRealCuenta(acc);

    // Fecha límite: aportaciones anteriores a esta fecha ya están disponibles
    const fechaLimite = _fechaLocal(new Date(hoy.getFullYear(), hoy.getMonth() - bloqueo, hoy.getDate()));

    // Ordenar aportaciones FIFO (más antigua primero)
    const aportaciones = [...(acc.aportaciones || [])].sort((a, b) => a.fecha.localeCompare(b.fecha));

    let disponible = 0;
    let bloqueado  = 0;
    let costBase   = aportaciones.reduce((s, a) => s + a.cantidad, 0);

    for (const ap of aportaciones) {
      if (ap.fecha <= fechaLimite) disponible += ap.cantidad;
      else bloqueado += ap.cantidad;
    }

    // Limitar disponible al saldo real (puede haber ganado intereses)
    const beneficio = Math.max(0, saldo - costBase);
    // Los fondos disponibles incluyen su proporción del beneficio
    const ratioDisp = costBase > 0 ? disponible / costBase : 0;
    const dispConBeneficio = Math.min(saldo, disponible + beneficio * ratioDisp);
    const bloqReal = Math.max(0, saldo - dispConBeneficio);

    return {
      saldo,
      disponible:   dispConBeneficio,
      bloqueado:    bloqReal,
      costBase,
      beneficio,
      numAportaciones: aportaciones.length,
      proxDesbloqueo: aportaciones.find(a => a.fecha > fechaLimite)?.fecha || null,
    };
  }

  // Calcula el impuesto a pagar al retirar `cantidadRetirada` de un fondo de pensiones.
  // tipoOverride (optional): % a aplicar en lugar de acc.impuestoRetirada (para IRPF real de grupo)
  function calcImpuestoPension(acc, cantidadRetirada, tipoOverride) {
    const modeloFondo = acc.modeloFondo || (acc.esFondoPension ? 'pension' : 'cuenta');
    const tipo = tipoOverride !== undefined ? tipoOverride : acc.impuestoRetirada;
    if (modeloFondo !== 'pension' || !tipo) return 0;
    const saldo    = saldoRealCuenta(acc);
    if (saldo <= 0) return 0;
    const costBase = (acc.aportaciones || []).reduce((s, a) => s + a.cantidad, 0);
    const beneficio = Math.max(0, saldo - costBase);
    if (beneficio <= 0) return 0;
    const ratioBeneficio = beneficio / saldo;
    const beneficioRetirado = cantidadRetirada * ratioBeneficio;
    return +(beneficioRetirado * tipo / 100).toFixed(2);
  }

  // Devuelve el tipo marginal IRPF efectivo para un plan de pensiones.
  // Si tiene grupoNomina, calcula el tipo marginal real del grupo.
  // Si no, usa acc.impuestoRetirada (tipo fijo configurado por el usuario).
  function calcTipoMarginalPension(acc, nominas, tramos) {
    const grupoId = acc.grupoNomina;
    if (!grupoId) return acc.impuestoRetirada || 0;
    const grupoNoms = (nominas || []).filter(n => (n.grupoNomina || '') === grupoId && n.activo !== false);
    const brutoAnual = grupoNoms.reduce((s, n) => s + (n.bruto || 0) * (n.nPagas || 12), 0);
    const sorted = [...(tramos || [])].sort((a, b) => a[0] - b[0]);
    let pct = sorted[0]?.[1] || 19;
    for (const [desde, p] of sorted) {
      if (brutoAnual >= desde) pct = p;
      else break;
    }
    return pct;
  }

  // Marginal bracket for a grupoNomina, using proper base imponible (SS + Art.19.2 + Art.20).
  // bruto on each nomina is the annual figure — do NOT multiply by nPagas.
  function calcTipoMarginalGrupo(grupoId, nominas, config) {
    const year = new Date().getFullYear();
    const tramos = tramosIRPFParaAño(year, config);
    const grupoNoms = (nominas || []).filter(n => (n.grupoNomina || '') === grupoId && n.activo !== false);
    if (!grupoNoms.length) return 0;
    const totalBruto = grupoNoms.reduce((s, n) => s + (n.bruto || 0), 0);
    const totalFlex  = grupoNoms.reduce((s, n) => s + (n.retribucionFlexible || []).reduce((a, c) => a + c.importe * 12, 0), 0);
    const imponible  = calcBaseImponibleTrabajo(totalBruto, totalFlex);
    const sorted = [...tramos].sort((a, b) => a[0] - b[0]);
    let pct = sorted[0]?.[1] || 19;
    for (const [desde, p] of sorted) {
      if (imponible >= desde) pct = p;
      else break;
    }
    return pct;
  }

  // Retorna el gasto básico mensual (base para el colchón)
  function calcGastoBasicoMensual(expenses) {
    const hoy = _fechaLocal(new Date());
    const finMes = new Date(); finMes.setMonth(finMes.getMonth()+1);
    const finMesStr = _fechaLocal(finMes);
    const gastosBasicos = expenses.filter(e => e.basico && e.activo && e.tipo==='gasto');
    const expEvents = proyectarGastos(gastosBasicos, hoy, finMesStr);
    return expEvents.reduce((s,e)=>s+Math.abs(e.cuantia),0);
  }

  // Meses de cuota ordinaria (no amortizaciones) que le quedan a un préstamo
  // desde `fecha`, según su tabla de amortización real (respeta amortizaciones
  // parciales que hayan acortado el plazo).
  function _mesesRestantesPrestamo(loan, fecha) {
    return resumenPrestamo(loan).tabla.filter(f => !f.esAmortizacion && f.fecha >= fecha).length;
  }

  // Cuotas básicas con tope: cada préstamo básico cubre como mucho los meses
  // que le quedan (Y), no los `meses` (X) del colchón entero — una cuota que
  // acaba en 2 meses no necesita 6 meses de colchón reservados para ella.
  function _cuotasBasicasConTope(loans, meses, fecha) {
    return (loans||[])
      .filter(l => l.basico && l.activo && !l.simulacion)
      .reduce((s, l) => s + cuotaMensual(l.capital, l.tin, l.meses) * Math.min(meses, _mesesRestantesPrestamo(l, fecha)), 0);
  }

  // Calcular colchón económico: por meses de gastos básicos o cantidad fija.
  // X meses (config.colchonMeses) de gasto básico + min(X,Y) meses de cada
  // cuota básica, donde Y son los meses que le quedan a esa cuota concreta.
  function calcColchon(expenses, config, loans) {
    if (config.colchonTipo === 'fijo' && config.colchonFijo > 0) return config.colchonFijo;
    const totalMes = calcGastoBasicoMensual(expenses);
    const meses = config.colchonMeses||6;
    return totalMes * meses + _cuotasBasicasConTope(loans, meses, _fechaLocal(new Date()));
  }

  // Colchón aplicable en una fecha concreta, respetando la línea temporal de waypoints
  function calcColchonEnFecha(expenses, config, loans, fecha) {
    const puntos = [...(config.colchonPuntos || [])].sort((a, b) => a.fecha.localeCompare(b.fecha));
    const p = puntos.filter(pt => pt.fecha <= fecha).pop();
    if (!p) return calcColchon(expenses, config, loans);
    if (p.tipo === 'fijo') return p.importe || 0;
    const totalMes = calcGastoBasicoMensual(expenses);
    const meses = p.meses || 6;
    return totalMes * meses + _cuotasBasicasConTope(loans, meses, fecha);
  }

  // Target value for a margen de seguridad at a given date (0 = no restriction).
  // fallbackToFirst: if no waypoint precedes 'fecha', use the first waypoint instead of 0.
  // Used by the optimizer so a limit defined with a future start date still applies.
  function calcMargenEnFecha(margen, expenses, config, loans, fecha, fallbackToFirst = false) {
    const puntos = [...(margen.puntos || [])].sort((a, b) => a.fecha.localeCompare(b.fecha));
    const p = puntos.filter(pt => pt.fecha <= fecha).pop() || (fallbackToFirst ? puntos[0] : null);
    if (!p) return 0;
    if (p.tipo === 'fijo') return p.importe || 0;
    const totalMes = calcGastoBasicoMensual(expenses);
    const cuotasBasicas = (loans||[])
      .filter(l => l.basico && l.activo && !l.simulacion)
      .reduce((s, l) => s + cuotaMensual(l.capital, l.tin, l.meses), 0);
    return (totalMes + cuotasBasicas) * (p.meses || 1);
  }

  // Builds a per-account running saldo array parallel to extracto
  // Starting from saldoRealCuenta, applies each event's cuantia to ev.cuenta
  // Efecto de un evento sobre el saldo: negativo si sale dinero. `cuantia` es la
  // MAGNITUD (un gasto de 950 se emite como 950, no como -950) y el signo vive
  // en `delta`, que pone generarExtracto. Sumar `cuantia` a pelo hacia que todas
  // las cuentas subieran siempre, gastos incluidos, y por eso un margen acotado
  // a cuentas concretas no saltaba nunca.
  function efectoEvento(ev) {
    if (typeof ev.delta === 'number') return ev.delta;
    return ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia);
  }

  function saldosPorCuentaEnExtracto(extracto, accounts) {
    const running = {};
    for (const acc of accounts) running[acc._id] = saldoRealCuenta(acc);
    return extracto.map(ev => {
      if (ev.cuenta && running[ev.cuenta] !== undefined) running[ev.cuenta] += efectoEvento(ev);
      return { fecha: ev.fecha, saldos: { ...running } };
    });
  }

  /**
   * Saldo de cada cuenta a lo largo del extracto, con las MISMAS reglas que la
   * línea total de generarExtracto: anclado al saldo real de cada cuenta en la
   * fecha del ancla y, con «Corregir con saldo real», devuelto a su saldo real
   * en cada corrección. Así las líneas por cuenta suman la línea total.
   *
   * saldosPorCuentaEnExtracto (más arriba) arranca cada cuenta con su saldo de
   * HOY al principio del periodo y no ve las correcciones (son del total, sin
   * cuenta): las líneas por cuenta salían desplazadas y sin corregir. Se deja
   * como está porque tiene un gemelo en src/engine/margins.ts con pruebas de
   * paridad.
   *
   * `cuentasActivas`: las mismas que entraron en el extracto (activas y
   * filtradas). Los eventos sin cuenta, o de otra cuenta, no mueven ninguna.
   */
  function saldosPorCuentaAnclados(extracto, cuentasActivas, config) {
    const saldo = {};
    if (cuentasActivas.length === 0) return extracto.map(ev => ({ fecha: ev.fecha, saldos: {} }));
    // Desde dónde se reconstruye hacia atrás el saldo de cada cuenta:
    //  · sin corrección, desde el ancla, igual que la línea total: así suman
    //    exactamente lo mismo en todos los puntos;
    //  · con «Corregir con saldo real», desde la PRIMERA corrección: el ancla
    //    suele estar a meses vista, y deshacer todo lo previsto para cada
    //    cuenta hasta el principio del periodo la hacía derivar miles de euros
    //    (una nómina prevista en la cuenta equivocada se acumulaba mes a mes).
    //    Desde ahí cada cuenta coincide con su saldo real; antes de ella, la
    //    línea total lleva el salto de la corrección y las cuentas no.
    // En modo 'ultimo', el total va hacia delante desde el inicio del periodo y
    // la única corrección es la última: las cuentas, igual (mismo ancla), y en
    // la corrección cada una vuelve a su saldo real.
    const iCorreccion = _correccionSoloUltimo(config) ? -1 : extracto.findIndex(ev => ev.sourceType === 'ajuste-saldo-real');
    const ancla = _anclaSaldo(cuentasActivas, _configAncla(config));
    const fechaBase = iCorreccion >= 0 ? extracto[iCorreccion].fecha : ancla.fecha;
    const antesDeLaBase = iCorreccion >= 0 ? (ev, i) => i < iCorreccion : (ev) => ev.fecha < ancla.fecha;
    for (const a of cuentasActivas) saldo[a._id] = saldoEnFecha(a, fechaBase);
    extracto.forEach((ev, i) => {
      if (!antesDeLaBase(ev, i)) return;
      if (ev.sourceType !== 'ajuste-saldo-real' && ev.cuenta && saldo[ev.cuenta] !== undefined) saldo[ev.cuenta] -= efectoEvento(ev);
    });
    return extracto.map(ev => {
      if (ev.sourceType === 'ajuste-saldo-real') {
        for (const a of cuentasActivas) saldo[a._id] = saldoEnFecha(a, ev.fecha);
      } else if (ev.cuenta && saldo[ev.cuenta] !== undefined) {
        saldo[ev.cuenta] += efectoEvento(ev);
      }
      return { fecha: ev.fecha, saldos: { ...saldo } };
    });
  }

  // Detects when account-group saldo crosses below (or recovers above) each margen target
  function detectarCrucesMargenes(margenes, extracto, saldosPorCuenta, expenses, config, loans) {
    const alertas = [];
    for (const margen of (margenes || []).filter(m => m.activo !== false)) {
      let dentroAlerta = false;
      for (let i = 0; i < extracto.length; i++) {
        const ev = extracto[i];
        const target = calcMargenEnFecha(margen, expenses, config, loans, ev.fecha);
        if (target <= 0) { dentroAlerta = false; continue; }
        const saldo = (!margen.cuentas || margen.cuentas.length === 0)
          ? ev.saldoAcum
          : margen.cuentas.reduce((s, id) => s + (saldosPorCuenta[i]?.saldos?.[id] || 0), 0);
        if (saldo < target && !dentroAlerta) {
          dentroAlerta = true;
          alertas.push({ tipo: 'bajo_margen', fecha: ev.fecha, saldo, target, nombre: margen.nombre, mensaje: `⚠ ${margen.nombre}: ${eur(saldo)} < ${eur(target)} desde ${ev.fecha}` });
        } else if (saldo >= target && dentroAlerta) {
          dentroAlerta = false;
          alertas.push({ tipo: 'recuperacion_margen', fecha: ev.fecha, saldo, target, nombre: margen.nombre, mensaje: `✓ ${margen.nombre}: recuperado el ${ev.fecha}` });
        }
      }
    }
    return alertas;
  }

  // Saldo real actual: último histórico si existe, sino saldoInicial
  function saldoRealCuenta(acc) {
    const hist = [...(acc.historicoSaldos||[])].sort((a,b)=>b.fecha.localeCompare(a.fecha));
    return hist.length > 0 ? hist[0].saldo : (acc.saldoInicial || 0);
  }

  // saldoInicial+fechaInicialSaldo is the authoritative anchor for its date and later.
  // For dates BEFORE the anchor, the anchor doesn't apply — use raw historicoSaldos so
  // that a recently-set saldoInicial (e.g. today's balance) is not wrongly projected
  // back as the starting balance for older dashboardStart dates.
  function saldoEnFecha(acc, fecha) {
    const e = _entradaSaldo(acc, fecha);
    return e ? e.saldo : (fecha >= (acc.fechaInicialSaldo || '') ? (acc.saldoInicial || 0) : 0);
  }

  // La MISMA búsqueda, pero devolviendo también la fecha del dato usado.
  // Hace falta saberla: el saldo de una cuenta no se conoce todos los días, solo
  // en los puntos de control, y anclar la simulación en una fecha posterior al
  // último punto se come todo lo que pasó entre medias (ver _anclaSaldo).
  function _entradaSaldo(acc, fecha) {
    const floor = acc.fechaInicialSaldo || '';

    if (!floor || fecha >= floor) {
      // On or after anchor: anchor supersedes any pre-floor entries.
      // `prioridad`: con la MISMA fecha manda el punto de control, no el ancla.
      // Actualizar el saldo escribe un punto con la fecha de hoy, y en una cuenta
      // cuyo ancla también es hoy el empate lo ganaba el ancla (se apila primero
      // y el orden es estable): el saldo nuevo no se veía. Mismo criterio que
      // calcDesviacion, que indexa por fecha y deja que el punto sobrescriba.
      // Entre dos puntos del mismo día gana el registrado más tarde (índice mayor),
      // que también es lo que hace calcDesviacion al indexar por fecha.
      const entries = [];
      if (floor) entries.push({ fecha: floor, saldo: acc.saldoInicial || 0, prioridad: -1 });
      (acc.historicoSaldos || []).forEach((h, i) => {
        if (h.fecha >= floor) entries.push({ ...h, prioridad: i });
      });
      entries.sort((a,b) => b.fecha.localeCompare(a.fecha) || b.prioridad - a.prioridad);
      return entries.find(h => h.fecha <= fecha) || null;
    } else {
      // Before anchor: use historicoSaldos as-is — saldoInicial belongs to a later date
      const hist = [...(acc.historicoSaldos||[])].sort((a,b) => b.fecha.localeCompare(a.fecha));
      return hist.find(h => h.fecha <= fecha) || null;
    }
  }

  // Fecha del último saldo REAL conocido en o antes de `fecha`, mirando todas las
  // cuentas. '' si ninguna tiene dato.
  function fechaUltimoSaldoConocido(cuentas, fecha) {
    let ultima = '';
    for (const a of cuentas) {
      const e = _entradaSaldo(a, fecha);
      if (e && e.fecha > ultima) ultima = e.fecha;
    }
    return ultima;
  }

  // Ancla de la simulación: DÓNDE y CON QUÉ saldo se empieza a proyectar.
  //
  // La fecha pedida (fechaReferencia, recortada a la ventana) casi nunca cae en
  // un punto de control: los saldos reales se conocen por semanas. Antes se
  // cogía el saldo del último punto y se colgaba de la fecha pedida, y todo lo
  // que hubiera pasado entre el punto y esa fecha desaparecía: ni estaba en el
  // saldo (el punto es anterior) ni se proyectaba (los eventos previos al inicio
  // del periodo no se generan). Con la ventana empezando el 1 de agosto y el
  // último punto el 26 de julio, una nómina del 31 se esfumaba y la línea
  // estimada arrancaba dos mil euros por debajo de la real.
  //
  // Así que el ancla es la fecha donde el saldo es DATO, y el hueco hasta la
  // fecha pedida se cubre proyectando (que es justo lo que hace el motor con
  // cualquier otro tramo sin datos reales).
  //
  // La fecha pedida NO se recorta al inicio de la ventana: si «Simulación
  // desde» es anterior, se proyecta desde ella igualmente (generarExtracto ya
  // genera los eventos desde el ancla y luego recorta). Recortándola, la
  // previsión se anclaba en un sitio distinto según el periodo mirado y la
  // misma fecha daba otro saldo con ±12 meses que con ±24.
  function _anclaSaldo(cuentasActivas, config) {
    const raw = config.fechaReferencia || config.dashboardStart;
    const pedida = raw > config.dashboardEnd ? config.dashboardEnd : raw;
    const saldo = cuentasActivas.reduce((s, a) => s + saldoEnFecha(a, pedida), 0);
    const conocida = fechaUltimoSaldoConocido(cuentasActivas, pedida);
    // Entre `conocida` y `pedida` no hay ningún punto de control (`conocida` es
    // el último), así que el saldo es el mismo en las dos fechas: solo se mueve
    // el ancla a donde el dato es real.
    return { fecha: conocida && conocida < pedida ? conocida : pedida, saldo, pedida };
  }

  // Núcleo bidireccional: retrocede desde fechaReferencia hacia dashboardStart invirtiendo
  // los movimientos, y proyecta hacia adelante desde fechaReferencia con normalidad.
  // fechaReferencia es el ancla donde el saldo real es conocido (saldoEnFecha).
  function _aplicarSaldoRef(sortedEvents, cuentasActivas, config) {
    const ancla = _anclaSaldo(cuentasActivas, config);
    const fechaRef = ancla.fecha;
    const saldoRef = ancla.saldo;

    const past   = sortedEvents.filter(e => e.fecha <  fechaRef);
    const future = sortedEvents.filter(e => e.fecha >= fechaRef);

    // Hacia atrás: empezamos en saldoRef y deshacemos cada evento
    // saldoAcum[i] = saldo DESPUÉS del evento i (orden cronológico)
    const pastResult = [];
    let saldo = saldoRef;
    for (const ev of [...past].reverse()) {
      const d = ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia);
      pastResult.unshift({ ...ev, delta: d, saldoAcum: saldo });
      saldo -= d;
    }

    // Hacia adelante: desde saldoRef aplicamos normalmente
    const futureResult = [];
    saldo = saldoRef;
    for (const ev of future) {
      const d = ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia);
      saldo += d;
      futureResult.push({ ...ev, delta: d, saldoAcum: saldo });
    }

    return [...pastResult, ...futureResult];
  }

  // ── Previsión corregida con saldo real ──────────────────────────────────────
  // Sin corregir, la línea de saldo sale de UN solo saldo real (el ancla) y todo
  // lo demás se proyecta: el error de cada mes se arrastra a los siguientes.
  // Corregida (toggle «Corregir con saldo real», `config.corregirConSaldoReal`),
  // una vez al mes —en la última fecha del mes con algún saldo real— el saldo
  // vuelve al real y la previsión sigue desde ahí: si en enero se preveían
  // 1000 € y hubo 800, febrero parte de 800.
  //
  // El saldo real de una fecha es la suma de `saldoEnFecha` de las cuentas, la
  // misma regla que la serie «Histórico» y que el ancla: la línea corregida pasa
  // justo por los puntos reales en los que se corrige. (Una primera versión
  // corregía cuenta a cuenta: con varias cuentas el mismo día la línea pintaba
  // picos con los totales intermedios, y una cuenta sin actualizar seguía
  // sumando lo previsto para ella y la línea se separaba del histórico.)
  //
  // Cada corrección es UN evento por fecha, `tipo: 'ajuste'`,
  // `sourceType: 'ajuste-saldo-real'`, sin cuenta (`cuenta: ''`: las vistas por
  // cuenta no lo reparten), con el salto en `delta` y lo previsto y lo real en
  // `saldoPrevisto` / `saldoReal`. Mueve el saldo y no cuenta como ingreso ni
  // como gasto en ningún sitio: todo lo que suma ingresos o gastos filtra por
  // `tipo`. Convención de siempre: un saldo real con fecha D es el saldo al
  // EMPEZAR ese día.
  // ── Dos maneras de corregir con el saldo real ───────────────────────────────
  // `config.modoCorreccion`:
  //  · 'ultimo' (la de «Corregir con saldo real» en pantalla, por defecto): la
  //    previsión va HACIA DELANTE desde el inicio del periodo (anclada a su
  //    saldo real) y se corrige UNA sola vez, en el último saldo real conocido.
  //    Antes de ese punto se ve cuánto se desvió la previsión; desde él, sigue
  //    del saldo real y no arrastra error. La corrección lleva el total de la
  //    diferencia (`delta`, `saldoPrevisto`, `saldoReal`).
  //  · 'ciclo': una corrección por ciclo de cobro (_corregirConSaldoReal). Es
  //    lo que necesita la medida de la precisión (engine/precision-saldo): el
  //    error de cada ciclo por separado.
  function _correccionSoloUltimo(config) {
    return !!config.corregirConSaldoReal && config.modoCorreccion !== 'ciclo';
  }
  /**
   * El ancla de la previsión en modo 'ultimo' (se proyecta hacia delante hasta
   * el último saldo real): «Simulación desde» si es una fecha pasada —fija,
   * así la línea es la misma mire el periodo que se mire—; si no (por defecto
   * es hoy), el inicio del periodo.
   */
  function _configAncla(config) {
    if (!_correccionSoloUltimo(config)) return config;
    const ref = config.fechaReferencia;
    const hoy = _fechaLocal(new Date());
    return { ...config, fechaReferencia: ref && ref < hoy ? ref : config.dashboardStart };
  }

  function _corregirEnUltimoSaldoReal(eventos, cuentasActivas, config) {
    if (eventos.length === 0) return eventos;
    const hoy = _fechaLocal(new Date());
    const limite = config.dashboardEnd < hoy ? config.dashboardEnd : hoy;
    const fecha = fechaUltimoSaldoConocido(cuentasActivas, limite);
    if (!fecha) return eventos;
    const real = cuentasActivas.reduce((s, a) => s + saldoEnFecha(a, fecha), 0);
    // Al final del día del saldo real: después de lo previsto para ese día.
    let k = eventos.findIndex(e => e.fecha > fecha);
    if (k < 0) k = eventos.length;
    const deltaDe = ev => (typeof ev.delta === 'number' ? ev.delta : (ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia)));
    const previsto = k > 0 ? eventos[k - 1].saldoAcum : eventos[0].saldoAcum - deltaDe(eventos[0]);
    const salto = Math.abs(real - previsto) < 0.005 ? 0 : real - previsto;
    const correccion = {
      fecha, concepto: 'Corrección con saldo real',
      cuantia: Math.abs(salto), tipo: 'ajuste', tags: [], cuenta: '',
      sourceId: `saldo-real_${fecha}`, sourceType: 'ajuste-saldo-real',
      delta: salto, saldoPrevisto: previsto, saldoReal: real, saldoAcum: real,
      // Sin «desde»: no es la corrección de un ciclo, y la medida de la
      // precisión no debe contarla como tal.
      desdeSaldoReal: null,
      correccionUnica: true,
    };
    return [
      ...eventos.slice(0, k),
      correccion,
      ...eventos.slice(k).map(e => ({ ...e, saldoAcum: e.saldoAcum + salto })),
    ];
  }

  /** Días de margen alrededor de cada cobro en los que no se corrige: la nómina real puede llegar un poco antes o después que la prevista. */
  const MARGEN_COBRO_DIAS = 2;

  function _sumarDiasISO(fecha, dias) {
    const d = new Date(fecha + 'T00:00:00');
    d.setDate(d.getDate() + dias);
    return _fechaLocal(d);
  }

  /**
   * Fechas en que «entra el sueldo» según la previsión: los cobros de las
   * nóminas (sin la retribución flexible, que no pasa por la cuenta). Si no
   * hay nóminas, el ingreso recurrente más grande dado de alta en Gastos e
   * Ingresos (lo normal cuando el sueldo se apunta ahí). Ordenadas y sin
   * repetir; vacío si no hay nada que parezca un sueldo.
   */
  function _fechasDeCobro(eventos) {
    let cobros = eventos.filter(e => e.sourceType === 'nomina' && e.tipo === 'ingreso' && !(e.tags || []).includes('retribucion-flexible'));
    if (cobros.length === 0) {
      const porFuente = new Map();
      for (const e of eventos) {
        if (e.sourceType !== 'expense' || e.tipo !== 'ingreso') continue;
        const f = porFuente.get(e.sourceId) || { total: 0, eventos: [] };
        f.total += Math.abs(e.cuantia); f.eventos.push(e);
        porFuente.set(e.sourceId, f);
      }
      // Solo los que se repiten (al menos 3 veces): un ingreso suelto no marca ciclos.
      const candidatos = [...porFuente.values()].filter(f => f.eventos.length >= 3).sort((a, b) => b.total - a.total);
      cobros = candidatos[0]?.eventos || [];
    }
    return [...new Set(cobros.map(e => e.fecha))].sort();
  }

  function _corregirConSaldoReal(eventos, cuentasActivas, config) {
    const deltaDe = ev => (typeof ev.delta === 'number' ? ev.delta : (ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia)));
    // Saldo justo antes del primer evento: lo que dice la línea sin corregir.
    let saldo = eventos.length ? eventos[0].saldoAcum - deltaDe(eventos[0]) : _anclaSaldo(cuentasActivas, config).saldo;

    // Puntos de corrección. Con nómina (o un ingreso mensual que haga de
    // sueldo), UNO por ciclo de cobro: el último saldo real entre un cobro y el
    // siguiente, dejando unos días de margen a cada lado. Corregir justo antes
    // del cobro, o el día en que la nómina real se retrasa o se adelanta un día
    // respecto a la prevista, comparaba un saldo «sin nómina» con una previsión
    // «con nómina» (o al revés): la línea daba un salto de una nómina entera
    // y lo devolvía al cobrar. Sin nada que parezca un sueldo, como antes: el
    // último saldo real de cada mes.
    const primero = eventos.length ? eventos[0].fecha : config.dashboardStart;
    const fechasReales = new Set();
    for (const a of cuentasActivas) {
      const fechas = (a.historicoSaldos || []).map(h => h.fecha);
      if (a.fechaInicialSaldo) fechas.push(a.fechaInicialSaldo);
      for (const f of fechas) if (f && f >= primero && f <= config.dashboardEnd) fechasReales.add(f);
    }
    const reales = [...fechasReales].sort();
    const cobros = _fechasDeCobro(eventos);
    const elegidas = [];
    if (cobros.length > 0) {
      for (let i = 0; i < cobros.length; i++) {
        const desde = _sumarDiasISO(cobros[i], MARGEN_COBRO_DIAS);
        const hasta = i + 1 < cobros.length ? _sumarDiasISO(cobros[i + 1], -MARGEN_COBRO_DIAS) : config.dashboardEnd;
        const enCiclo = reales.filter(f => f >= desde && f <= hasta);
        if (enCiclo.length) elegidas.push(enCiclo[enCiclo.length - 1]);
      }
    } else {
      const ultimoDelMes = {};
      for (const f of reales) {
        const mes = f.slice(0, 7);
        if (!ultimoDelMes[mes] || f > ultimoDelMes[mes]) ultimoDelMes[mes] = f;
      }
      elegidas.push(...Object.values(ultimoDelMes));
    }
    const puntos = [...new Set(elegidas)].sort()
      .map(f => ({ fecha: f, saldo: cuentasActivas.reduce((s, a) => s + saldoEnFecha(a, f), 0) }));

    const out = [];
    let i = 0;
    // Fecha del saldo real anterior: el error de cada corrección es el de una
    // previsión hecha desde ahí (null en la primera, que parte del ancla).
    let anterior = null;
    // También se apuntan las correcciones de 0 €: un mes en que la previsión
    // acertó es un dato más para medir la precisión (engine/precision-saldo).
    // La gráfica solo pinta las que mueven el saldo.
    const corregir = p => {
      const salto = Math.abs(p.saldo - saldo) < 0.005 ? 0 : p.saldo - saldo;
      const previsto = saldo;
      saldo = p.saldo;
      out.push({
        fecha: p.fecha, concepto: 'Corrección con saldo real',
        cuantia: Math.abs(salto), tipo: 'ajuste', tags: [], cuenta: '',
        sourceId: `saldo-real_${p.fecha}`, sourceType: 'ajuste-saldo-real',
        delta: salto, saldoPrevisto: previsto, saldoReal: p.saldo, saldoAcum: saldo,
        desdeSaldoReal: anterior,
      });
      anterior = p.fecha;
    };
    for (const ev of eventos) {
      while (i < puntos.length && puntos[i].fecha <= ev.fecha) corregir(puntos[i++]);
      const d = deltaDe(ev);
      saldo += d;
      out.push({ ...ev, delta: d, saldoAcum: saldo });
    }
    while (i < puntos.length) corregir(puntos[i++]);
    return out;
  }

  // Recomputa saldoAcum sobre un array de eventos ya existente (p.ej. tras aplicar inflación).
  function recomputarSaldoAcum(events, accounts, config, filtroAccounts=null) {
    const cuentasActivas = accounts.filter(a => a.activo && (!filtroAccounts || filtroAccounts.length===0 || filtroAccounts.includes(a._id)));
    return _aplicarSaldoRef([...events].sort((a,b) => a.fecha.localeCompare(b.fecha)), cuentasActivas, config);
  }

  // Extra paga months for nPagas > 12: June(5), December(11), March(2), September(8)
  const _EXTRA_PAGA_MONTHS = [5, 11, 2, 8];

  function proyectarNominas(nominas, config, dateStart, dateEnd, filtroAccounts=null, inflacionPeriodos=[]) {
    const events = [];
    const tramos = config.tramos_irpf || [[0,19],[12450,24],[20200,30],[35200,37],[60000,45],[300000,47]];
    const dS = new Date(dateStart+'T00:00:00');
    const dE = new Date(dateEnd+'T00:00:00');
    const usarIPC = inflacionPeriodos.length > 0;

    // Group nóminas by grupoNomina for IRPF marginal stacking.
    // Nóminas without a group (empty string) are standalone.
    const grupos = {};
    for (const nom of nominas) {
      const g = nom.grupoNomina || '';
      if (!grupos[g]) grupos[g] = [];
      grupos[g].push(nom);
    }
    // Sort each group by base bruto descending so higher-earners stack first
    for (const g of Object.keys(grupos)) {
      grupos[g].sort((a, b) => (b.bruto || 0) - (a.bruto || 0));
    }

    // Returns the IPC-adjusted bruto anual for nom at a given payment date.
    // Counts how many annual IPC update months have passed since the nómina start.
    function brutoAjustado(nom, fechaStr) {
      if (!usarIPC || !nom.mesActualizacionIPC) return nom.bruto || 0;
      const startStr = nom.fechaInicio || dateStart;
      const startD   = new Date(startStr + 'T00:00:00');
      const payD     = new Date(fechaStr  + 'T00:00:00');
      let nUpdates   = 0;
      for (let y = startD.getFullYear(); y <= payD.getFullYear(); y++) {
        const ud = new Date(y, (nom.mesActualizacionIPC - 1), 1);
        if (ud > startD && ud <= payD) nUpdates++;
      }
      if (nUpdates === 0) return nom.bruto || 0;
      // Compound nUpdates full years of inflation from the nómina start
      const toDate = _fechaLocal(new Date(startD.getFullYear() + nUpdates, 0, 1));
      return (nom.bruto || 0) * calcFactorInflacion(inflacionPeriodos, startStr, toDate);
    }

    // Returns the IRPF anual for nom at a payment date, accounting for group stacking.
    // Uses the tramos for the year of the payment date (per-year fiscal tables).
    // Retribución flexible (art. 42 LIRPF) reduces the taxable base: the monthly importe
    // of each component × 12 is subtracted from bruto before applying brackets.
    function irpfAnualNomina(nom, fechaStr) {
      const bruto = brutoAjustado(nom, fechaStr);
      const flexAnual = (nom.retribucionFlexible || []).reduce((s, c) => s + (c.importe || 0) * 12, 0);
      const baseIRPF = Math.max(0, bruto - flexAnual);
      // Manual: % applies to cash base (bruto − flex), not full bruto
      if (nom.irpfModo === 'manual') return baseIRPF * ((nom.irpfPct || 0) / 100);
      const tramosYear = tramosIRPFParaAño(parseInt(fechaStr.slice(0, 4)));
      const g = nom.grupoNomina || '';
      if (!g) return calcIRPF(calcBaseImponibleTrabajo(bruto, flexAnual), tramosYear);
      // Group: deductions applied at group level, distributed proportionally to preserve marginal rates
      const groupNoms      = grupos[g].filter(n => n.activo);
      const totalBruto     = groupNoms.reduce((s, n) => s + brutoAjustado(n, fechaStr), 0);
      const totalFlex      = groupNoms.reduce((s, n) => s + (n.retribucionFlexible || []).reduce((ss, c) => ss + (c.importe || 0) * 12, 0), 0);
      const totalBaseIRPF  = Math.max(0, totalBruto - totalFlex);
      const groupImponible = calcBaseImponibleTrabajo(totalBruto, totalFlex);
      const nomBase        = Math.max(0, bruto - flexAnual);
      const nomImponible   = totalBaseIRPF > 0 ? groupImponible * (nomBase / totalBaseIRPF) : 0;
      const imponibleAcum  = groupNoms
        .filter(n => n._id !== nom._id && (n.bruto || 0) > (nom.bruto || 0))
        .reduce((s, n) => {
          const nFlex = (n.retribucionFlexible || []).reduce((ss, c) => ss + (c.importe || 0) * 12, 0);
          const nBase = Math.max(0, brutoAjustado(n, fechaStr) - nFlex);
          return s + (totalBaseIRPF > 0 ? groupImponible * (nBase / totalBaseIRPF) : 0);
        }, 0);
      return calcIRPF(imponibleAcum + nomImponible, tramosYear) - calcIRPF(imponibleAcum, tramosYear);
    }

    for (const nom of nominas) {
      if (!nom.activo) continue;
      const cuenta = nom.cuenta || 'default';
      if (filtroAccounts && filtroAccounts.length > 0 && !filtroAccounts.includes(cuenta)) continue;

      const nPagas = Math.max(1, nom.nPagas || 12);
      const dI = new Date((nom.fechaInicio || dateStart)+'T00:00:00');
      const dF = nom.fechaFin ? new Date(nom.fechaFin+'T00:00:00') : dE;

      // Bruto and IRPF are computed per-payment to account for IPC adjustment and group stacking
      const _flexTipoLabel = t => ({ transporte: 'Transporte', restaurante: 'Restaurante', otros: 'Beneficio' }[t] || t);
      const pushPago = (fecha) => {
        const bruto    = brutoAjustado(nom, fecha);
        const irpf     = irpfAnualNomina(nom, fecha);
        // Cash portion = bruto minus flex components (benefit in kind, non-cash)
        const flexAnual    = (nom.retribucionFlexible || []).reduce((s, c) => s + (c.importe || 0) * 12, 0);
        const brutoCash    = Math.max(0, bruto - flexAnual);
        // SS employee contribution applied to cash base (flex benefits are SS-exempt under art.42)
        const ssPct        = (nom.ssPct ?? 6.35) / 100;
        const ssAnual      = brutoCash * ssPct;
        const brutoCashPorPaga = brutoCash / nPagas;
        const irpfPorPaga  = irpf / nPagas;
        const ssPorPaga    = ssAnual / nPagas;
        const ingresoPorPaga = nom.representacion === 'simplificado'
          ? (brutoCashPorPaga - ssPorPaga - irpfPorPaga)
          : brutoCashPorPaga;
        events.push({ fecha, concepto: nom.nombre, cuantia: ingresoPorPaga, tipo: 'ingreso', cuenta, tags: nom.tags||[], sourceId: nom._id, sourceType: 'nomina' });
        if (nom.representacion === 'detallado') {
          if (ssPorPaga > 0) events.push({ fecha, concepto: `SS ${nom.nombre}`, cuantia: ssPorPaga, tipo: 'gasto', cuenta, tags: ['seguridad-social','fiscal'], sourceId: nom._id+'_ss', sourceType: 'nomina' });
          if (irpfPorPaga > 0) events.push({ fecha, concepto: `IRPF ${nom.nombre}`, cuantia: irpfPorPaga, tipo: 'gasto', cuenta, tags: ['irpf','fiscal'], sourceId: nom._id+'_irpf', sourceType: 'nomina' });
        }
        // Flex recharges: monthly credit to each benefit card account
        for (const comp of (nom.retribucionFlexible || [])) {
          if (!comp.cuenta || !(comp.importe > 0)) continue;
          if (filtroAccounts && filtroAccounts.length > 0 && !filtroAccounts.includes(comp.cuenta)) continue;
          events.push({ fecha, concepto: `${nom.nombre} — ${_flexTipoLabel(comp.tipo)}`, cuantia: comp.importe, tipo: 'ingreso', cuenta: comp.cuenta, tags: ['retribucion-flexible', comp.tipo], sourceId: `${nom._id}_flex_${comp._id||comp.tipo}`, sourceType: 'nomina' });
        }
      };

      if (nPagas <= 12) {
        // Equally-spaced payments: step = floor(12/nPagas) months
        const step = nPagas === 12 ? 1 : Math.round(12 / nPagas);
        const dayOfMonth = dI.getDate();
        let { year, month } = _arranqueMensual(dI, dS, step);
        for (let iter = 0; iter < 300; iter++) {
          const lastDay = new Date(year, month+1, 0).getDate();
          const d = new Date(year, month, Math.min(dayOfMonth, lastDay));
          if (d > dE || d > dF) break;
          if (d >= dS && d >= dI) pushPago(_fechaLocal(d));
          month += step;
          if (month >= 12) { year += Math.floor(month/12); month = month % 12; }
        }
      } else {
        // 12 regular monthly payments + (nPagas-12) additional extra pagas
        const nExtra = nPagas - 12;
        const dayOfMonth = dI.getDate();
        let { year, month } = _arranqueMensual(dI, dS, 1);
        for (let iter = 0; iter < 300; iter++) {
          const lastDay = new Date(year, month+1, 0).getDate();
          const d = new Date(year, month, Math.min(dayOfMonth, lastDay));
          if (d > dE || d > dF) break;
          if (d >= dS && d >= dI) pushPago(_fechaLocal(d));
          month++;
          if (month >= 12) { year++; month = 0; }
        }
        // Extra pagas on day 15 of their designated months (in addition to regular)
        const yStart = Math.max(dI.getFullYear(), dS.getFullYear());
        const yEnd   = Math.min((nom.fechaFin ? dF : dE).getFullYear(), dE.getFullYear());
        for (let y = yStart; y <= yEnd; y++) {
          for (const em of _EXTRA_PAGA_MONTHS.slice(0, nExtra)) {
            const d = new Date(y, em, 15);
            if (d >= dS && d <= dE && d >= dI && d <= dF) pushPago(_fechaLocal(d));
          }
        }
      }
    }
    return events;
  }

  // ── Inflación: gasto incremental por encarecimiento del coste de vida ────────
  // Para cada mes, calcula cuánto más cuesta (en términos reales) la cesta de gastos
  // respecto a su precio base, acumulando inflación desde la fecha de inicio del gasto.
  function proyectarInflacionGastos(expenses, inflacionPeriodos, dateStart, dateEnd, filtroAccounts=null, principalCuenta='default') {
    const events = [];
    if (!inflacionPeriodos || inflacionPeriodos.length === 0) return events;
    const dS      = new Date(dateStart + 'T00:00:00');
    const dE      = new Date(dateEnd   + 'T00:00:00');
    const hoyStr  = _fechaLocal(new Date());
    const gastosMensuales = expenses.filter(e =>
      e.activo && e.tipo === 'gasto' && e.tipoFrecuencia === 'mensual'
    );
    let d = new Date(dS.getFullYear(), dS.getMonth(), 1);
    while (d <= dE) {
      const year = d.getFullYear(), month = d.getMonth();
      const mesLabel = year + '-' + String(month + 1).padStart(2, '0');
      const mesIni   = mesLabel + '-01';
      const mesFin   = _fechaLocal(new Date(year, month + 1, 0));
      const mesMid   = _fechaLocal(new Date(year, month, 15));
      let totalInflacion = 0;
      for (const exp of gastosMensuales) {
        if (filtroAccounts && filtroAccounts.length > 0 && !filtroAccounts.includes(exp.cuenta || 'default')) continue;
        if (exp.fechaInicio && exp.fechaInicio > mesFin) continue;
        if (exp.fechaFin    && exp.fechaFin < mesIni)    continue;
        const base   = exp.fechaInicio || hoyStr;
        const factor = calcFactorInflacion(inflacionPeriodos, base, mesMid);
        if (factor <= 1) continue;
        const freq = Math.max(1, exp.frecuencia || 1);
        totalInflacion += exp.cuantia * (factor - 1) / freq;
      }
      if (totalInflacion > 0.01) {
        events.push({
          fecha: mesMid, concepto: 'Incremento coste de vida', cuantia: totalInflacion,
          tipo: 'gasto', tags: ['inflacion'], cuenta: principalCuenta,
          sourceId: 'inflacion_vida_' + mesLabel, sourceType: 'inflacion',
        });
      }
      d = new Date(year, month + 1, 1);
    }
    return events;
  }

  // ── Inflación: pérdida de poder adquisitivo de los ahorros ───────────────────
  // Para cada mes, calcula la erosión del saldo por la inflación.
  // Reserva para imprevistos (toggle «Contar con la estimación de imprevistos»).
  // La estimación (media de lo marcado como imprevisto en los 12 meses
  // anteriores) la calcula el motor de meses (src/engine/mes.ts) y llega por
  // `config.reservaImprevistos`: { mediaMensual, hoy, pendienteMesActual }.
  // Solo mira al futuro: en el mes en curso aparta lo que falta hasta la media
  // (fechado hoy), y desde el mes siguiente la media entera el día 1 de cada mes.
  // Es un gasto previsto más: baja el saldo proyectado, el mínimo y las alertas.
  function proyectarReservaImprevistos(reserva, dateStart, dateEnd, principalCuenta='default') {
    const events = [];
    if (!reserva || !(reserva.mediaMensual > 0) || !reserva.hoy) return events;
    const hoy = reserva.hoy;
    const ev = (fecha, cuantia) => {
      if (fecha < dateStart || fecha > dateEnd || fecha < hoy || !(cuantia > 0.004)) return;
      events.push({
        fecha, concepto: 'Imprevistos estimados', cuantia: Math.round(cuantia * 100) / 100,
        tipo: 'gasto', tags: ['imprevisto'], cuenta: principalCuenta,
        sourceId: 'imprevistos_' + fecha.slice(0, 7), sourceType: 'imprevisto-estimado',
      });
    };
    ev(hoy, reserva.pendienteMesActual ?? reserva.mediaMensual);
    const [y0, m0] = hoy.split('-').map(Number);
    for (let d = new Date(y0, m0, 1); _fechaLocal(d) <= dateEnd; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
      ev(_fechaLocal(d), reserva.mediaMensual);
    }
    return events;
  }

  function proyectarPerdidaAhorro(saldoInicial, inflacionPeriodos, dateStart, dateEnd, principalCuenta='default') {
    const events = [];
    if (!inflacionPeriodos || inflacionPeriodos.length === 0 || saldoInicial <= 0) return events;
    const dS     = new Date(dateStart + 'T00:00:00');
    const dE     = new Date(dateEnd   + 'T00:00:00');
    const sorted = [...inflacionPeriodos].sort((a, b) => a.year - b.year);
    let d = new Date(dS.getFullYear(), dS.getMonth(), 1);
    while (d <= dE) {
      const year = d.getFullYear(), month = d.getMonth();
      const mesLabel = year + '-' + String(month + 1).padStart(2, '0');
      const mesMid   = _fechaLocal(new Date(year, month, 15));
      const candidates = sorted.filter(r => r.year <= year);
      const record     = candidates.length > 0 ? candidates[candidates.length - 1] : sorted[0];
      const tasaAnual  = record ? record.tasa / 100 : 0;
      const tasaMensual = Math.pow(1 + tasaAnual, 1 / 12) - 1;
      const perdida = saldoInicial * tasaMensual;
      if (perdida > 0.01) {
        events.push({
          fecha: mesMid, concepto: 'Pérdida ahorro por inflación', cuantia: perdida,
          tipo: 'gasto', tags: ['inflacion'], cuenta: principalCuenta,
          sourceId: 'inflacion_ahorro_' + mesLabel, sourceType: 'inflacion',
        });
      }
      d = new Date(year, month + 1, 1);
    }
    return events;
  }

  // Proyecta las aportaciones programadas (planAportaciones) de fondos e inversiones.
  // Genera pares gasto/ingreso: salida de cuentaOrigen + entrada al fondo.
  function proyectarAportaciones(accounts, dateStart, dateEnd, filtroAccounts=null) {
    const events = [];
    const dS = new Date(dateStart+'T00:00:00'), dE = new Date(dateEnd+'T00:00:00');
    for (const acc of accounts) {
      const modelo = acc.modeloFondo || (acc.esFondoPension ? 'pension' : 'cuenta');
      if (modelo === 'cuenta' || !acc.activo) continue;
      const plan = acc.planAportaciones || [];
      for (const ap of plan) {
        if (!ap.importe || ap.importe <= 0) continue;
        const dI = new Date((ap.fechaInicio || dateStart)+'T00:00:00');
        const dF = ap.fechaFin ? new Date(ap.fechaFin+'T00:00:00') : dE;
        const origen = ap.cuentaOrigen || 'default';
        const addO = !filtroAccounts || !filtroAccounts.length || filtroAccounts.includes(origen);
        const addD = !filtroAccounts || !filtroAccounts.length || filtroAccounts.includes(acc._id);
        const tag  = modelo === 'pension' ? 'pension' : 'capital-mobiliario';
        const pushAport = (fecha) => {
          if (addO) events.push({ fecha, concepto:`Aportación → ${acc.nombre}`, cuantia: ap.importe, tipo:'gasto',   tags:['aportacion','transferencia',tag], cuenta: origen,  sourceId: ap._id, sourceType:'aportacion-out' });
          if (addD) events.push({ fecha, concepto:`Aportación ${acc.nombre} (${ap.periodicidad||'mensual'})`, cuantia: ap.importe, tipo:'ingreso', tags:['aportacion','transferencia',tag], cuenta: acc._id, sourceId: ap._id, sourceType:'aportacion-in'  });
        };
        const freq = { mensual:1, trimestral:3, semestral:6, anual:12 }[ap.periodicidad||'mensual'] || 1;
        let { year, month } = _arranqueMensual(dI, dS, freq);
        const maxIter = Math.ceil(240/freq)+2;
        for (let i=0; i<maxIter; i++) {
          const maxDay = new Date(year, month+1, 0).getDate();
          const fe = _fechaLocal(new Date(year, month, Math.min(dI.getDate(), maxDay)));
          const dE2 = new Date(fe+'T00:00:00');
          if (dE2 > dE || dE2 > dF) break;
          if (dE2 >= dS && dE2 >= dI) pushAport(fe);
          month += freq; if (month>=12){year+=Math.floor(month/12);month=month%12;}
        }
      }
    }
    return events;
  }

  function generarExtracto(loans, expenses, accounts, config, filtroAccounts=null, nominas=[], inflacionPeriodos=[]) {
    const gastos = expenses.filter(e=>e.tipo!=='transferencia');
    const transferencias = expenses.filter(e=>e.tipo==='transferencia');
    const cuentasActivas = accounts.filter(a => a.activo && (!filtroAccounts || filtroAccounts.length===0 || filtroAccounts.includes(a._id)));
    // Se proyecta desde el ancla, que puede ser anterior al inicio del periodo:
    // ese tramo es el que cubre el hueco entre el último saldo real y la fecha
    // desde la que se simula. Al final se recorta al periodo, así que el
    // extracto que sale de aquí sigue conteniendo solo la ventana pedida.
    const cfgAncla = _configAncla(config);
    const ancla  = _anclaSaldo(cuentasActivas, cfgAncla);
    const desde  = ancla.fecha < config.dashboardStart ? ancla.fecha : config.dashboardStart;
    const hasta  = config.dashboardEnd;
    let allEvents = [];
    allEvents = allEvents.concat(proyectarGastos(gastos, desde, hasta, filtroAccounts));
    allEvents = allEvents.concat(proyectarPrestamos(loans, desde, hasta, filtroAccounts));
    allEvents = allEvents.concat(proyectarTransferencias(transferencias, desde, hasta, filtroAccounts));
    allEvents = allEvents.concat(proyectarAportaciones(accounts, desde, hasta, filtroAccounts));
    const intereses = proyectarInteresesCuentas(accounts, desde, hasta, filtroAccounts, allEvents);
    allEvents = allEvents.concat(intereses);
    allEvents = allEvents.concat(proyectarRetencionesFiscales(expenses, config, desde, hasta, filtroAccounts));
    allEvents = allEvents.concat(proyectarNominas(nominas, config, desde, hasta, filtroAccounts, inflacionPeriodos));
    // When inflation module is active, add cost-of-living increase and savings erosion events
    if (config.usarInflacion && inflacionPeriodos.length > 0) {
      const principalId = (accounts.find(a => a.activo && a.esCuentaPrincipal) || accounts.find(a => a.activo) || {_id:'default'})._id;
      allEvents = allEvents.concat(proyectarInflacionGastos(gastos, inflacionPeriodos, desde, hasta, filtroAccounts, principalId));
      const saldoIni = cuentasActivas.reduce((s, a) => s + saldoEnFecha(a, config.dashboardStart), 0);
      allEvents = allEvents.concat(proyectarPerdidaAhorro(saldoIni, inflacionPeriodos, desde, hasta, principalId));
    }
    if (config.reservaImprevistos) {
      const principal = cuentasActivas.find(a => a.esCuentaPrincipal) || cuentasActivas[0];
      if (principal) allEvents = allEvents.concat(proyectarReservaImprevistos(config.reservaImprevistos, desde, hasta, principal._id));
    }
    allEvents.sort((a,b) => a.fecha.localeCompare(b.fecha));
    let conSaldo = _aplicarSaldoRef(allEvents, cuentasActivas, cfgAncla);
    if (config.corregirConSaldoReal) {
      conSaldo = _correccionSoloUltimo(config)
        ? _corregirEnUltimoSaldoReal(conSaldo, cuentasActivas, config)
        : _corregirConSaldoReal(conSaldo, cuentasActivas, config);
    }
    return conSaldo.filter(e => e.fecha >= config.dashboardStart);
  }

  function saldoHoy(extracto, accounts, filtroAccounts=null) {
    const today = _fechaLocal(new Date());
    // Saldo base = último histórico real (o saldoInicial si no hay histórico)
    const cuentasActivas = accounts.filter(a => a.activo && (!filtroAccounts || filtroAccounts.length===0 || filtroAccounts.includes(a._id)));
    let saldo = cuentasActivas.reduce((s, a) => s + saldoRealCuenta(a), 0);
    const past = extracto.filter(e=>e.fecha<=today);
    if (past.length===0) return saldo;
    return past[past.length-1].saldoAcum;
  }

  function sumarPorTags(extracto, tipo) {
    const m=new Map();
    for (const ev of extracto) {
      if (ev.tipo!==tipo) continue;
      if (ev.sourceType==='transfer-out'||ev.sourceType==='transfer-in'||ev.sourceType==='loan-amort') continue; // skip transfers and amortizations
      for (const t of (ev.tags||['sin_tag'])) m.set(t,(m.get(t)||0)+Math.abs(ev.cuantia));
    }
    return m;
  }

  function mediaMensualGastos(extracto, config) {
    const totalGastos = extracto.filter(e=>e.tipo==='gasto'&&e.sourceType!=='loan-amort').reduce((s,e)=>s+Math.abs(e.cuantia),0);
    const dS = new Date(config.dashboardStart+'T00:00:00');
    const dE = new Date(config.dashboardEnd+'T00:00:00');
    const meses = Math.max(1, (dE - dS) / (30.44 * 86400000));
    return totalGastos / meses;
  }

  // Resumen con y sin amortizaciones para mostrar ahorro
  function resumenPrestamoConAhorro(loan) {
    const base = resumenPrestamo(loan);
    // Calcular sin amortizaciones
    const loanSinAmort = { ...loan, amortizaciones: [] };
    const sinAmort = resumenPrestamo(loanSinAmort);
    const ahorroIntereses = sinAmort.totalIntereses - base.totalIntereses;
    const ahorroTiempo = sinAmort.mesesReales - base.mesesReales;
    const costeTotalAmort = base.totalComAm;
    const ahorroNeto = ahorroIntereses - costeTotalAmort;
    // Total pagado = capital + intereses + comisiones apertura + comisiones amortizacion
    const totalPagado = loan.capital + base.totalIntereses + base.comAp + base.totalComAm;
    return { ...base, sinAmort, ahorroIntereses, ahorroTiempo, costeTotalAmort, ahorroNeto, totalPagado };
  }


  // ── Inflación aplicada a gastos ─────────────────────────────────────────────
  // proyectarGastos ya itera mes a mes; la inflación se aplica multiplicando
  // la cuantía por (1+inf)^(añosDesdeInicio). Lo hacemos como post-proceso:
  // ── Inflación por periodos ───────────────────────────────────────────────────
  // periodos: [{year, tasa}] — tasa en %. Calcula el factor de inflación
  // acumulada entre fromDate y toDate (compuesto año a año).
  // Si toDate <= fromDate devuelve 1. Usa el último tipo conocido para años futuros.
  // Días de CALENDARIO entre dos fechas locales. Restar milisegundos no vale: en
  // los cambios de hora un día dura 23 o 25 horas y la cuenta se desvía una
  // fracción de día por transición, error que la capitalización compuesta luego
  // arrastra. UTC no tiene horario de verano, así que normalizando ahí la resta
  // es exacta.
  function _diasEntre(desde, hasta) {
    const a = Date.UTC(desde.getFullYear(), desde.getMonth(), desde.getDate());
    const b = Date.UTC(hasta.getFullYear(), hasta.getMonth(), hasta.getDate());
    return Math.round((b - a) / 86400000);
  }

  function calcFactorInflacion(periodos, fromDate, toDate) {
    if (!periodos || periodos.length === 0) return 1;
    const from = new Date(fromDate + 'T00:00:00');
    const to   = new Date(toDate   + 'T00:00:00');
    if (to <= from) return 1;

    const sorted = [...periodos].sort((a, b) => a.year - b.year);

    let factor  = 1;
    let current = new Date(from);

    while (current < to) {
      const year = current.getFullYear();
      // Tasa aplicable: el registro más reciente <= year, o el primero si no hay ninguno anterior
      const candidates = sorted.filter(r => r.year <= year);
      const record     = candidates.length > 0 ? candidates[candidates.length - 1] : sorted[0];
      const tasa       = (record ? record.tasa : 0) / 100;

      // Fin del año actual o fin del periodo, lo que llegue antes
      const yearEnd   = new Date(year + 1, 0, 1);
      const periodEnd = yearEnd < to ? yearEnd : to;

      const dias = _diasEntre(current, periodEnd);
      factor *= Math.pow(1 + tasa, dias / 365.25);
      current = periodEnd;
    }

    return factor;
  }

  // Tasa de inflación media anual ponderada entre fromDate y toDate.
  // periodos: [{year, tasa}] — igual que calcFactorInflacion.
  // defaultInflacion: fallback en % anual cuando no hay periodos o no hay registro para un año.
  function calcInflacionMediaAnual(periodos, fromDate, toDate, defaultInflacion = 0) {
    const from = new Date(fromDate + 'T00:00:00');
    const to   = new Date(toDate   + 'T00:00:00');
    if (to <= from) return defaultInflacion;

    const totalDias = _diasEntre(from, to);
    const sorted    = periodos ? [...periodos].sort((a, b) => a.year - b.year) : [];
    let weightedSum = 0;
    let current     = new Date(from);

    while (current < to) {
      const year    = current.getFullYear();
      const yearEnd = new Date(year + 1, 0, 1);
      const segEnd  = yearEnd < to ? yearEnd : to;
      const dias    = _diasEntre(current, segEnd);

      const candidates = sorted.filter(r => r.year <= year);
      const record     = candidates.length > 0 ? candidates[candidates.length - 1] : null;
      const tasa       = record !== null ? record.tasa : defaultInflacion;

      weightedSum += tasa * dias;
      current = segEnd;
    }

    return totalDias > 0 ? weightedSum / totalDias : defaultInflacion;
  }

  // Tipo de interés real (Fisher): r_real = (1+nominal)/(1+inflacion) - 1, en %
  function calcTipoRealFisher(nominalPct, inflacionPct) {
    return ((1 + nominalPct / 100) / (1 + inflacionPct / 100) - 1) * 100;
  }

  // Precio nominal ajustado a valor real (hoy) descontando la inflación acumulada
  function ajustarPrecioReal(importe, periodos, fromDate, toDate) {
    const factor = calcFactorInflacion(periodos, fromDate, toDate);
    return factor > 0 ? importe / factor : importe;
  }

  // ── IRPF ────────────────────────────────────────────────────────────────────
  // Base imponible de rendimientos del trabajo tras aplicar SS, Art.19.2 y Art.20 LIRPF
  function calcBaseImponibleTrabajo(bruto, flexAnual) {
    const baseIRPF    = Math.max(0, bruto - (flexAnual || 0));
    const cotizSS     = bruto * 0.0635;
    const gastosArt19 = Math.min(2000, baseIRPF);
    const RNT         = Math.max(0, baseIRPF - cotizSS - gastosArt19);
    const reducArt20  = RNT <= 15876 ? 7302 : (RNT <= 21622 ? Math.max(0, 7302 - 1.75 * (RNT - 15876)) : 0);
    return Math.max(0, RNT - reducArt20);
  }

  function calcIRPF(baseImponible, tramos) {
    // tramos: [[min, tipo%], ...] ordenados por min ascendente
    const sorted = [...tramos].sort((a,b)=>a[0]-b[0]);
    let impuesto = 0, base = baseImponible;
    for (let i = sorted.length-1; i >= 0; i--) {
      const [min, tipo] = sorted[i];
      if (base <= min) continue;
      impuesto += (base - min) * (tipo/100);
      base = min;
    }
    return impuesto;
  }

  // Retención mensual estimada = IRPF(salario_anual) / 12
  function retencionMensual(salarioAnual, tramos) {
    return calcIRPF(salarioAnual, tramos) / 12;
  }

  // Proyectar retencion IRPF como gastos mensuales para ingresos de trabajo
  function proyectarRetencionesFiscales(expenses, config, dateStart, dateEnd, filtroAccounts=null) {
    const events = [];
    const tramos = config.tramos_irpf || [[0,19],[12450,24],[20200,30],[35200,37],[60000,45],[300000,47]];
    for (const exp of expenses) {
      if (!exp.activo || exp.tipo !== 'ingreso' || !exp.sujetoIRPF) continue;
      const salarioAnual = exp.cuantia * (exp.tipoFrecuencia==='mensual' ? 12 : 1);
      const ret = retencionMensual(salarioAnual, tramos);
      const mockGastoFiscal = { ...exp, _id: exp._id+'_irpf', concepto: `IRPF salario ${exp.concepto}`, tipo:'gasto', cuantia: ret, tags:['irpf','fiscal'], basico:false };
      const evs = proyectarGastos([mockGastoFiscal], dateStart, dateEnd, filtroAccounts);
      events.push(...evs);
    }
    return events;
  }

  // ── Puntos críticos ─────────────────────────────────────────────────────────
  function detectarPuntosCriticos(extracto, colchon) {
    const pts = [];
    let dentroBajo = false;
    for (let i=0; i<extracto.length; i++) {
      const ev = extracto[i];
      if (ev.saldoAcum < 0 && (i===0 || extracto[i-1].saldoAcum >= 0)) {
        pts.push({ tipo:'saldo_negativo', fecha:ev.fecha, saldo:ev.saldoAcum, mensaje:`Saldo negativo (${eur(ev.saldoAcum)}) a partir del ${ev.fecha}` });
      }
      if (colchon > 0) {
        if (ev.saldoAcum < colchon && !dentroBajo) {
          dentroBajo = true;
          pts.push({ tipo:'bajo_colchon', fecha:ev.fecha, saldo:ev.saldoAcum, mensaje:`Saldo por debajo del colchón (${eur(ev.saldoAcum)} < ${eur(colchon)}) desde ${ev.fecha}` });
        } else if (ev.saldoAcum >= colchon && dentroBajo) {
          dentroBajo = false;
          pts.push({ tipo:'recuperacion_colchon', fecha:ev.fecha, saldo:ev.saldoAcum, mensaje:`Recuperación del colchón el ${ev.fecha} (${eur(ev.saldoAcum)})` });
        }
      }
    }
    return pts;
  }

  // Analiza la salud financiera del usuario a partir de métricas pre-calculadas.
  // met: { ingresos, cuotas, cuotasHipoteca, gastosBasicos, gastosOtros, amortizaciones }
  // config: contiene los umbrales salud*
  function calcSaludFinanciera(met, config) {
    const uAV  = config.saludUmbralAhorroVerde   ?? 20;
    const uAA  = config.saludUmbralAhorroAmarillo ?? 10;
    const uDV  = config.saludUmbralDTIVerde       ?? 30;
    const uDA  = config.saludUmbralDTIAmarillo    ?? 40;
    const regla = config.saludRegla || [50, 30, 20];
    const exclHip = config.saludExcluirHipoteca || false;

    const { ingresos=0, cuotas=0, cuotasHipoteca=0, gastosBasicos=0, gastosOtros=0, amortizaciones=0 } = met;

    // Derivados
    const ahorroBruto = ingresos - cuotas - amortizaciones - gastosBasicos - gastosOtros;
    const ahorroReal  = ahorroBruto;
    const tasaAhorro  = ingresos > 0 ? ahorroReal / ingresos * 100 : null;

    const cuotasDTI = exclHip ? cuotas - cuotasHipoteca : cuotas;
    const dti       = ingresos > 0 ? cuotasDTI / ingresos * 100 : null;
    const dtiTotal  = ingresos > 0 ? cuotas / ingresos * 100 : null;

    const pctNecesidades = ingresos > 0 ? (gastosBasicos + cuotas + amortizaciones) / ingresos * 100 : null;
    const pctDeseos      = ingresos > 0 ? gastosOtros / ingresos * 100 : null;

    // Semáforo: 'verde' | 'amarillo' | 'rojo' | 'neutral'
    const semHigh = (v, verde, rojo) => {
      if (v === null) return 'neutral';
      if (v >= verde) return 'verde';
      if (v >= rojo)  return 'amarillo';
      return 'rojo';
    };
    const semLow = (v, verde, rojo) => {
      if (v === null) return 'neutral';
      if (v <= verde)  return 'verde';
      if (v <= rojo)   return 'amarillo';
      return 'rojo';
    };

    return {
      ingresos, cuotas, cuotasHipoteca, gastosBasicos, gastosOtros, amortizaciones,
      ahorroBruto, ahorroReal, tasaAhorro,
      dti, dtiTotal, excluyeHipoteca: exclHip,
      pctNecesidades, pctDeseos,
      semAhorro:      semHigh(tasaAhorro, uAV, uAA),
      semDTI:         semLow(dti, uDV, uDA),
      semNecesidades: semLow(pctNecesidades, regla[0], regla[0] + 15),
      semDeseos:      semLow(pctDeseos,      regla[1], regla[1] + 10),
      semAhorroRegla: semHigh(tasaAhorro,   regla[2], regla[2] * 0.5),
      umbralAhorroVerde: uAV, umbralAhorroAmarillo: uAA,
      umbralDTIVerde: uDV, umbralDTIAmarillo: uDA,
      regla,
    };
  }

  // ── Optimizador de amortizaciones ────────────────────────────────────────────
  function optimizarAmortizaciones(loans, expenses, accounts, config, {
    frecuencia = 1,
    mesesHorizonte = 36,
    minAmortizable = 500,
    tipoAmort = 'plazo',
    fechaPrimeraAmort = null,
    loanIds = null,
    nominas = [],
    sourceAccountId = null,
    selectedMarginIds = null,
  } = {}) {

    const hoy       = new Date();
    const hoyStr    = _fechaLocal(hoy);
    const horizonte = Math.min(120, Math.max(1, mesesHorizonte));

    const activeAccs   = accounts.filter(a => a.activo);
    const allActiveIds = activeAccs.map(a => a._id);

    // Single source account — the one being debited for amortizations
    const principalAcc = activeAccs.find(a => a.esCuentaPrincipal) || activeAccs[0];
    const srcAcc   = (sourceAccountId && allActiveIds.includes(sourceAccountId))
      ? activeAccs.find(a => a._id === sourceAccountId)
      : principalAcc;
    const sourceAccId = srcAcc?._id;

    const loansActivos = loans
      .filter(l => l.activo && !l.simulacion && (!loanIds || loanIds.includes(l._id)))
      .sort((a, b) => b.tin - a.tin);

    // Margins applicable to source account: all-accounts margins OR those listing sourceAccId
    // selectedMarginIds: null/undefined = apply all; non-empty array = apply only those listed;
    // empty array (no checkboxes in DOM) is treated as "apply all" to avoid silently disabling limits
    const hasMarginFilter = selectedMarginIds && selectedMarginIds.length > 0;
    const margenesAplicables = (config.margenesSeguridad || [])
      .filter(m => m.activo !== false)
      .filter(m => !m.cuentas || m.cuentas.length === 0 || m.cuentas.includes(sourceAccId))
      .filter(m => !hasMarginFilter || selectedMarginIds.includes(m._id));

    if (loansActivos.length === 0) {
      return { plan: [], margenesAplicados: margenesAplicables.length, totalAmortizado: 0, totalComisiones: 0, totalAhorroIntereses: 0, resumenPorLoan: [] };
    }

    // Amortizaciones del plan por préstamo (se acumulan durante la simulación)
    const amortsPorLoan = {};
    for (const l of loansActivos) amortsPorLoan[l._id] = [];

    const plan = [];

    // ── Helper: fecha correcta mes i (evita "2026-36") ──────────────────────────
    function mesInfo(i) {
      // Date con rollover automático del año
      const d = new Date(hoy.getFullYear(), hoy.getMonth() + i, 1);
      const year  = d.getFullYear();
      const month = d.getMonth(); // 0-based
      const label = `${year}-${String(month + 1).padStart(2, '0')}`;
      const ini   = `${label}-01`;
      // Último día del mes: día 0 del mes siguiente
      const fin   = _fechaLocal(new Date(year, month + 1, 0));
      // Día 15 del mes para la amortización (o último día si el mes es corto)
      const dia15 = _fechaLocal(new Date(year, month, Math.min(15, new Date(year, month + 1, 0).getDate())));
      return { label, ini, fin, dia15 };
    }

    // ── Helper: capital pendiente de un préstamo justo antes de una fecha ──────
    // Usa la tabla actualizada (con amortizaciones del plan ya añadidas).
    function capPendienteAntes(loan, fechaAmort) {
      const loanActual = {
        ...loan,
        amortizaciones: [...(loan.amortizaciones || []), ...amortsPorLoan[loan._id]]
      };
      const tabla = tablaAmortizacion(
        loanActual.capital, loanActual.tin, loanActual.meses, loanActual.fechaInicio,
        loanActual.comisionAmort || 0, loanActual.amortizaciones, loanActual
      );
      // Última fila de la tabla anterior a la fecha, sea cuota o amortización.
      // NO se pueden descartar las filas de amortización: cuando un préstamo se
      // cancela con una amortización en vez de agotando su cuadro, la última
      // fila ordinaria conserva el capital de ANTES de esa amortización, y es la
      // fila descartada la que lo deja a cero. Descartándolas, el capital
      // pendiente se quedaba congelado en un valor fantasma y el optimizador
      // planificaba amortizaciones sobre un préstamo ya pagado (ahorro de
      // intereses 0,00 €, que era la única cifra correcta del resultado).
      const filas = tabla.filter(r => r.fecha <= fechaAmort);
      if (filas.length > 0) return filas[filas.length - 1].capitalPendiente;
      // Sin filas pasadas: el préstamo aún no ha pagado ninguna cuota
      // Devolver capital original menos amortizaciones ya registradas
      const yaAmort = loanActual.amortizaciones
        .filter(a => a.fecha <= fechaAmort)
        .reduce((s, a) => s + a.cantidad, 0);
      return Math.max(0, loanActual.capital - yaAmort);
    }

    // ── Helper: saldos proyectados AT a specific date ────────────────────────────
    // Generates a fresh extracto (with all currently-planned amortizations) up to
    // 'fecha' and returns { source: sourceAccSaldo, total: totalSaldo } at that date.
    //
    // Source account tracking uses proportional attribution for unassigned events:
    //   - cuenta=sourceAccId → 1:1
    //   - cuenta='default' or unknown → * (sourceBase / totalBase)  [proportional share]
    //   - cuenta=other specific account → 0 (doesn't affect source)
    function saldosAt(fecha) {
      const loansActualizados = loans.map(l => ({
        ...l,
        amortizaciones: [...(l.amortizaciones || []), ...(amortsPorLoan[l._id] || [])]
      }));
      const cfg = { ...config, dashboardStart: hoyStr, dashboardEnd: fecha };
      const ext = generarExtracto(loansActualizados, expenses, accounts, cfg, null, nominas);

      const totalBase  = activeAccs.reduce((s, a) => s + saldoRealCuenta(a), 0);
      const sourceBase = srcAcc ? saldoRealCuenta(srcAcc) : 0;
      const srcFrac    = totalBase > 0 ? sourceBase / totalBase : 1;

      let srcSaldo   = sourceBase;
      let totalSaldo = totalBase;

      for (const ev of ext) {
        // ev.delta is the correctly-signed cash flow set by _aplicarSaldoRef:
        //   tipo='ingreso' → +Math.abs(cuantia), tipo='gasto' → -Math.abs(cuantia)
        // We must use delta, NOT cuantia — regular expenses store cuantia as positive
        // (sign encoded in tipo), so using cuantia directly would ADD expenses instead of subtracting.
        const d = ev.delta ?? (ev.tipo === 'ingreso' ? Math.abs(ev.cuantia) : -Math.abs(ev.cuantia));
        if (ev.cuenta === sourceAccId) {
          srcSaldo += d;
        } else if (!allActiveIds.includes(ev.cuenta)) {
          srcSaldo += d * srcFrac;
        }
        totalSaldo = ev.saldoAcum; // always authoritative from extracto
      }

      return { source: srcSaldo, total: totalSaldo };
    }

    // Max amortizable AT fecha: source saldo minus the most restrictive applicable limit.
    // "Most restrictive" = highest target value across all applicable margins at that date.
    // Amortization only debits source, so cap = source - max(targets).
    function maxAmortAt(fecha) {
      const { source } = saldosAt(fecha);

      if (source <= 0) return source;

      // Aggregate: most restrictive = maximum target among all applicable margins
      let maxTarget = 0; // baseline: no limit below zero
      for (const mg of margenesAplicables) {
        const target = calcMargenEnFecha(mg, expenses, config, loans, fecha, true);
        if (target > maxTarget) maxTarget = target;
      }
      return source - maxTarget;
    }

    // ── Bucle principal ─────────────────────────────────────────────────────────
    const SAFETY_BUFFER = 2;

    let primerMesValido = 0;
    if (fechaPrimeraAmort) {
      for (let i = 0; i < horizonte; i++) {
        if (mesInfo(i).dia15 >= fechaPrimeraAmort) { primerMesValido = i; break; }
      }
    }

    for (let i = 0; i < horizonte; i++) {
      if ((i - primerMesValido) % frecuencia !== 0 || i < primerMesValido) continue;

      const { label, dia15 } = mesInfo(i);
      if (dia15 < hoyStr) continue;

      // Saldo proyectado AT the amortization date (includes all previous planned amorts)
      const excedente = maxAmortAt(dia15) - SAFETY_BUFFER;
      if (excedente < minAmortizable) continue;

      let excedentRestante       = excedente;
      let totalAmortizadoEsteMes = 0;

      for (const loan of loansActivos) {
        if (excedentRestante < minAmortizable) break;

        const capActual = capPendienteAntes(loan, dia15);
        if (capActual < 1) continue;

        const comAmort     = loan.comisionAmort || 0;
        const factorCom    = 1 + comAmort / 100;
        const maxAmortNeto = Math.floor(excedentRestante / factorCom);
        const cantidadF    = Math.min(maxAmortNeto, capActual);
        if (cantidadF < minAmortizable) continue;

        const cantidad   = Math.min(Math.floor(cantidadF), Math.floor(capActual));
        const comision   = +(cantidad * comAmort / 100).toFixed(2);
        const costeTotal = cantidad + comision;
        if (costeTotal > excedentRestante) continue;

        // Record the planned amortization — it will appear as a gasto in future saldosAt() calls
        amortsPorLoan[loan._id].push({
          _id: `opt_${label}_${loan._id}`,
          fecha: dia15, cantidad, tipo: tipoAmort, simulacion: true,
        });

        totalAmortizadoEsteMes += costeTotal;
        plan.push({
          mes: label, fechaAmort: dia15,
          loanId: loan._id, loanNombre: loan.nombre, tin: loan.tin,
          capitalAntes: capActual, cantidadAmort: cantidad, comision,
          capitalDespues: Math.max(0, capActual - cantidad),
          saldoDisponible: excedente + SAFETY_BUFFER, excedente,
          saldoDespues: excedente + SAFETY_BUFFER - totalAmortizadoEsteMes,
          tipoAmort,
        });

        excedentRestante -= costeTotal;
      }
    }

    // ── Resumen: comparar cada préstamo sin plan vs con plan ───────────────────
    const totalAmortizado = plan.reduce((s, p) => s + p.cantidadAmort, 0);
    const totalComisiones = plan.reduce((s, p) => s + p.comision, 0);

    const resumenPorLoan = loansActivos.map(loan => {
      const amorts = amortsPorLoan[loan._id];
      if (!amorts.length) return null;
      // Comparar partiendo del mismo estado base (sin amorts del plan)
      const resSin = resumenPrestamo(loan);
      const loanCon = { ...loan, amortizaciones: [...(loan.amortizaciones || []), ...amorts] };
      const resCon  = resumenPrestamo(loanCon);
      return {
        loanId: loan._id, nombre: loan.nombre, tin: loan.tin,
        fechaFinSin: resSin.fechaFin, fechaFinCon: resCon.fechaFin,
        mesesAhorrados: resSin.mesesReales - resCon.mesesReales,
        interesesSin: resSin.totalIntereses, interesesCon: resCon.totalIntereses,
        ahorroIntereses: resSin.totalIntereses - resCon.totalIntereses,
        numAmortizaciones: amorts.length,
        totalAmortizado: amorts.reduce((s, a) => s + a.cantidad, 0),
      };
    }).filter(Boolean);

    const totalAhorroIntereses = resumenPorLoan.reduce((s, r) => s + r.ahorroIntereses, 0);

    return { plan, margenesAplicados: margenesAplicables.length, totalAmortizado, totalComisiones, totalAhorroIntereses, resumenPorLoan };
  }
  // ── Comparador de frecuencias de amortización ────────────────────────────────
  // Corre optimizarAmortizaciones para cada frecuencia candidata y calcula el
  // saldo proyectado a una fecha objetivo, devolviendo una tabla comparativa.
  function compararFrecuencias(loans, expenses, accounts, config, {
    horizonte      = 60,
    minAmortizable = 500,
    tipoAmort      = 'plazo',
    fechaObjetivo  = null,
    frecuencias    = [1, 2, 3, 6, 12],
    fechaPrimeraAmort = null,
    loanIds        = null,
    nominas        = [],
    sourceAccountId  = null,
    selectedMarginIds = null,
  } = {}) {

    // Fecha objetivo para medir el saldo
    const hoy = new Date();
    const fechaObj = fechaObjetivo ||
      _fechaLocal(new Date(hoy.getFullYear(), hoy.getMonth() + horizonte, 1));

    // Función interna: saldo proyectado a fechaObj con un plan de amortizaciones dado
    function saldoConPlan(amortsPorLoan) {
      const loansConPlan = loans.map(l => ({
        ...l,
        amortizaciones: [...(l.amortizaciones || []), ...(amortsPorLoan[l._id] || [])]
      }));
      // Calcular extracto hasta fechaObj
      const cfgObj = { ...config, dashboardStart: _fechaLocal(hoy), dashboardEnd: fechaObj };
      const extracto = generarExtracto(loansConPlan, expenses, accounts, cfgObj, null, nominas);
      if (extracto.length === 0) {
        return accounts.filter(a => a.activo).reduce((s, a) => s + saldoRealCuenta(a), 0);
      }
      // Saldo en la fecha objetivo (último evento en o antes de fechaObj)
      const evs = extracto.filter(e => e.fecha <= fechaObj);
      return evs.length > 0 ? evs[evs.length - 1].saldoAcum : extracto[0].saldoAcum;
    }

    // Saldo base sin ninguna amortización optimizada
    const saldoBase = saldoConPlan({});

    // Correr el optimizador para cada frecuencia
    const resultados = frecuencias.map(frec => {
      const res = optimizarAmortizaciones(loans, expenses, accounts, config, {
        frecuencia: frec,
        mesesHorizonte: horizonte,
        minAmortizable,
        tipoAmort,
        fechaPrimeraAmort,
        loanIds,
        nominas,
        sourceAccountId,
        selectedMarginIds,
      });

      // Reconstruir amortsPorLoan desde el plan para calcular saldo
      const amortsPorLoan = {};
      for (const l of loans) amortsPorLoan[l._id] = [];
      for (const p of res.plan) {
        amortsPorLoan[p.loanId].push({
          _id: p.mes + '_' + p.loanId,
          fecha: p.fechaAmort,
          cantidad: p.cantidadAmort,
          tipo: tipoAmort,
          simulacion: true,
        });
      }

      const saldo = saldoConPlan(amortsPorLoan);

      return {
        frecuencia:          frec,
        label:               frec === 1 ? 'Mensual' : `Cada ${frec} meses`,
        numAmortizaciones:   res.plan.length,
        totalAmortizado:     res.totalAmortizado,
        totalComisiones:     res.totalComisiones,
        ahorroIntereses:     res.totalAhorroIntereses,
        saldoObjetivo:       saldo,
        gananciaSaldo:       saldo - saldoBase,   // respecto a no amortizar nada
        // métrica combinada: ahorro intereses + saldo extra (ambos son dinero tuyo)
        valorTotal:          res.totalAhorroIntereses + (saldo - saldoBase),
        plan:                res.plan,
        resumenPorLoan:      res.resumenPorLoan,
      };
    }).filter(r => r.numAmortizaciones > 0);

    // Identificar mejores por cada métrica
    if (resultados.length > 0) {
      const maxIntereses = Math.max(...resultados.map(r => r.ahorroIntereses));
      const maxSaldo     = Math.max(...resultados.map(r => r.saldoObjetivo));
      const maxValor     = Math.max(...resultados.map(r => r.valorTotal));
      resultados.forEach(r => {
        r.esMejorIntereses = r.ahorroIntereses === maxIntereses;
        r.esMejorSaldo     = r.saldoObjetivo   === maxSaldo;
        r.esMejorValor     = r.valorTotal       === maxValor;
      });
    }

    return { resultados, saldoBase, fechaObjetivo: fechaObj };
  }

  // ── Escenarios ───────────────────────────────────────────────────────────────
  // Filtra loans/expenses/nominas/accounts según el escenario activo.
  // Items con escenarioIds=[] son "base" (realidad), siempre visibles.
  // Items con escenarioIds=['X',...] solo aparecen cuando el escenario X está activo.
  // null = modo base: solo items base.
  // 'esc_X' = modo escenario: base + items que incluyen esc_X en su lista.
  function filtrarPorEscenario(loans, expenses, nominas, accounts, escenarioActivo) {
    const esBase   = item => !(item.escenarioIds || []).length;
    const enEsc    = item => escenarioActivo && (item.escenarioIds || []).includes(escenarioActivo);
    const visible  = item => esBase(item) || enEsc(item);
    return {
      loans: loans
        .filter(visible)
        .map(l => ({
          ...l,
          amortizaciones: (l.amortizaciones||[]).filter(visible),
        })),
      expenses: expenses.filter(visible),
      nominas:  nominas.filter(visible),
      accounts: accounts.filter(visible),
    };
  }

  function calcDesviacion(extracto, accounts) {
    const today = _fechaLocal(new Date());

    // Collect all unique dates across all accounts (past only), per-account deduplicated.
    // Same floor logic as saldoEnFecha: saldoInicial at fechaInicialSaldo is the anchor.
    const allDates = new Set();
    const dedupedByAcc = accounts.map(acc => {
      const floor = acc.fechaInicialSaldo || '';
      const byD = {};
      if (floor && floor <= today) byD[floor] = acc.saldoInicial || 0;
      for (const h of (acc.historicoSaldos||[])) {
        if (h.fecha <= today && (!floor || h.fecha >= floor)) byD[h.fecha] = h.saldo;
      }
      Object.keys(byD).forEach(d => allDates.add(d));
      return byD;
    });

    // LOCF: for each date, carry forward each account's last known balance
    const byFecha = {};
    for (const fecha of [...allDates].sort()) {
      let total = 0;
      for (let ai = 0; ai < accounts.length; ai++) {
        const entries = Object.entries(dedupedByAcc[ai]).filter(([d]) => d <= fecha);
        if (entries.length > 0) {
          entries.sort(([a],[b]) => b.localeCompare(a));
          total += entries[0][1];
        } else {
          total += accounts[ai].saldoInicial || 0;
        }
      }
      byFecha[fecha] = total;
    }

    const rows = [];
    for (const [fecha, saldoReal] of Object.entries(byFecha).sort(([a],[b])=>a.localeCompare(b))) {
      const ev = extracto.filter(e => e.fecha <= fecha);
      const estimado = ev.length > 0 ? ev[ev.length-1].saldoAcum : null;
      if (estimado === null) continue;
      const desv = saldoReal - estimado;
      const pct = estimado !== 0 ? (desv/Math.abs(estimado))*100 : 0;
      rows.push({ cuenta:'Total', fecha, estimado, real:saldoReal, desv, pct });
    }
    return rows;
  }

  function eur(n) { return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(n||0); }
  function pct(n) { return (n||0).toFixed(2)+'%'; }

  return { saldoRealCuenta, saldoEnFecha, fechaUltimoSaldoConocido, recomputarSaldoAcum, calcGananciasCapital, tramosGananciasParaAño, tramosIRPFParaAño, calcFondoInversion, calcFondosPension, calcImpuestoPension, calcTipoMarginalPension, calcTipoMarginalGrupo, proyectarAportaciones, cuotaMensual, calcTAE, tablaAmortizacion, resumenPrestamo, resumenPrestamoConAhorro, proyectarGastos, proyectarTransferencias, proyectarPrestamos, proyectarNominas, proyectarInflacionGastos, proyectarPerdidaAhorro, proyectarReservaImprevistos, generarExtracto, saldoHoy, sumarPorTags, mediaMensualGastos, calcColchon, calcColchonEnFecha, calcMargenEnFecha, saldosPorCuentaEnExtracto, saldosPorCuentaAnclados, detectarCrucesMargenes, calcGastoBasicoMensual, calcFactorInflacion, calcInflacionMediaAnual, calcTipoRealFisher, ajustarPrecioReal, calcBaseImponibleTrabajo, calcIRPF, retencionMensual, proyectarRetencionesFiscales, detectarPuntosCriticos, calcSaludFinanciera, calcDesviacion, optimizarAmortizaciones, compararFrecuencias, filtrarPorEscenario, resolverDiaEfectivo, ajustarFechaPago, labelDiaPago, eur, pct };
})();


// Export dual (Fase 0, tarea 0.2): en navegador este fichero es un script clasico y
// `FinanceMath` ya es visible globalmente; bajo Node ("type":"module") se evalua como
// ESM, asi que lo publicamos en globalThis para que los tests usen el codigo real.
globalThis.FinanceMath = FinanceMath;
