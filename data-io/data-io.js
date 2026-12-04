// Depends on: State, UI, Router, OnboardingModule, FirebaseService, DropboxService, DriveService

// Fecha civil de HOY en local. `new Date().toISOString().slice(0,10)` devuelve
// AYER entre medianoche y las 01:00/02:00 en husos con desfase positivo, que es
// el nuestro. Ver la nota larga en finance-math.js.
function _hoyLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

const DataIO = (() => {

  let _autoSaveTimer = null;

  // ── Export JSON ─────────────────────────────────────────────────────────────
  // La lista de colecciones NO se escribe aquí a mano: sale de `state/colecciones`,
  // que la deriva del esquema. Cuando estaba escrita a mano se quedó atrás y los
  // planes, la contabilidad y los puntos de control no entraban en la copia.
  function _snapshotCompleto() {
    const nuevo = window.FinanceApp?.datos?.snapshot?.();
    if (nuevo) return nuevo;
    // Sin el paquete nuevo se cae a la lista mínima de siempre. Es peor, pero es
    // mejor que no poder exportar nada.
    console.warn('[DataIO] El paquete nuevo no está: la copia irá sin las colecciones nuevas.');
    const out = {};
    for (const k of ['loans','expenses','accounts','goals','nominas','inflacion',
                     'tramosGananciasCapitalHistorico','tramosIRPFHistorico','escenarios','config']) {
      out[k] = State.get(k) ?? (k === 'config' ? {} : []);
    }
    return out;
  }

  function exportJSON() {
    const snapshot = {
      _v: 2, _app: 'financeapp', _ts: new Date().toISOString(),
      ..._snapshotCompleto(),
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `financeapp-backup-${_hoyLocal()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    UI.toast('Exportado correctamente ✓');
  }

  // ── Import from file ─────────────────────────────────────────────────────────
  async function importFromFile(file) {
    if (!file || !file.name.endsWith('.json')) {
      UI.toast('Selecciona un archivo .json', 'err'); return;
    }
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      await applyImport(data);
    } catch(e) {
      UI.toast('Error al leer el archivo: ' + e.message, 'err');
    }
  }

  // ── Punto de restauración ────────────────────────────────────────────────────
  // Una posición, compartida con la restauración desde la nube (auth.js).
  function _guardarRespaldo(motivo) {
    try {
      const datos = window.FinanceApp?.datos?.snapshot?.();
      if (!datos) return;
      const proyecto = window.FinanceApp?.proyectos?.activo?.()?._id || 'default';
      localStorage.setItem('financeapp_respaldo_previo', JSON.stringify({ cuando: Date.now(), motivo, proyecto, datos }));
    } catch (e) { console.warn('[DataIO] No se ha podido guardar el punto de restauración:', e.message); }
  }

  // ── Apply import ─────────────────────────────────────────────────────────────
  /**
   * Aplica una copia. Devuelve `true` si se aplicó y `false` si no (formato
   * inválido o el usuario canceló): quien llama decide con eso si sigue. Antes
   * no devolvía nada, y «JSON → Firebase» subía y anunciaba «importados»
   * aunque se hubiera cancelado aquí (docs/14, BUG-18).
   * `confirmar: false` cuando quien llama ya ha preguntado: una sola pregunta
   * por acción.
   */
  async function applyImport(data, { confirmar = true } = {}) {
    if (!data || typeof data !== 'object') { UI.toast('Archivo inválido', 'err'); return false; }
    const loans      = data.loans      || [];
    const expenses   = data.expenses   || [];
    const accounts   = data.accounts   || [];
    const goals      = data.goals      || [];
    const nominas    = data.nominas    || [];
    const inflacion  = data.inflacion  || [];
    const tramosGananciasCapitalHistorico = data.tramosGananciasCapitalHistorico || [];
    const tramosIRPFHistorico = data.tramosIRPFHistorico || [];
    const escenarios = data.escenarios || [];
    const config     = data.config     || {};

    if (!Array.isArray(loans) || !Array.isArray(expenses)) {
      UI.toast('Formato de backup no reconocido', 'err'); return false;
    }
    const hasData = loans.length || expenses.length || (accounts.length > 1);
    if (confirmar && hasData && !window.confirm(`¿Sustituir los datos actuales con el backup?\n(${loans.length} préstamos, ${expenses.length} gastos, ${accounts.length} cuentas)`)) return false;

    // Lo que hay ahora se guarda antes de pisarlo: «Deshacer la última
    // restauración» en este mismo modal lo devuelve.
    _guardarRespaldo('importar');

    // Se aplican TODAS las colecciones del esquema, no una lista escrita a mano:
    // así un backup con planes o con contabilidad los restaura de verdad. Y lo
    // que el backup no traiga se queda como está, que es lo correcto al importar
    // una copia anterior a que existiera esa colección.
    const aplicar = window.FinanceApp?.datos?.aplicar;
    if (aplicar) {
      aplicar(data);
      const faltan = window.FinanceApp?.datos?.faltantes?.(data) ?? [];
      if (faltan.length) {
        console.info('[DataIO] El backup no traía estas colecciones y se conservan las de este dispositivo:', faltan.join(', '));
      }
      // El State legacy tiene su propia copia en memoria: hay que releerla o el
      // cuadro de mando sigue pintando lo de antes.
      State.load();
    } else {
      State.set('loans',      loans);
      State.set('expenses',   expenses);
      State.set('accounts',   accounts);
      State.set('goals',      goals);
      State.set('nominas',    nominas);
      State.set('inflacion',  inflacion);
      State.set('tramosGananciasCapitalHistorico', tramosGananciasCapitalHistorico);
      State.set('tramosIRPFHistorico', tramosIRPFHistorico);
      State.set('escenarios', escenarios);
      State.set('config',     config);
    }

    State.ensureDefaultAccount();
    const accs = (State.get('accounts')||[]).map(a => ({
      saldoInicial:0, fechaInicialSaldo:_hoyLocal(), historicoSaldos:[], ...a
    }));
    State.set('accounts', accs);
    const cfg = State.get('config');
    delete cfg.saldoInicial; delete cfg.saldoInicialFecha;
    if (cfg.colchonMeses===undefined)  cfg.colchonMeses=6;
    if (cfg.showColchon===undefined)   cfg.showColchon=true;
    if (cfg.showHistorico===undefined) cfg.showHistorico=true;
    if (cfg.histCuenta===undefined)    cfg.histCuenta='';
    State.set('config', cfg);

    document.getElementById('welcome-overlay')?.classList.add('hidden');
    UI.toast(`Importado: ${loans.length} préstamos, ${expenses.length} gastos, ${accounts.length} cuentas`);
    Router.navigate('dashboard');
    return true;
  }

  // ── Firebase helpers ─────────────────────────────────────────────────────────
  async function _exportFirebaseToJSON() {
    const backup = await FirebaseService.downloadBackup();
    if (!backup) { UI.toast('Sin copia en Firebase todavía.', 'warn'); return; }
    const snapshot = { _v:2, _app:'financeapp', _ts:new Date().toISOString(), ...backup };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `financeapp-firebase-${_hoyLocal()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    UI.toast('Backup de Firebase exportado ✓');
  }

  async function _importJSONToFirebase(file) {
    if (!file || !file.name.endsWith('.json')) { UI.toast('Selecciona un archivo .json', 'err'); return; }
    const text = await file.text();
    const data = JSON.parse(text);
    if (!data || typeof data !== 'object') { UI.toast('Archivo inválido', 'err'); return; }
    if (!window.confirm('¿Sustituir los datos de este dispositivo Y la copia de Firebase por este archivo?')) return;
    if (!(await applyImport(data, { confirmar: false }))) return;
    await FirebaseService.uploadBackup({ forzar: true });
    UI.toast('Datos importados y subidos a Firebase ✓');
  }

  /** Google Drive (auth/drive-service.js); puede no estar cargado. */
  const _drive = () => (typeof DriveService !== 'undefined' ? DriveService : null);

  // ── Auto-save ────────────────────────────────────────────────────────────────
  function initAutoSave() {
    _stopAutoSave();
    const cfg = State.get('config');
    if (!cfg.autoSave) return;
    if (!FirebaseService.isConnected() && !DropboxService.isConnected() && !_drive()?.isConnected()) return;
    const ms = Math.max(1, cfg.autoSaveInterval || 15) * 60 * 1000;
    _autoSaveTimer = setInterval(async () => {
      try {
        // Por el aviso, para que el temporizador enseñe el mismo
        // «Subiendo… → ¡Guardado!» que el botón y no suba dos veces a la vez si
        // el usuario acaba de pulsarlo. Sin el paquete nuevo, se sube directo.
        const aviso = window.FinanceApp?.ui?.avisoGuardado;
        // Solo si hay algo que subir. Subir «por si acaso» cada N minutos hacía
        // que un dispositivo olvidado abierto pisara la nube con su copia vieja.
        if (aviso) { if (aviso.hayPendiente()) await aviso.guardarAhora(); return; }
        if (StorageAdapter.modificadoDesdeSync()) await AuthModule.guardarEnNube();
      } catch (e) { console.warn('Auto-save error:', e.message); }
    }, ms);
  }

  function _stopAutoSave() {
    if (_autoSaveTimer) { clearInterval(_autoSaveTimer); _autoSaveTimer = null; }
  }

  function _saveAutoSaveCfg(enabled, interval) {
    const cfg = State.get('config');
    cfg.autoSave = enabled;
    cfg.autoSaveInterval = Math.max(1, parseInt(interval) || 15);
    State.set('config', cfg);
    initAutoSave();
  }

  // ── Modal "Administrar datos" ─────────────────────────────────────────────────
  // ── Sección "Sesión" del modal de datos ──────────────────────────────────────
  // La sesión se mantiene entre recargas (ver src/auth/session.ts). Aquí el
  // usuario decide si quiere además un cierre automático por inactividad, y
  // puede cerrarla a mano — que es la única forma de salir si elige "Nunca".
  function _sesionSection(cfg, { yaHayCierre = false } = {}) {
    const opciones = window.FinanceApp?.session?.opciones;
    if (!opciones) return '';   // sin el paquete nuevo no hay sesión persistente
    const actual = cfg.autoLogoutMinutos ?? 0;
    const items = opciones
      .map(o => `<option value="${o.minutos}" ${o.minutos === actual ? 'selected' : ''}>${o.etiqueta}</option>`)
      .join('');
    return `
      <div class="dm-section">
        <div class="dm-section-head">
          <span class="dm-badge dm-badge--local">Sesión</span>
        </div>
        <div style="font-size:12px;color:var(--text2);line-height:1.5;margin-bottom:10px">
          Tu sesión se mantiene al recargar la página. Solo se cierra si la cierras
          tú o si el acceso deja de ser válido.
        </div>
        <label class="form-label" style="font-size:11px">Cerrar sesión automáticamente</label>
        <select id="dm-autologout" class="auth-input" style="margin-top:4px">${items}</select>
        ${yaHayCierre ? '' : `
        <div class="dm-logout-row" style="margin-top:12px">
          <button class="btn-secondary dm-btn" id="dm-session-logout" style="color:var(--red)">Cerrar sesión ahora</button>
        </div>`}
      </div>`;
  }

  function _wireSesionSection() {
    document.getElementById('dm-autologout')?.addEventListener('change', e => {
      const cfg = State.get('config');
      cfg.autoLogoutMinutos = parseInt(e.target.value, 10) || 0;
      State.set('config', cfg);
      UI.toast(cfg.autoLogoutMinutos ? 'Cierre automático actualizado' : 'La sesión ya no se cerrará sola');
    });

    document.getElementById('dm-session-logout')?.addEventListener('click', async () => {
      if (!window.confirm('¿Cerrar la sesión? Volverás a la pantalla de acceso.')) return;
      _stopAutoSave();
      await AuthModule.logout();
    });
  }

  /** «Deshacer la última restauración», si hay un punto guardado para este proyecto. */
  function _respaldoSection() {
    const r = AuthModule.puntoDeRestauracion?.();
    if (!r) return '';
    const cuando = new Date(r.cuando).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });
    const que = r.motivo === 'importar' ? 'la importación' : 'la restauración desde la nube';
    return `
      <div style="margin-top:10px;font-size:12px;color:var(--text2);line-height:1.5">
        Antes de ${que} del ${cuando} se guardó una copia de lo que había en este dispositivo.
        <div class="dm-grid" style="margin-top:6px">
          <button class="btn-secondary dm-btn" id="dm-deshacer-restauracion">↶ Volver a esa copia</button>
        </div>
      </div>`;
  }

  function openDataModal() {
    const fbx = FirebaseService.isConnected();
    const dbx = DropboxService.isConnected();
    const gdx = !!_drive()?.isConnected();
    const cfg = State.get('config');
    const nube = fbx || dbx || gdx;
    const modoNube = fbx ? 'firebase' : dbx ? 'dropbox' : 'gdrive';

    const fbxSection = fbx ? `
      <div class="dm-section">
        <div class="dm-section-head">
          <span class="dm-badge dm-badge--firebase">🔥 Firebase</span>
          <span class="dm-section-email">${FirebaseService.currentUserEmail()}</span>
        </div>
        <div class="dm-grid">
          <button class="btn-primary dm-btn" id="dm-fbx-save">Guardar ahora</button>
          <button class="btn-secondary dm-btn" id="dm-fbx-load">Cargar copia</button>
        </div>
        <div class="dm-grid">
          <button class="btn-secondary dm-btn" id="dm-fbx-to-json">↓ Firebase → JSON</button>
          <button class="btn-secondary dm-btn" id="dm-fbx-from-json">↑ JSON → Firebase</button>
        </div>
        <div class="dm-autosave">
          <label>
            <input type="checkbox" id="dm-autosave" ${cfg.autoSave ? 'checked' : ''}>
            Guardar automáticamente cada
          </label>
          <input type="number" id="dm-autosave-mins" class="dm-autosave-interval"
                 value="${cfg.autoSaveInterval || 15}" min="1" max="120"
                 ${!cfg.autoSave ? 'disabled' : ''}>
          <span style="font-size:12px;color:var(--text3)">min</span>
        </div>
        <div class="dm-logout-row">
          <button class="btn-secondary dm-btn" id="dm-fbx-logout" style="color:var(--red)">Cerrar sesión Firebase</button>
        </div>
      </div>` : '';

    const dbxSection = dbx ? `
      <div class="dm-section">
        <div class="dm-section-head">
          <span class="dm-badge dm-badge--dropbox">☁ Dropbox</span>
        </div>
        <div class="dm-grid">
          <button class="btn-primary dm-btn" id="dm-dbx-save">Guardar ahora</button>
          <button class="btn-secondary dm-btn" id="dm-dbx-logout" style="color:var(--red)">Desconectar</button>
        </div>
      </div>` : '';

    const gdxSection = gdx ? `
      <div class="dm-section">
        <div class="dm-section-head">
          <span class="dm-badge dm-badge--dropbox">☁ Google Drive</span>
          <span class="dm-section-email">${_drive().savedEmail().replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))}</span>
        </div>
        <div class="dm-grid">
          <button class="btn-primary dm-btn" id="dm-gdx-save">Guardar ahora</button>
          <button class="btn-secondary dm-btn" id="dm-gdx-logout" style="color:var(--red)">Desconectar</button>
        </div>
        <div style="font-size:11px;color:var(--text3);margin-top:8px;line-height:1.5">
          La copia cifrada está en la carpeta «FinanceApp» de tu Drive. Google da permiso
          por una hora cada vez: si caduca, la app te pedirá reconectar con un toque.
        </div>
      </div>` : '';

    const noCloud = !nube ? `
      <div class="dm-section" style="border-left:3px solid var(--accent)">
        <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:6px">Sin copia de seguridad en la nube</div>
        <div style="font-size:12px;color:var(--text2);margin-bottom:12px;line-height:1.5">
          Tus datos solo están en este dispositivo. Conecta la nube para tenerlos siempre a salvo y sincronizados.
        </div>
        <div class="dm-grid">
          <button class="btn-firebase dm-btn" id="dm-connect-firebase" style="font-size:12px">🔥 Firebase</button>
          <button class="btn-dropbox dm-btn" id="dm-connect-dropbox" style="font-size:12px">☁ Dropbox</button>
          ${_drive()?.disponible() ? '<button class="btn-google dm-btn" id="dm-connect-gdrive" style="font-size:12px">Google Drive</button>' : ''}
        </div>
      </div>` : '';

    UI.openModal(`
      <div class="dm-modal">
        <div class="dm-section">
          <div class="dm-section-head">
            <span class="dm-badge dm-badge--local">Dispositivo</span>
          </div>
          <div class="dm-grid">
            <button class="btn-secondary dm-btn" id="dm-export">↓ Exportar JSON</button>
            <button class="btn-secondary dm-btn" id="dm-import">↑ Importar JSON</button>
          </div>
          ${_respaldoSection()}
        </div>
        ${fbxSection}${dbxSection}${gdxSection}${noCloud}${nube ? _bioSection(modoNube) : ''}${_sesionSection(cfg, { yaHayCierre: nube })}
      </div>`, 'Administrar datos');

    _wireSesionSection();
    if (nube) _wireBioSection(modoNube);

    // Upgrade to cloud (shown when no cloud connected)
    if (!nube) {
      document.getElementById('dm-connect-firebase')?.addEventListener('click', () => AuthModule.connectCloud('firebase'));
      document.getElementById('dm-connect-dropbox')?.addEventListener('click',  () => AuthModule.connectCloud('dropbox'));
      document.getElementById('dm-connect-gdrive')?.addEventListener('click',   () => AuthModule.connectCloud('gdrive'));
    }

    // Google Drive
    if (gdx) {
      document.getElementById('dm-gdx-save')?.addEventListener('click', async () => {
        const btn = document.getElementById('dm-gdx-save');
        btn.disabled = true; btn.textContent = '…';
        try { await _guardarAhora('Google Drive'); }
        catch (e) { UI.toast('Error: ' + e.message, 'err'); }
        finally { btn.disabled = false; btn.textContent = 'Guardar ahora'; }
      });
      document.getElementById('dm-gdx-logout')?.addEventListener('click', async () => {
        if (!window.confirm('¿Desconectar Google Drive?\nLa copia sigue en tu Drive; este dispositivo deja de usarla.')) return;
        _stopAutoSave();
        await AuthModule.logout({ olvidarCuenta: true });
      });
    }

    // Local
    document.getElementById('dm-export')?.addEventListener('click', exportJSON);
    document.getElementById('dm-deshacer-restauracion')?.addEventListener('click', () => {
      if (!window.confirm('¿Volver a los datos que había antes de la última restauración? Los actuales se sustituyen.')) return;
      if (AuthModule.restaurarPuntoDeRestauracion()) {
        UI.closeModal();
        UI.toast('Se ha vuelto a la copia anterior ✓');
        Router.navigate('dashboard');
      } else {
        UI.toast('No se ha podido recuperar la copia anterior', 'err');
      }
    });
    document.getElementById('dm-import')?.addEventListener('click', () => document.getElementById('import-file-input')?.click());

    // Firebase
    if (fbx) {
      document.getElementById('dm-fbx-save')?.addEventListener('click', async () => {
        const btn = document.getElementById('dm-fbx-save');
        btn.disabled = true; btn.textContent = '…';
        // El botón se quedaba en «…» para siempre tras un guardado CORRECTO: el
        // reseteo solo estaba en el `catch`, nunca en el camino feliz. El toast
        // decía «Guardado ✓» pero el botón seguía deshabilitado, así que parecía
        // que algo se había quedado a medias.
        try { await _guardarAhora('Firebase'); }
        catch (e) { UI.toast('Error: ' + e.message, 'err'); }
        finally { btn.disabled = false; btn.textContent = 'Guardar ahora'; }
      });

      document.getElementById('dm-fbx-load')?.addEventListener('click', async () => {
        if (!window.confirm('¿Cargar la copia de Firebase? Se sustituirán los datos locales.')) return;
        const btn = document.getElementById('dm-fbx-load');
        btn.disabled = true; btn.textContent = '…';
        try {
          const backup = await FirebaseService.downloadBackup();
          if (!backup) { UI.toast('Sin copia en Firebase todavía.', 'warn'); btn.disabled = false; btn.textContent = 'Cargar copia'; return; }
          UI.closeModal();
          if (await applyImport(backup, { confirmar: false })) {
            // Local y nube coinciden: que el siguiente arranque no vea conflicto.
            StorageAdapter.marcarSincronizado(FirebaseService.ultimaRevBackup());
          }
        } catch (e) { UI.toast('Error: ' + e.message, 'err'); btn.disabled = false; btn.textContent = 'Cargar copia'; }
      });

      document.getElementById('dm-fbx-to-json')?.addEventListener('click', async () => {
        try { await _exportFirebaseToJSON(); } catch (e) { UI.toast('Error: ' + e.message, 'err'); }
      });

      document.getElementById('dm-fbx-from-json')?.addEventListener('click', () =>
        document.getElementById('fbx-import-file-input')?.click()
      );

      const toggle = document.getElementById('dm-autosave');
      const minsEl = document.getElementById('dm-autosave-mins');
      toggle?.addEventListener('change', () => {
        minsEl.disabled = !toggle.checked;
        _saveAutoSaveCfg(toggle.checked, minsEl.value);
      });
      minsEl?.addEventListener('change', () => _saveAutoSaveCfg(toggle.checked, minsEl.value));

      document.getElementById('dm-fbx-logout')?.addEventListener('click', async () => {
        if (!window.confirm('¿Cerrar sesión de Firebase?\nTendrás que volver a introducir tu clave de cifrado la próxima vez.')) return;
        _stopAutoSave();
        // AuthModule.logout borra también la sesión persistida y recarga
        await AuthModule.logout();
      });
    }

    // Dropbox
    if (dbx) {
      document.getElementById('dm-dbx-save')?.addEventListener('click', async () => {
        const btn = document.getElementById('dm-dbx-save');
        btn.disabled = true; btn.textContent = '…';
        try { await _guardarAhora('Dropbox'); }
        catch (e) { UI.toast('Error: ' + e.message, 'err'); }
        finally { btn.disabled = false; btn.textContent = 'Guardar ahora'; }
      });

      document.getElementById('dm-dbx-logout')?.addEventListener('click', async () => {
        if (!window.confirm('¿Desconectar Dropbox?\nSe olvidará el token guardado en este dispositivo.')) return;
        _stopAutoSave();
        await AuthModule.logout({ olvidarCuenta: true });
      });
    }
  }

  /**
   * «Guardar ahora». Pasa por el aviso de guardado cuando existe, para que el
   * botón y el aviso «Tienes cambios sin guardar» no vayan cada uno por su
   * lado: guardar desde aquí también lo da por atendido.
   */
  async function _guardarAhora(nombre) {
    const aviso = window.FinanceApp?.ui?.avisoGuardado;
    if (aviso) { await aviso.guardarAhora(); return; }
    if ((await AuthModule.guardarEnNube()) === 'subido') UI.toast(`Guardado en ${nombre} ✓`);
  }

  // ── Has data ─────────────────────────────────────────────────────────────────
  function hasData() {
    const loans    = State.get('loans')    || [];
    const expenses = State.get('expenses') || [];
    const accounts = State.get('accounts') || [];
    const realAccounts = accounts.filter(a => a._id !== 'default' || a.saldoInicial > 0 || (a.historicoSaldos||[]).length > 0);
    return loans.length > 0 || expenses.length > 0 || realAccounts.length > 0;
  }

  function showWelcomeIfEmpty() {
    if (hasData()) return;
    document.getElementById('welcome-overlay')?.classList.remove('hidden');
  }

  function hideWelcome() {
    document.getElementById('welcome-overlay')?.classList.add('hidden');
  }

  // ── Init ─────────────────────────────────────────────────────────────────────
  // ── Desbloqueo con huella ─────────────────────────────────────────────────────
  // Detectar si hay autenticador de plataforma es asíncrono
  // (`isUserVerifyingPlatformAuthenticatorAvailable`), pero abrir el modal de
  // datos es una acción del usuario que no puede esperar a una promesa: se
  // comprueba UNA vez al arrancar y se cachea. Es un hecho del dispositivo que
  // no cambia a media sesión.
  let _bioDisponible = false;
  function _comprobarBioDisponible() {
    window.FinanceApp?.biometria?.disponible().then(v => { _bioDisponible = v; }).catch(() => {});
  }

  /** Pide la clave de cifrado ACTUAL para envolverla — no la inventa ni la reutiliza a ciegas. */
  function _pedirPassphraseParaHuella() {
    return new Promise(resolve => {
      UI.openModal(`
        <p style="font-size:12px;color:var(--text2);line-height:1.6;margin-bottom:14px">
          Para activar el desbloqueo con huella hace falta confirmar tu clave de
          cifrado actual una vez. A partir de ahora, la huella la recuerda por ti.
        </p>
        <div class="form-group" style="margin-bottom:14px">
          <input type="password" id="bio-confirm-pass" class="auth-input" placeholder="Tu clave de cifrado" autocomplete="current-password"/>
        </div>
        <div id="bio-confirm-error" class="auth-error hidden" style="margin-bottom:10px"></div>
        <div class="flex gap-8" style="justify-content:flex-end">
          <button class="btn-secondary" id="bio-confirm-cancel">Cancelar</button>
          <button class="btn-primary" id="bio-confirm-ok">Continuar</button>
        </div>`,
        'Confirma tu clave de cifrado');
      const input = document.getElementById('bio-confirm-pass');
      input?.focus();
      const terminar = valor => { UI.closeModal(); resolve(valor); };
      document.getElementById('bio-confirm-cancel')?.addEventListener('click', () => terminar(null));
      document.getElementById('bio-confirm-ok')?.addEventListener('click', () => {
        const v = input?.value;
        if (!v) { document.getElementById('bio-confirm-error').textContent = 'Introduce tu clave.'; document.getElementById('bio-confirm-error').classList.remove('hidden'); return; }
        terminar(v);
      });
      input?.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('bio-confirm-ok')?.click(); });
    });
  }

  /** Sección "Desbloqueo con huella", solo con nube conectada y autenticador disponible. */
  function _bioSection(modo) {
    const bio = window.FinanceApp?.biometria;
    if (!bio || !_bioDisponible) return '';
    const activo = bio.registrada();
    const graciaActual = bio.graciaMinutos();
    return `
      <div class="dm-section">
        <div class="dm-section-head">
          <span class="dm-badge dm-badge--local">👆 Huella</span>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)">
          <label class="toggle"><input type="checkbox" id="dm-bio-toggle" ${activo ? 'checked' : ''}/><span class="toggle-slider"></span></label>
          Desbloquear con huella dactilar (o el sensor de este dispositivo)
        </label>
        <div id="dm-bio-gracia-row" style="margin-top:10px;display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text2)${activo ? '' : ';display:none'}">
          No pedir nada durante
          <input type="number" id="dm-bio-gracia" value="${graciaActual}" min="0" max="120" style="width:56px" class="auth-input"/>
          min. tras desbloquear
        </div>
        <div style="font-size:11px;color:var(--text3);margin-top:8px;line-height:1.5">
          Solo funciona en este dispositivo. Si lo desactivas o cambias de
          dispositivo, seguirá pidiéndose la clave de siempre.
        </div>
      </div>`;
  }

  function _wireBioSection(modo) {
    const bio = window.FinanceApp?.biometria;
    if (!bio) return;
    const toggle = document.getElementById('dm-bio-toggle');
    const graciaRow = document.getElementById('dm-bio-gracia-row');
    const graciaInput = document.getElementById('dm-bio-gracia');

    toggle?.addEventListener('change', async () => {
      if (toggle.checked) {
        const pass = await _pedirPassphraseParaHuella();
        // El diálogo de confirmación reutiliza el mismo modal que "Administrar
        // datos" (no hay pila de modales, ver UI.openModal): al abrirse
        // sustituye su contenido, y al cerrarse deja el modal cerrado del
        // todo. Por eso este modal se reabre siempre al terminar — si no, el
        // usuario se quedaba fuera sin más, y `toggle`/`graciaRow` habrían
        // dejado de estar en el documento.
        if (!pass) { openDataModal(); return; }
        const servicio = modo === 'firebase' ? FirebaseService : modo === 'gdrive' ? _drive() : DropboxService;
        if (!servicio.esClaveActual(pass)) {
          UI.toast('Esa no es tu clave de cifrado actual.', 'err');
          openDataModal();
          return;
        }
        try {
          await bio.registrar(pass, modo);
          UI.toast('Huella activada ✓');
        } catch (e) {
          UI.toast('No se ha podido activar: ' + e.message, 'err');
        } finally {
          openDataModal();
        }
      } else {
        bio.olvidar();
        UI.toast('Huella desactivada');
        if (graciaRow) graciaRow.style.display = 'none';
      }
    });

    graciaInput?.addEventListener('change', () => {
      bio.configurarGracia(parseInt(graciaInput.value, 10) || 0);
    });
  }

  function init() {
    _comprobarBioDisponible();
    // Botón único de gestión de datos
    document.getElementById('btn-data-mgmt')?.addEventListener('click', openDataModal);

    // File inputs (hidden, triggered desde el modal)
    const localInput = document.getElementById('import-file-input');
    localInput?.addEventListener('change', e => {
      const f = e.target.files?.[0]; if (f) importFromFile(f);
      localInput.value = '';
    });

    const fbxInput = document.getElementById('fbx-import-file-input');
    fbxInput?.addEventListener('change', async e => {
      const f = e.target.files?.[0];
      if (f) { try { await _importJSONToFirebase(f); } catch(err) { UI.toast('Error: ' + err.message, 'err'); } }
      fbxInput.value = '';
    });

    // Welcome overlay
    const welcomeInput = document.getElementById('welcome-file-input');
    document.getElementById('welcome-import-btn')?.addEventListener('click', () => welcomeInput?.click());
    welcomeInput?.addEventListener('change', e => {
      const f = e.target.files?.[0]; if (f) importFromFile(f);
      welcomeInput.value = '';
    });
    document.getElementById('welcome-start-btn')?.addEventListener('click', () => {
      hideWelcome();
      const cfg = State.get('config');
      if (!cfg.onboardingDone) OnboardingModule.show();
    });

    const dropZone = document.getElementById('welcome-drop-hint');
    dropZone?.addEventListener('click', () => welcomeInput?.click());

    const setupDrop = (el) => {
      if (!el) return;
      el.addEventListener('dragover',  e => { e.preventDefault(); dropZone?.classList.add('drag-over'); });
      el.addEventListener('dragleave', e => { if (!el.contains(e.relatedTarget)) dropZone?.classList.remove('drag-over'); });
      el.addEventListener('drop',      e => {
        e.preventDefault(); dropZone?.classList.remove('drag-over');
        const f = e.dataTransfer?.files?.[0]; if (f) importFromFile(f);
      });
    };
    setupDrop(document.getElementById('welcome-drop-zone'));

    document.addEventListener('dragover',  e => e.preventDefault());
    document.addEventListener('drop', e => {
      e.preventDefault();
      const f = e.dataTransfer?.files?.[0];
      if (f?.name?.endsWith('.json')) { if (window.confirm(`¿Importar "${f.name}"?`)) importFromFile(f); }
    });
  }

  return {
    init, exportJSON, importFromFile, applyImport,
    hasData, showWelcomeIfEmpty, hideWelcome,
    openDataModal, initAutoSave,
  };
})();

// Publicado para el paquete nuevo: ver la nota al final de common/state.js.
globalThis.DataIO = DataIO;
