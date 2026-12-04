// ── auth/oauth-nube ───────────────────────────────────────────────────────────
// Lo común a «Conectar con Dropbox» y «Conectar con Google Drive»: la URL de
// retorno, PKCE y la lectura de la vuelta del proveedor.
//
// Se va al proveedor con una redirección de página completa, no con una
// ventana emergente: en una PWA instalada (sobre todo en iOS) las ventanas
// emergentes se abren fuera de la app y pierden el enlace con ella. Los datos
// no se pierden al irse: están en el almacenamiento local. Lo que hace falta
// para validar la vuelta (el `state` y el verificador PKCE) se deja en
// sessionStorage, que sobrevive a la redirección dentro de la misma pestaña.

const OAuthNube = (() => {
  const SS_PENDIENTE = 'financeapp_oauth_pendiente';
  /** Una vuelta más vieja que esto no se acepta. */
  const CADUCA_MS = 15 * 60 * 1000;

  const config = () => globalThis.NUBE_CONFIG || {};

  /** La URL de la app sin consulta ni fragmento, y sin «index.html»: la que se registra en cada consola. */
  function redirectUri(loc = globalThis.location) {
    const u = new URL(loc.href);
    u.search = '';
    u.hash = '';
    u.pathname = u.pathname.replace(/index\.html$/, '');
    return u.href;
  }

  const base64url = bytes =>
    btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

  function aleatorio(n = 32) {
    const b = new Uint8Array(n);
    crypto.getRandomValues(b);
    return base64url(b);
  }

  /** Verificador y reto PKCE (S256). */
  async function pkce() {
    const verifier = aleatorio(48);
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    return { verifier, challenge: base64url(new Uint8Array(hash)) };
  }

  /** Apunta a qué se va y devuelve el `state` que el proveedor nos devolverá. */
  function guardarPendiente(datos) {
    const state = aleatorio(24);
    sessionStorage.setItem(SS_PENDIENTE, JSON.stringify({ ...datos, state, creado: Date.now() }));
    return state;
  }

  /**
   * Lee la vuelta del proveedor de la URL. Dropbox la deja en la consulta
   * (?code=…&state=…); Google, en el fragmento (#access_token=…&state=…).
   * Devuelve null si la URL no trae nada; si trae algo, consume lo pendiente
   * (solo vale una vez) y lo valida.
   */
  function leerRetorno(loc = globalThis.location) {
    const params = new URLSearchParams(loc.search);
    const frag = new URLSearchParams((loc.hash || '').replace(/^#/, ''));
    const p = k => frag.get(k) ?? params.get(k);
    const state = p('state');
    if (!state || !(p('code') || p('access_token') || p('error'))) return null;
    let pendiente = null;
    try { pendiente = JSON.parse(sessionStorage.getItem(SS_PENDIENTE) || 'null'); } catch { pendiente = null; }
    sessionStorage.removeItem(SS_PENDIENTE);
    if (!pendiente || pendiente.state !== state || Date.now() - pendiente.creado > CADUCA_MS) {
      return { valido: false, error: 'La vuelta del inicio de sesión no coincide o ha caducado. Inténtalo de nuevo.' };
    }
    const { state: _s, creado: _c, ...resto } = pendiente;
    return {
      valido: true,
      ...resto,
      code: p('code'),
      accessToken: p('access_token'),
      expiresIn: Number(p('expires_in')) || null,
      error: p('error'),
      errorDescripcion: p('error_description'),
    };
  }

  /** Quita de la barra de direcciones lo que ha dejado el proveedor. */
  function limpiarUrl(loc = globalThis.location, hist = globalThis.history) {
    const u = new URL(loc.href);
    u.search = '';
    u.hash = '';
    hist?.replaceState?.(null, '', u.pathname);
  }

  return { config, redirectUri, pkce, aleatorio, guardarPendiente, leerRetorno, limpiarUrl, SS_PENDIENTE };
})();

globalThis.OAuthNube = OAuthNube;
