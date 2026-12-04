// @vitest-environment happy-dom
// Copia cifrada en Google Drive (auth/drive-service.js), contra una API de
// Drive simulada en memoria.
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';

let D;
const datos = { expenses: [{ _id: 'e1', concepto: 'Alquiler' }], loans: [] };

/** Drive de mentira: carpetas y ficheros en memoria, con su `version`. */
function driveFalso() {
  const ficheros = new Map();
  let n = 0;
  const llamadas = [];
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
  const fetchFalso = vi.fn(async (url, op = {}) => {
    const u = new URL(url);
    const metodo = op.method || 'GET';
    llamadas.push(`${metodo} ${u.pathname}`);
    if (op.headers?.Authorization !== 'Bearer tok') return json({ error: { message: 'no' } }, 401);
    if (u.pathname === '/drive/v3/about') return json({ user: { emailAddress: 'yo@gmail.com' } });
    if (u.pathname === '/drive/v3/files' && metodo === 'GET') {
      const q = u.searchParams.get('q');
      const nombre = /name='([^']+)'/.exec(q)[1];
      const padre = /'([^']+)' in parents/.exec(q)?.[1];
      const f = [...ficheros.values()].filter((x) => x.name === nombre && (!padre || x.parents?.includes(padre)));
      return json({ files: f.map(({ id, version, modifiedTime }) => ({ id, version, modifiedTime })) });
    }
    if (u.pathname === '/drive/v3/files' && metodo === 'POST') {
      const meta = JSON.parse(op.body);
      const id = 'f' + ++n;
      ficheros.set(id, { ...meta, id, version: '1', modifiedTime: new Date().toISOString() });
      return json({ id });
    }
    if (u.pathname === '/upload/drive/v3/files' && metodo === 'POST') {
      const [, metaTxt, contenido] = /\r\n\r\n(\{.*?\})\r\n--[^\r]+\r\nContent-Type: text\/plain\r\n\r\n([\s\S]*?)\r\n--/.exec(op.body);
      const meta = JSON.parse(metaTxt);
      const id = 'f' + ++n;
      ficheros.set(id, { ...meta, id, version: '1', contenido, modifiedTime: new Date().toISOString() });
      return json({ id, version: '1', modifiedTime: ficheros.get(id).modifiedTime });
    }
    const m = /\/upload\/drive\/v3\/files\/(\w+)/.exec(u.pathname);
    if (m && metodo === 'PATCH') {
      const f = ficheros.get(m[1]);
      f.contenido = op.body;
      f.version = String(Number(f.version) + 1);
      return json({ id: f.id, version: f.version, modifiedTime: new Date().toISOString() });
    }
    const g = /\/drive\/v3\/files\/(\w+)/.exec(u.pathname);
    if (g && u.searchParams.get('alt') === 'media') return new Response(ficheros.get(g[1]).contenido);
    return json({ error: { message: 'ruta no simulada ' + u.pathname } }, 404);
  });
  return { ficheros, llamadas, fetchFalso };
}

beforeAll(async () => {
  globalThis.NUBE_CONFIG = { googleClientId: 'cliente.apps.googleusercontent.com' };
  await import('../../common/crypto.js');
  await import('../../common/storage.js');
  await import('../../auth/oauth-nube.js');
  await import('../../auth/drive-service.js');
  D = globalThis.DriveService;
});

let drive;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  D.forget();
  drive = driveFalso();
  globalThis.fetch = drive.fetchFalso;
  globalThis.FinanceApp = { datos: { snapshot: () => datos }, proyectos: { activo: () => ({ _id: 'default' }) } };
});

const conectar = async () => {
  const email = await D.completarOAuth({ valido: true, accessToken: 'tok', expiresIn: 3600 });
  D.setPassphrase('secreta');
  return email;
};

