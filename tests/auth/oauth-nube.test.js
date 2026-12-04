// @vitest-environment happy-dom
// Lo común a «Conectar con Dropbox / Google Drive» (auth/oauth-nube.js): URL de
// retorno, PKCE y validación de la vuelta del proveedor.
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';

let O;
beforeAll(async () => {
  await import('../../auth/oauth-nube.js');
  O = globalThis.OAuthNube;
});
beforeEach(() => sessionStorage.clear());

const loc = (href) => new URL(href);

describe('OAuthNube', () => {
  it('la URL de retorno es la de la app, sin consulta, fragmento ni index.html', () => {
    expect(O.redirectUri(loc('https://x.github.io/FinanceApp/index.html?a=1#b'))).toBe('https://x.github.io/FinanceApp/');
    expect(O.redirectUri(loc('https://x.github.io/FinanceApp/'))).toBe('https://x.github.io/FinanceApp/');
  });

  it('PKCE: el reto es el SHA-256 del verificador en base64url', async () => {
    const { verifier, challenge } = await O.pkce();
    expect(verifier).toMatch(/^[A-Za-z0-9_-]{43,128}$/);
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    const esperado = btoa(String.fromCharCode(...h)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    expect(challenge).toBe(esperado);
  });

  it('sin nada en la URL no hay vuelta', () => {
    expect(O.leerRetorno(loc('https://x.github.io/app/'))).toBeNull();
    expect(O.leerRetorno(loc('https://x.github.io/app/#dashboard'))).toBeNull();
  });

  it('vuelta de Dropbox (código en la consulta) con su verificador', () => {
    const state = O.guardarPendiente({ proveedor: 'dropbox', motivo: 'conectar', verifier: 'v123' });
    const r = O.leerRetorno(loc(`https://x.github.io/app/?code=abc&state=${state}`));
    expect(r).toMatchObject({ valido: true, proveedor: 'dropbox', code: 'abc', verifier: 'v123', motivo: 'conectar' });
    // Solo vale una vez
    expect(O.leerRetorno(loc(`https://x.github.io/app/?code=abc&state=${state}`)).valido).toBe(false);
  });

  it('vuelta de Google (permiso en el fragmento)', () => {
    const state = O.guardarPendiente({ proveedor: 'gdrive', motivo: 'reanudar' });
    const r = O.leerRetorno(loc(`https://x.github.io/app/#access_token=tok&expires_in=3599&state=${state}`));
    expect(r).toMatchObject({ valido: true, proveedor: 'gdrive', accessToken: 'tok', expiresIn: 3599 });
  });

  it('un state que no es el nuestro no se acepta', () => {
    O.guardarPendiente({ proveedor: 'gdrive' });
    const r = O.leerRetorno(loc('https://x.github.io/app/#access_token=tok&state=otro'));
    expect(r.valido).toBe(false);
  });

  it('los errores del proveedor llegan como tales', () => {
    const state = O.guardarPendiente({ proveedor: 'gdrive', motivo: 'reanudar', silencioso: true });
    const r = O.leerRetorno(loc(`https://x.github.io/app/#error=interaction_required&state=${state}`));
    expect(r).toMatchObject({ valido: true, error: 'interaction_required', silencioso: true });
  });
});
