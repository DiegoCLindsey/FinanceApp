// ── auth/nube-config ──────────────────────────────────────────────────────────
// Identificadores de las apps registradas en cada proveedor de nube. Son
// PÚBLICOS por diseño (el flujo OAuth de una web sin servidor no usa secretos:
// PKCE en Dropbox, token implícito en Google), así que pueden ir en el
// repositorio. Mientras estén vacíos, el botón de ese proveedor no aparece.
//
// Cómo obtenerlos: docs/15-nube-oauth.md. En las dos consolas hay que dar de
// alta como URL de retorno la dirección de la app (la que sale en la ayuda de
// cada proveedor dentro de la propia app).
window.NUBE_CONFIG = {
  /** Dropbox → App Console → tu app → Settings → «App key». */
  dropboxAppKey: '',
  /** Google Cloud → APIs y servicios → Credenciales → ID de cliente OAuth (tipo «Aplicación web»). */
  googleClientId: '',
};
