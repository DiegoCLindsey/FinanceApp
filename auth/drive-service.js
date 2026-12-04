// ── auth/drive-service ────────────────────────────────────────────────────────
// Copia cifrada en Google Drive. Misma forma que DropboxService (auth.js) y
// FirebaseService, para que AuthModule y DataIO las traten igual.
//
// · Permiso `drive.file`: la app solo ve los ficheros que ella misma crea, no
//   el resto del Drive. Los deja en una carpeta «FinanceApp», visible.
// · Los datos se cifran en el dispositivo (CryptoService.encryptPortable)
//   antes de subir: Google solo guarda texto ilegible.
// · Sesión: una web sin servidor solo puede conseguir de Google un permiso de
//   una hora (flujo de token). Se guarda en sessionStorage —sobrevive a una
//   recarga, no a cerrar la pestaña— y, cuando falta, se pide otro con una
//   redirección «silenciosa» (prompt=none): si sigues con la sesión de Google
//   abierta, vuelve al momento sin preguntar nada.
//
// Depende de: OAuthNube, CryptoService, StorageAdapter, FinanceApp.datos.

const DriveService = (() => {
  const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
  const API = 'https://www.googleapis.com/drive/v3';
  const UPLOAD = 'https://www.googleapis.com/upload/drive/v3';
  const SCOPE = 'https://www.googleapis.com/auth/drive.file';
  const CARPETA = 'FinanceApp';
  const MIME_CARPETA = 'application/vnd.google-apps.folder';

  const LS_CUENTA = 'financeapp_gdrive_cuenta'; // { email, carpetaId }
  const SS_TOKEN = 'financeapp_gdrive_token'; // { t, exp }
  /** Margen para no usar un permiso a punto de caducar. */
  const MARGEN_MS = 60 * 1000;

  let _token = null;
  let _exp = 0;
  let _passphrase = null;

  /** Fichero de cada proyecto (como en Dropbox: el `default`, sin sufijo). */
  function nombreFichero() {
    const id = globalThis.FinanceApp?.proyectos?.activo?.()?._id;
    return !id || id === 'default' ? 'financeapp_backup.enc' : `financeapp_backup_${id}.enc`;
  }

  // ── Cuenta y permiso ─────────────────────────────────────────────────────────
  const disponible = () => !!OAuthNube.config().googleClientId;

  function _leerCuenta() {
    try { return JSON.parse(localStorage.getItem(LS_CUENTA) || 'null'); } catch { return null; }
  }
  function _guardarCuenta(c) { localStorage.setItem(LS_CUENTA, JSON.stringify(c)); }

  function _cargarToken() {
    if (_token && _exp - MARGEN_MS > Date.now()) return;
    try {
      const s = JSON.parse(sessionStorage.getItem(SS_TOKEN) || 'null');
      if (s?.t && s.exp - MARGEN_MS > Date.now()) { _token = s.t; _exp = s.exp; return; }
    } catch { /* nada guardado */ }
    _token = null; _exp = 0;
  }
  function tokenValido() { _cargarToken(); return !!_token; }

  /**
   * Va a Google a por un permiso. `silencioso`: sin pantallas (prompt=none);
   * si Google necesita preguntar algo, vuelve con un error y se ofrece el botón.
   */
  function iniciarOAuth(motivo = 'conectar', { silencioso = false } = {}) {
    const cfg = OAuthNube.config();
    if (!cfg.googleClientId) throw new Error('Google Drive no está configurado en esta instalación.');
    const state = OAuthNube.guardarPendiente({ proveedor: 'gdrive', motivo, silencioso });
    const p = new URLSearchParams({
      client_id: cfg.googleClientId,
      redirect_uri: OAuthNube.redirectUri(),
      response_type: 'token',
      scope: SCOPE,
      include_granted_scopes: 'true',
      state,
    });
    const email = _leerCuenta()?.email;
    if (email) p.set('login_hint', email);
    if (silencioso) p.set('prompt', 'none');
    globalThis.location.assign(`${AUTH_URL}?${p}`);
  }

  /** Procesa la vuelta de Google. Devuelve el email de la cuenta. */
  async function completarOAuth(retorno) {
    if (retorno.error) {
      const e = new Error(
        retorno.error === 'access_denied'
          ? 'Has cancelado el acceso a Google Drive.'
          : 'Google no ha dado acceso a Drive (' + retorno.error + ').',
      );
      // Con prompt=none: hay que preguntar (iniciar sesión, dar permiso).
      e.code = /interaction_required|login_required|consent_required|account_selection_required/.test(retorno.error)
        ? 'gdrive-interaccion'
        : 'gdrive-oauth';
      throw e;
    }
    if (!retorno.accessToken) throw new Error('Google no ha devuelto ningún permiso.');
    _token = retorno.accessToken;
    _exp = Date.now() + (retorno.expiresIn || 3600) * 1000;
    sessionStorage.setItem(SS_TOKEN, JSON.stringify({ t: _token, exp: _exp }));
    let email = _leerCuenta()?.email || '';
    try {
      const r = await _fetch(`${API}/about?fields=user(emailAddress)`);
      email = (await r.json())?.user?.emailAddress || email;
    } catch (e) {
      if (e?.code === 'gdrive-reconectar') throw e;
    }
    const previa = _leerCuenta();
    _guardarCuenta({ email, carpetaId: previa?.email === email ? previa.carpetaId : undefined });
    return email;
  }

  function setPassphrase(p) { _passphrase = p; }
  function hasSavedSession() { return !!_leerCuenta(); }
  /** Conectada «lógicamente»: hay cuenta y clave. Puede faltar el permiso (ver necesitaReconectar). */
  function isConnected() { return !!_passphrase && hasSavedSession(); }
  function necesitaReconectar() { return isConnected() && !tokenValido(); }
  function savedEmail() { return _leerCuenta()?.email || ''; }
  function esClaveActual(p) { return !!_passphrase && p === _passphrase; }

  function forget() {
    _token = null; _exp = 0; _passphrase = null;
    localStorage.removeItem(LS_CUENTA);
    sessionStorage.removeItem(SS_TOKEN);
  }

  // ── API ──────────────────────────────────────────────────────────────────────
  function _reconectar() {
    const e = new Error('El permiso de Google Drive ha caducado: vuelve a conectar.');
    e.code = 'gdrive-reconectar';
    return e;
  }

  async function _fetch(url, opciones = {}) {
    if (!tokenValido()) throw _reconectar();
    const resp = await fetch(url, {
      ...opciones,
      headers: { ...(opciones.headers || {}), Authorization: 'Bearer ' + _token },
    });
    if (resp.status === 401) {
      _token = null; _exp = 0;
      sessionStorage.removeItem(SS_TOKEN);
      throw _reconectar();
    }
    return resp;
  }

  async function _json(resp, que) {
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(`Google Drive: no se pudo ${que} (${err?.error?.message || 'HTTP ' + resp.status}).`);
    }
    return resp.json();
  }

  const _q = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

  async function _buscar(q, campos = 'id') {
    const url = `${API}/files?${new URLSearchParams({ q, spaces: 'drive', fields: `files(${campos})`, pageSize: '10' })}`;
    const datos = await _json(await _fetch(url), 'buscar la copia');
    return datos.files?.[0] || null;
  }

  /** La carpeta «FinanceApp» (la crea si no está). */
  async function _carpetaId() {
    const cuenta = _leerCuenta() || {};
    if (cuenta.carpetaId) return cuenta.carpetaId;
    let carpeta = await _buscar(`name='${CARPETA}' and mimeType='${MIME_CARPETA}' and trashed=false`);
    if (!carpeta) {
      carpeta = await _json(
        await _fetch(`${API}/files?fields=id`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: CARPETA, mimeType: MIME_CARPETA }),
        }),
        'crear la carpeta',
      );
    }
    _guardarCuenta({ ...cuenta, carpetaId: carpeta.id });
    return carpeta.id;
  }

  async function _fichero() {
    const carpeta = await _carpetaId();
    return _buscar(`name='${_q(nombreFichero())}' and '${carpeta}' in parents and trashed=false`, 'id,version,modifiedTime');
  }

  /** Fecha (ms) y revisión de la copia vista en la última descarga o subida. */
  let _ultimaFechaBackup = null;
  let _ultimaRev = null;
  const ultimaFechaBackup = () => _ultimaFechaBackup;
  const ultimaRevBackup = () => _ultimaRev;

  /** La revisión de la copia remota (el `version` de Drive); null si no hay copia. */
  async function revRemota() {
    if (!isConnected()) throw new Error('No conectado a Google Drive.');
    const f = await _fichero();
    return f ? String(f.version) : null;
  }

  async function uploadBackup({ forzar = false } = {}) {
    if (!isConnected()) throw new Error('No conectado a Google Drive.');
    const existente = await _fichero();
    if (!forzar && existente && String(existente.version) !== StorageAdapter.baseNube()) {
      const e = new Error('La copia de la nube ha cambiado desde otro dispositivo.');
      e.code = 'conflicto-nube';
      throw e;
    }
    const selloAlEmpezar = StorageAdapter.modificadoEn();
    const snapshot = globalThis.FinanceApp?.datos?.snapshot?.();
    if (!snapshot) throw new Error('No se pueden leer los datos para subirlos.');
    const cifrado = await CryptoService.encryptPortable(_passphrase, snapshot);

    let meta;
    if (existente) {
      meta = await _json(
        await _fetch(`${UPLOAD}/files/${existente.id}?uploadType=media&fields=id,version,modifiedTime`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'text/plain' },
          body: cifrado,
        }),
        'subir la copia',
      );
    } else {
      const limite = 'financeapp' + OAuthNube.aleatorio(12);
      const cuerpo =
        `--${limite}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
        JSON.stringify({ name: nombreFichero(), parents: [await _carpetaId()], mimeType: 'text/plain' }) +
        `\r\n--${limite}\r\nContent-Type: text/plain\r\n\r\n${cifrado}\r\n--${limite}--`;
      meta = await _json(
        await _fetch(`${UPLOAD}/files?uploadType=multipart&fields=id,version,modifiedTime`, {
          method: 'POST',
          headers: { 'Content-Type': `multipart/related; boundary=${limite}` },
          body: cuerpo,
        }),
        'crear la copia',
      );
    }
    _ultimaRev = meta.version != null ? String(meta.version) : null;
    _ultimaFechaBackup = meta.modifiedTime ? Date.parse(meta.modifiedTime) : Date.now();
    StorageAdapter.marcarSincronizado(_ultimaRev, selloAlEmpezar);
  }

  async function downloadBackup() {
    if (!isConnected()) throw new Error('No conectado a Google Drive.');
    const f = await _fichero();
    if (!f) return null;
    const resp = await _fetch(`${API}/files/${f.id}?alt=media`);
    if (!resp.ok) throw new Error('Google Drive: no se pudo descargar la copia (HTTP ' + resp.status + ').');
    _ultimaFechaBackup = f.modifiedTime ? Date.parse(f.modifiedTime) : null;
    _ultimaRev = f.version != null ? String(f.version) : null;
    const cifrado = await resp.text();
    try {
      return await CryptoService.decryptPortable(_passphrase, cifrado);
    } catch {
      throw new Error('No se pudo descifrar la copia de Google Drive. Clave de cifrado incorrecta.');
    }
  }

  return {
    disponible, iniciarOAuth, completarOAuth, setPassphrase, hasSavedSession, isConnected,
    necesitaReconectar, tokenValido, savedEmail, esClaveActual, forget,
    revRemota, uploadBackup, downloadBackup, ultimaFechaBackup, ultimaRevBackup, nombreFichero,
  };
})();

globalThis.DriveService = DriveService;