describe('DriveService', () => {
  it('se ofrece solo con Client ID configurado', () => {
    expect(D.disponible()).toBe(true);
  });

  it('iniciar sesión pide solo drive.file, por redirección, y en silencio cuando se pide', () => {
    const assign = vi.fn();
    const original = globalThis.location;
    Object.defineProperty(globalThis, 'location', { value: { href: 'https://x.github.io/app/', assign }, configurable: true });
    try {
      D.iniciarOAuth('reanudar', { silencioso: true });
      const url = new URL(assign.mock.calls[0][0]);
      expect(url.origin + url.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth');
      expect(url.searchParams.get('scope')).toBe('https://www.googleapis.com/auth/drive.file');
      expect(url.searchParams.get('response_type')).toBe('token');
      expect(url.searchParams.get('prompt')).toBe('none');
      expect(url.searchParams.get('redirect_uri')).toBe('https://x.github.io/app/');
    } finally {
      Object.defineProperty(globalThis, 'location', { value: original, configurable: true });
    }
  });

  it('al volver de Google guarda la cuenta y el permiso dura una hora', async () => {
    expect(await conectar()).toBe('yo@gmail.com');
    expect(D.hasSavedSession()).toBe(true);
    expect(D.savedEmail()).toBe('yo@gmail.com');
    expect(D.isConnected()).toBe(true);
    expect(D.tokenValido()).toBe(true);
  });

  it('sin copia, descargar da null; subir crea la carpeta FinanceApp y el fichero cifrado', async () => {
    await conectar();
    expect(await D.downloadBackup()).toBeNull();
    await D.uploadBackup();
    const todos = [...drive.ficheros.values()];
    const carpeta = todos.find((f) => f.mimeType === 'application/vnd.google-apps.folder');
    const fichero = todos.find((f) => f.name === 'financeapp_backup.enc');
    expect(carpeta.name).toBe('FinanceApp');
    expect(fichero.parents).toEqual([carpeta.id]);
    // Google solo ve texto cifrado
    expect(fichero.contenido).not.toContain('Alquiler');
    expect(StorageAdapter.baseNube()).toBe('1');
  });

  it('ida y vuelta: lo que se sube se descarga y descifra igual', async () => {
    await conectar();
    await D.uploadBackup();
    expect(await D.downloadBackup()).toEqual(datos);
    expect(D.ultimaRevBackup()).toBe('1');
  });

  it('la segunda subida actualiza el mismo fichero (nueva versión), no crea otro', async () => {
    await conectar();
    await D.uploadBackup();
    await D.uploadBackup();
    expect([...drive.ficheros.values()].filter((f) => f.name === 'financeapp_backup.enc')).toHaveLength(1);
    expect(StorageAdapter.baseNube()).toBe('2');
  });

  it('si otro dispositivo ha subido entre medias, avisa de conflicto en vez de pisar', async () => {
    await conectar();
    await D.uploadBackup();
    const f = [...drive.ficheros.values()].find((x) => x.name === 'financeapp_backup.enc');
    f.version = '7';
    await expect(D.uploadBackup()).rejects.toMatchObject({ code: 'conflicto-nube' });
    await D.uploadBackup({ forzar: true });
    expect(f.version).toBe('8');
  });

  it('con otra clave no descifra', async () => {
    await conectar();
    await D.uploadBackup();
    D.setPassphrase('otra');
    await expect(D.downloadBackup()).rejects.toThrow(/Clave de cifrado incorrecta/);
  });

  it('cada proyecto tiene su fichero', async () => {
    await conectar();
    globalThis.FinanceApp.proyectos.activo = () => ({ _id: 'casa' });
    expect(D.nombreFichero()).toBe('financeapp_backup_casa.enc');
  });

  it('con el permiso caducado (pasada la hora) pide reconectar, sin perder la cuenta', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      await conectar();
      vi.setSystemTime(Date.now() + 2 * 3600_000);
      expect(D.necesitaReconectar()).toBe(true);
      await expect(D.uploadBackup()).rejects.toMatchObject({ code: 'gdrive-reconectar' });
      expect(D.hasSavedSession()).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it('si Google rechaza el permiso (401) pide reconectar', async () => {
    await D.completarOAuth({ valido: true, accessToken: 'tok', expiresIn: 3600 });
    D.setPassphrase('secreta');
    await D.completarOAuth({ valido: true, accessToken: 'malo', expiresIn: 3600 }).catch(() => {});
    await expect(D.uploadBackup()).rejects.toMatchObject({ code: 'gdrive-reconectar' });
  });

  it('un error de Google al volver se distingue: «hay que preguntar» frente a otros', async () => {
    await expect(D.completarOAuth({ valido: true, error: 'interaction_required' })).rejects.toMatchObject({ code: 'gdrive-interaccion' });
    await expect(D.completarOAuth({ valido: true, error: 'access_denied' })).rejects.toThrow(/cancelado/);
  });

  it('olvidar borra la cuenta y el permiso', async () => {
    await conectar();
    D.forget();
    expect(D.hasSavedSession()).toBe(false);
    expect(D.isConnected()).toBe(false);
  });
});
