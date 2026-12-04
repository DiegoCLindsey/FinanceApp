// ── ui/tema ───────────────────────────────────────────────────────────────────
// Estilo de la aplicación: modo noche (el de siempre) o día, y el tono del
// acento, que se elige girando el círculo cromático.
//
// Todo el color de la interfaz sale de variables CSS (common/variables.css).
// Aplicar un estilo es reescribir esas variables en <html>; no hay una hoja de
// estilos por tema. Lo que pinta un <canvas> (Chart.js) no entiende var(), así
// que lee el valor ya resuelto con `colorTema()` al pintar.
//
// Coherencia del acento: el tono elegido mueve a la vez el acento, su pareja
// (el segundo color de los degradados, siempre 28° más allá, como menta→cian
// en el original), los fondos tenues, los bordes y el brillo. Saturación y
// luminosidad no se tocan, salvo para el modo día, que necesita un acento más
// oscuro para leerse sobre blanco. El texto encima del acento (botones) se
// elige negro o blanco según el contraste. Los colores con significado (rojo
// de los avisos, ámbar de las alertas) no giran: si giraran, dejarían de
// significar lo mismo.
//
// El estilo se guarda en la configuración (`config.estilo`) y, además, en una
// clave suelta de localStorage: la configuración puede ir cifrada y no está
// hasta después del inicio de sesión, y el estilo hace falta antes del primer
// pintado (ver el script del <head> de index.html).
//
// Modo automático: día entre la salida y la puesta del sol del lugar donde
// está el dispositivo, noche el resto (core/sol). Sin pedir permisos, el lugar
// se estima por la zona horaria; la ubicación exacta solo si se pide a mano.

import { faseSol, limitesFases, progresoFase, proximoCambio, ubicacionPorZona, zonaDelDispositivo, type Coordenadas } from '@/core/sol';

/** Los modos que se eligen a mano. */
export type ModoEstilo = 'noche' | 'dia';
/**
 * Los que se pintan: además, el amanecer y el atardecer, que solo pone el modo
 * automático (core/sol, faseSol). El amanecer es un modo claro y cálido; el
 * atardecer, uno oscuro y cálido.
 */
export type ModoVisual = ModoEstilo | 'amanecer' | 'atardecer';
/** Los modos claros (fondo claro, texto oscuro). */
export const esClaro = (m: ModoVisual) => m === 'dia' || m === 'amanecer';
/** Los colores de un modo concreto: lo que reciben variablesDe, acentoDe y el favicon. */
export interface EstiloVisual {
  modo: ModoVisual;
  tono: number;
  /** Saturación del acento, en % del normal (100 = como siempre). */
  saturacion?: number;
  /** Brillo del acento: puntos de luminosidad sobre el normal (0 = como siempre). */
  brillo?: number;
}
export interface Estilo {
  /** Modo elegido a mano. Con `automatico`, lo decide el sol y este no se usa. */
  modo: ModoEstilo;
  /** Tono del acento, en grados (0-359) del círculo cromático. */
  tono: number;
  /** Saturación del acento, en % del normal (40–130; 100 = como siempre). */
  saturacion?: number;
  /** Brillo del acento, en puntos de luminosidad (−15…+15; 0 = como siempre). */
  brillo?: number;
  /** Noche, amanecer, día y atardecer según el sol. */
  automatico?: boolean;
  /** Sin el velo de color de la estación (por defecto, con él). */
  sinEstacion?: boolean;
  /**
   * Ubicación exacta, si se pidió (redondeada a 0,1°, unos 10 km: para la hora
   * del sol sobra y no guarda dónde vive nadie). Sin ella, por la zona horaria.
   */
  ubicacion?: Coordenadas;
}

/** El de siempre: noche y menta. Con él se pintan exactamente los colores originales. */
export const ESTILO_DEFECTO: Estilo = { modo: 'noche', tono: 160 };
export const CLAVE_ESPEJO = 'financeapp-estilo';

/** Separación entre el acento y su pareja en los degradados. */
const PAREJA = 28;

export const PALETAS: { nombre: string; tono: number }[] = [
  { nombre: 'Menta', tono: 160 },
  { nombre: 'Esmeralda', tono: 135 },
  { nombre: 'Lima', tono: 95 },
  { nombre: 'Turquesa', tono: 182 },
  { nombre: 'Azul', tono: 208 },
  { nombre: 'Índigo', tono: 232 },
  { nombre: 'Violeta', tono: 262 },
  { nombre: 'Orquídea', tono: 288 },
  { nombre: 'Rosa', tono: 318 },
  { nombre: 'Naranja', tono: 24 },
];

// Lo que cambia entre modos, aparte del acento. Noche son los valores de
// common/variables.css tal cual.
const BASE: Record<ModoVisual, Record<string, string>> = {
  noche: {
    '--ink-900': '#070b12',
    '--ink-850': '#0b111c',
    '--ink-800': '#111a28',
    '--ink-700': '#182436',
    '--contrast-rgb': '255, 255, 255',
    '--surface': 'rgba(255, 255, 255, 0.045)',
    '--surface-strong': 'rgba(255, 255, 255, 0.075)',
    '--hairline': 'rgba(255, 255, 255, 0.1)',
    '--hairline-soft': 'rgba(255, 255, 255, 0.06)',
    '--chrome': 'rgba(11, 17, 28, 0.94)',
    '--text': '#eef3fb',
    '--text2': '#a9b6cc',
    '--text3': '#6b7b96',
    '--red': '#ff6b6b',
    '--red-dim': 'rgba(255, 107, 107, 0.13)',
    '--yellow': '#ffb020',
    '--yellow-dim': 'rgba(255, 176, 32, 0.13)',
    '--blue': '#13c4e0',
    '--blue-dim': 'rgba(19, 196, 224, 0.13)',
    '--violet': '#a78bfa',
    '--violet-dim': 'rgba(167, 139, 250, 0.13)',
    '--shadow': '0 22px 60px -24px rgba(0, 0, 0, 0.85)',
    '--aurora-opacidad': '0.28',
  },
  dia: {
    '--ink-900': '#f3f6fa',
    '--ink-850': '#e9eef4',
    '--ink-800': '#ffffff',
    '--ink-700': '#dde5ee',
    '--contrast-rgb': '14, 32, 48',
    '--surface': 'rgba(255, 255, 255, 0.72)',
    '--surface-strong': 'rgba(14, 32, 48, 0.06)',
    '--hairline': 'rgba(14, 32, 48, 0.14)',
    '--hairline-soft': 'rgba(14, 32, 48, 0.09)',
    '--chrome': 'rgba(255, 255, 255, 0.94)',
    '--text': '#0e1b24',
    '--text2': '#3f5566',
    '--text3': '#667a8a',
    '--red': '#d23f36',
    '--red-dim': 'rgba(210, 63, 54, 0.11)',
    '--yellow': '#a86a00',
    '--yellow-dim': 'rgba(168, 106, 0, 0.12)',
    '--blue': '#0b86a6',
    '--blue-dim': 'rgba(11, 134, 166, 0.11)',
    '--violet': '#6d4fd1',
    '--violet-dim': 'rgba(109, 79, 209, 0.11)',
    '--shadow': '0 18px 44px -24px rgba(14, 32, 48, 0.35)',
    '--aurora-opacidad': '0.16',
  },
  // Amanecer: claro y cálido, la luz dorada de primera hora.
  amanecer: {
    '--ink-900': '#fbf2ea',
    '--ink-850': '#f5e7dc',
    '--ink-800': '#fffaf5',
    '--ink-700': '#eedbcc',
    '--contrast-rgb': '70, 38, 24',
    '--surface': 'rgba(255, 250, 245, 0.72)',
    '--surface-strong': 'rgba(70, 38, 24, 0.06)',
    '--hairline': 'rgba(70, 38, 24, 0.14)',
    '--hairline-soft': 'rgba(70, 38, 24, 0.09)',
    '--chrome': 'rgba(255, 247, 240, 0.94)',
    '--text': '#26170f',
    '--text2': '#5e4536',
    '--text3': '#8c6f5f',
    '--red': '#c63f2e',
    '--red-dim': 'rgba(198, 63, 46, 0.11)',
    '--yellow': '#9b6100',
    '--yellow-dim': 'rgba(155, 97, 0, 0.12)',
    '--blue': '#0b7d99',
    '--blue-dim': 'rgba(11, 125, 153, 0.11)',
    '--violet': '#7246c6',
    '--violet-dim': 'rgba(114, 70, 198, 0.11)',
    '--shadow': '0 18px 44px -24px rgba(70, 38, 24, 0.35)',
    '--aurora-opacidad': '0.22',
  },
  // Atardecer: oscuro y cálido, el violeta y el rosa de después de la puesta.
  atardecer: {
    '--ink-900': '#170e1d',
    '--ink-850': '#1e1326',
    '--ink-800': '#28192f',
    '--ink-700': '#36233f',
    '--contrast-rgb': '255, 234, 222',
    '--surface': 'rgba(255, 234, 222, 0.05)',
    '--surface-strong': 'rgba(255, 234, 222, 0.08)',
    '--hairline': 'rgba(255, 234, 222, 0.12)',
    '--hairline-soft': 'rgba(255, 234, 222, 0.07)',
    '--chrome': 'rgba(30, 19, 38, 0.94)',
    '--text': '#fbeee5',
    '--text2': '#d7bab0',
    '--text3': '#a4858b',
    '--red': '#ff7b6b',
    '--red-dim': 'rgba(255, 123, 107, 0.14)',
    '--yellow': '#ffb84d',
    '--yellow-dim': 'rgba(255, 184, 77, 0.14)',
    '--blue': '#5cc7de',
    '--blue-dim': 'rgba(92, 199, 222, 0.14)',
    '--violet': '#c6a4ff',
    '--violet-dim': 'rgba(198, 164, 255, 0.14)',
    '--shadow': '0 22px 60px -24px rgba(0, 0, 0, 0.85)',
    '--aurora-opacidad': '0.34',
  },
};

// ── Color ──────────────────────────────────────────────────────────────────

type RGB = [number, number, number];

function hslARgb(h: number, s: number, l: number): RGB {
  const tono = ((h % 360) + 360) % 360;
  const sat = s / 100;
  const luz = l / 100;
  const k = (n: number) => (n + tono / 30) % 12;
  const a = sat * Math.min(luz, 1 - luz);
  const f = (n: number) => luz - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

const hex = ([r, g, b]: RGB) => `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;

/** Luminancia relativa (WCAG). */
function luminancia([r, g, b]: RGB): number {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contraste(a: RGB, b: RGB): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export function normalizarEstilo(e: Partial<Estilo> | null | undefined): Estilo {
  const modo: ModoEstilo = e?.modo === 'dia' ? 'dia' : 'noche';
  const t = Number(e?.tono);
  const tono = Number.isFinite(t) ? ((Math.round(t) % 360) + 360) % 360 : ESTILO_DEFECTO.tono;
  const out: Estilo = { modo, tono };
  const sat = Number(e?.saturacion);
  if (Number.isFinite(sat) && Math.round(sat) !== 100) out.saturacion = Math.max(40, Math.min(130, Math.round(sat)));
  const bri = Number(e?.brillo);
  if (Number.isFinite(bri) && Math.round(bri) !== 0) out.brillo = Math.max(-15, Math.min(15, Math.round(bri)));
  if (e?.automatico) out.automatico = true;
  if (e?.sinEstacion) out.sinEstacion = true;
  const u = e?.ubicacion;
  if (u && Number.isFinite(u.lat) && Number.isFinite(u.lon) && Math.abs(u.lat) <= 90 && Math.abs(u.lon) <= 180) {
    out.ubicacion = { lat: redondearCoord(u.lat), lon: redondearCoord(u.lon) };
  }
  return out;
}

const redondearCoord = (v: number) => Math.round(v * 10) / 10;

// ── Modo automático (sol) ──────────────────────────────────────────────────

/** El lugar con el que se calcula el sol: el guardado, o el de la zona horaria. */
export function lugarDe(estilo: Estilo): Coordenadas & { exacta: boolean; zona?: string } {
  if (estilo.ubicacion) return { ...estilo.ubicacion, exacta: true };
  const { zona, desfaseMin } = zonaDelDispositivo();
  const aprox = ubicacionPorZona(zona, desfaseMin);
  return { lat: aprox.lat, lon: aprox.lon, exacta: false, zona };
}

/** El modo que toca ahora: el elegido, o la fase del sol si es automático. */
export function modoEfectivo(estilo: Estilo, ahora: Date = new Date()): ModoVisual {
  const e = normalizarEstilo(estilo);
  if (!e.automatico) return e.modo;
  return faseSol(ahora, lugarDe(e));
}

/** Los colores tal cual se pintan ahora (con el modo que toca). */
export const estiloEfectivo = (estilo: Estilo, ahora: Date = new Date()): EstiloVisual => {
  const e = normalizarEstilo(estilo);
  return { modo: modoEfectivo(e, ahora), tono: e.tono, saturacion: e.saturacion, brillo: e.brillo };
};

/** Validar un EstiloVisual (conserva amanecer y atardecer, que normalizarEstilo no admite). */
function normalizarVisual(v: EstiloVisual): Required<Omit<EstiloVisual, 'saturacion' | 'brillo'>> & EstiloVisual {
  const base = normalizarEstilo({ modo: 'noche', tono: v.tono, saturacion: v.saturacion, brillo: v.brillo });
  const modo: ModoVisual = (['noche', 'dia', 'amanecer', 'atardecer'] as const).includes(v.modo as never) ? v.modo : 'noche';
  return { ...base, modo };
}

export const NOMBRE_MODO: Record<ModoVisual, string> = { noche: 'noche', dia: 'día', amanecer: 'amanecer', atardecer: 'atardecer' };

const horaCorta = (d: Date) => d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

/** «Ahora: atardecer · anochece a las 18:31», para el editor. */
export function resumenSol(estilo: Estilo, ahora: Date = new Date()): string {
  const lugar = lugarDe(estilo);
  const fase = faseSol(ahora, lugar);
  const siguiente = proximoCambio(ahora, lugar);
  const que: Record<typeof fase, string> = {
    noche: 'empieza a amanecer',
    amanecer: 'es pleno día',
    dia: 'empieza a atardecer',
    atardecer: 'anochece',
  };
  const cuando = siguiente
    ? `${que[fase]} a las ${horaCorta(siguiente)}`
    : fase === 'dia'
      ? 'sol de medianoche: no se pone en días'
      : 'noche polar: no sale en días';
  const l = limitesFases(ahora, lugar);
  const tramos = l
    ? ` (hoy: amanecer ${horaCorta(l.alba)}–${horaCorta(l.diaDesde)}, atardecer ${horaCorta(l.diaHasta)}–${horaCorta(l.ocaso)})`
    : '';
  return `Ahora: ${NOMBRE_MODO[fase]} · ${cuando}${tramos}`;
}

/** De dónde sale el lugar, en palabras. */
export function origenLugar(estilo: Estilo): string {
  const lugar = lugarDe(estilo);
  if (lugar.exacta) return 'Según tu ubicación.';
  return lugar.zona
    ? `Ubicación aproximada por tu zona horaria (${lugar.zona.replace(/_/g, ' ')}).`
    : 'Ubicación aproximada por la hora de tu dispositivo.';
}

/**
 * Cambia el modo cuando sale o se pone el sol. Programa un aviso para el
 * próximo cambio y, por si el dispositivo se durmió (los temporizadores no
 * corren con la pantalla apagada), vuelve a mirar al volver a la app y cada
 * 10 minutos. `aplicar` debe ser barato si nada cambió.
 */
export function vigilarSol(
  aplicar: () => void,
  obtener: () => Estilo | null | undefined,
  win: Window = window,
): { detener: () => void; reprogramar: () => void } {
  let temporizador: number | null = null;
  const programar = () => {
    if (temporizador) win.clearTimeout(temporizador);
    temporizador = null;
    const e = obtener();
    if (!e?.automatico) return;
    const siguiente = proximoCambio(new Date(), lugarDe(normalizarEstilo(e)));
    // setTimeout no admite más de ~24,8 días; de todos modos se revisa cada 10 min.
    const espera = siguiente ? Math.min(siguiente.getTime() - Date.now() + 1000, 2 ** 31 - 1) : 3_600_000;
    temporizador = win.setTimeout(
      () => {
        aplicar();
        programar();
      },
      Math.max(1000, espera),
    );
  };
  const revisar = () => {
    aplicar();
    programar();
  };
  const alVolver = () => {
    if (win.document.visibilityState === 'visible') revisar();
  };
  win.document.addEventListener('visibilitychange', alVolver);
  const intervalo = win.setInterval(revisar, 600_000);
  programar();
  return {
    // Al cambiar el estilo (activar el automático, otra ubicación…).
    reprogramar: programar,
    detener: () => {
      if (temporizador) win.clearTimeout(temporizador);
      win.clearInterval(intervalo);
      win.document.removeEventListener('visibilitychange', alVolver);
    },
  };
}

/** Minutos desde medianoche (hora local), para el script del <head>. */
const minutosDelDia = (d: Date) => d.getHours() * 60 + d.getMinutes();

/** Los colores del acento para un tono y un modo. */
export function acentoDe(visual: EstiloVisual): { acento: string; pareja: string; texto: string; rgb: RGB } {
  const { modo, tono } = visual;
  const claro = esClaro(modo);
  // Saturación (en % del normal) y brillo (puntos de luminosidad de partida).
  const fs = (visual.saturacion ?? 100) / 100;
  const db = visual.brillo ?? 0;
  const sat = (s: number) => Math.max(8, Math.min(100, s * fs));
  // El estilo de siempre, al píxel: redondear el HSL movería el último dígito.
  if (modo === 'noche' && tono === ESTILO_DEFECTO.tono && fs === 1 && db === 0) {
    return { acento: '#2ee6a8', pareja: '#13c4e0', texto: '#04241c', rgb: [46, 230, 168] };
  }
  // Noche: los valores HSL exactos de menta (#2ee6a8) y cian (#13c4e0).
  // Día: el mismo tono, más oscuro, para que se lea sobre fondo claro.
  // El texto de los botones: de noche, el mismo tono muy oscuro (como el
  // original); de día, blanco. Los tonos no son igual de luminosos a la misma
  // luminosidad HSL (un violeta es mucho más oscuro que una lima), así que el
  // acento se aclara (noche) u oscurece (día) lo justo para que ese texto se
  // lea con un contraste de al menos 4,5:1. El tono no se toca.
  const oscuro = hslARgb(tono + 5, 80, 8);
  const blanco: RGB = [255, 255, 255];
  const sobre = claro ? blanco : oscuro;
  // El brillo mueve el punto de partida; el contraste del texto de los
  // botones manda siempre (el bucle de abajo lo corrige si hace falta).
  let luz = (claro ? 32 : 54) + db;
  let rgb = hslARgb(tono, sat(claro ? 78 : 79), luz);
  while (contraste(rgb, sobre) < 4.5 && luz > 14 && luz < 80) {
    luz += claro ? -1 : 1;
    rgb = hslARgb(tono, sat(claro ? 78 : 79), luz);
  }
  // La pareja acompaña: misma distancia de luminosidad que en el original.
  let luzPareja = luz + (claro ? 4 : -6);
  let pareja = hslARgb(tono + PAREJA, sat(claro ? 82 : 84), luzPareja);
  // En los modos claros el texto blanco cae encima de la pareja (ver
  // `degradado`): también ella tiene que dejarlo leer.
  while (claro && contraste(pareja, sobre) < 4.5 && luzPareja > 14) {
    luzPareja -= 1;
    pareja = hslARgb(tono + PAREJA, sat(82), luzPareja);
  }
  return { acento: hex(rgb), pareja: hex(pareja), texto: hex(sobre), rgb };
}

/**
 * El degradado de botones, logo e interruptores. De noche va del acento a su
 * pareja, como siempre. De día se invierte: la pareja es la parte más
 * luminosa, y así queda donde empieza el texto («+ Nuevo…», la «F»).
 */
export function degradado(modo: ModoVisual, acento: string, pareja: string): string {
  return esClaro(modo) ? `linear-gradient(105deg, ${pareja}, ${acento})` : `linear-gradient(105deg, ${acento}, ${pareja})`;
}

/** Todas las variables CSS de un estilo. */
export function variablesDe(estilo: EstiloVisual): Record<string, string> {
  const e = normalizarVisual(estilo);
  const { acento, pareja, texto, rgb } = acentoDe(e);
  const [r, g, b] = rgb;
  const base = BASE[e.modo];
  return {
    ...base,
    // Los alias de common/variables.css. Hay que darlos ya resueltos: una
    // variable que apunta a otra se resuelve en :root y se hereda con el valor
    // de allí, así que la vista previa (que redefine las de base en un <div>)
    // los vería con el estilo de la página y no con el que se está probando.
    '--bg': base['--ink-900'],
    '--bg2': base['--surface'],
    '--bg3': base['--surface-strong'],
    '--border': base['--hairline-soft'],
    '--border2': base['--hairline'],
    '--gradient-accent': degradado(e.modo, acento, pareja),
    '--accent': acento,
    '--accent2': pareja,
    '--accent-rgb': `${r}, ${g}, ${b}`,
    '--accent-dim': `rgba(${r}, ${g}, ${b}, 0.13)`,
    '--accent-line': `rgba(${r}, ${g}, ${b}, 0.32)`,
    '--on-accent': texto,
    '--glow-accent': `0 0 0 1px rgba(${r}, ${g}, ${b}, 0.25), 0 18px 45px -18px rgba(${r}, ${g}, ${b}, 0.55)`,
  };
}

/**
 * Un tono que se confunde con un color que ya significa algo: el rojo de lo
 * negativo o el ámbar de las alertas. Se avisa, no se impide.
 */
export function avisoDeTono(tono: number): string | null {
  const t = ((tono % 360) + 360) % 360;
  if (t >= 340 || t <= 12) return 'Este tono se parece al rojo que marca saldos negativos y errores: puede confundirse.';
  if (t >= 30 && t <= 50) return 'Este tono se parece al ámbar de las alertas: puede confundirse.';
  return null;
}

// ── Favicon ────────────────────────────────────────────────────────────────

/**
 * El favicon: la «F» del logo sobre el degradado del acento, como la marca del
 * menú. La F va dibujada con rectángulos y no con texto: un favicon no carga
 * fuentes, y con la del sistema cada navegador la pintaría distinta.
 */
/**
 * La F del logo con los colores del estilo. `aSangre`: cuadrado sin esquinas
 * redondeadas, para el icono de la pantalla de inicio de iOS (que ya las
 * redondea él).
 */
export function faviconSvg(estilo: EstiloVisual, aSangre = false): string {
  const e = normalizarVisual(estilo);
  const { acento, pareja, texto } = acentoDe(e);
  // Mismo sentido que el degradado de la interfaz (en los modos claros, invertido).
  const [desde, hasta] = esClaro(e.modo) ? [pareja, acento] : [acento, pareja];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<defs><linearGradient id="g" x1="0" y1="0.4" x2="1" y2="0.6">` +
    `<stop offset="0" stop-color="${desde}"/><stop offset="1" stop-color="${hasta}"/></linearGradient></defs>` +
    `<rect width="32" height="32"${aSangre ? '' : ' rx="10"'} fill="url(#g)"/>` +
    `<g fill="${texto}"><rect x="10" y="7.5" width="4.4" height="17" rx="1.2"/>` +
    `<rect x="10" y="7.5" width="12.5" height="4.2" rx="1.2"/>` +
    `<rect x="10" y="14.3" width="10" height="3.9" rx="1.2"/></g></svg>`
  );
}

export const faviconDataUrl = (estilo: EstiloVisual, aSangre = false) =>
  `data:image/svg+xml,${encodeURIComponent(faviconSvg(estilo, aSangre))}`;

/**
 * El icono de «Añadir a pantalla de inicio» de iOS con los colores del estilo.
 * iOS no acepta SVG ahí: se dibuja en un canvas y se pone como PNG. Lo lee al
 * añadirla, así que basta con tenerlo al día. (El de Android sale del
 * manifiesto, que es fijo: la F por defecto.)
 */
let iconoTactilPara = '';
function actualizarIconoTactil(doc: Document, e: EstiloVisual): void {
  const link = doc.querySelector('link[rel="apple-touch-icon"]');
  const win = doc.defaultView as (Window & typeof globalThis) | null;
  const url = faviconDataUrl(e, true);
  if (!link || !win || url === iconoTactilPara) return;
  iconoTactilPara = url;
  const lado = 180;
  const canvas = doc.createElement('canvas');
  canvas.width = canvas.height = lado;
  const ctx = canvas.getContext?.('2d');
  if (!ctx) return;
  const img = new win.Image();
  img.onload = () => {
    if (iconoTactilPara !== url) return; // ya hay otro estilo
    ctx.drawImage(img, 0, 0, lado, lado);
    try {
      link.setAttribute('href', canvas.toDataURL('image/png'));
    } catch {
      /* sin canvas útil: se queda el PNG por defecto */
    }
  };
  img.src = url;
}

// ── Aplicar ────────────────────────────────────────────────────────────────

// ── Recorrido por las fases ──────────────────────────────────────────────────
// Un cambio de modo no salta de golpe: recorre las fases de en medio, cada
// una con su fundido.
//  · A mano: de día a noche pasando por el atardecer; de noche a día, por el
//    amanecer.
//  · Automático: cada cambio de fase es un paso; si se han saltado varias (al
//    volver a la app horas después), las recorre en orden de reloj.
//
// Cada paso va con View Transitions: el navegador hace una foto de antes y
// otra de después y las funde en la GPU. Interpolar las variables de color en
// cada fotograma obligaba a repintar toda la página 60 veces por segundo, y en
// móviles se notaba. Sin View Transitions (navegadores antiguos) o con
// «reducir movimiento», el cambio es directo.
//
// Amanecer y atardecer llevan además un cielo: un degradado desde una esquina
// (.cielo-fase, ui.css) que en el automático gana terreno según avanza la
// fase, del 35 % al 75 %.

export const DURACION_FASE_MS = 1100;
/** Respiro entre un paso y el siguiente, para que la fase de en medio se vea. */
const PAUSA_ENTRE_FASES_MS = 150;
const ORDEN_FASES: ModoVisual[] = ['noche', 'amanecer', 'dia', 'atardecer'];

/** Las fases por las que pasa un cambio, incluidas la de salida y la de llegada. */
export function caminoFases(de: ModoVisual, a: ModoVisual, automatico: boolean): ModoVisual[] {
  if (de === a) return [de];
  if (automatico) {
    const camino: ModoVisual[] = [de];
    let i = ORDEN_FASES.indexOf(de);
    while (camino[camino.length - 1] !== a) {
      i = (i + 1) % ORDEN_FASES.length;
      camino.push(ORDEN_FASES[i]);
    }
    return camino;
  }
  const medio: ModoVisual | null = esClaro(de) && !esClaro(a) ? 'atardecer' : !esClaro(de) && esClaro(a) ? 'amanecer' : null;
  return medio && medio !== de && medio !== a ? [de, medio, a] : [de, a];
}

/** Cuánto cubre el cielo de amanecer o atardecer (en %): 35 al empezar la fase, 75 al acabar. */
export const cubreCielo = (progreso: number) => Math.round((35 + 40 * Math.min(1, Math.max(0, progreso))) * 10) / 10;

/** El progreso de la fase en curso del automático (0 a 1); a mano, la mitad. */
export function progresoDelCielo(estilo: Estilo, fase: ModoVisual, ahora: Date = new Date()): number {
  const e = normalizarEstilo(estilo);
  if (!e.automatico || modoEfectivo(e, ahora) !== fase) return 0.5;
  return progresoFase(ahora, lugarDe(e), fase);
}

function ponerCielo(doc: Document, progreso: number): void {
  doc.querySelector<HTMLElement>('.cielo-fase')?.style.setProperty('--cubre', `${cubreCielo(progreso)}%`);
}

/** Para el temporizador de main: que el cielo siga creciendo con la hora. */
export function refrescarCielo(estilo: Estilo, doc: Document = document, ahora: Date = new Date()): void {
  if (recorrido) return;
  const fase = doc.documentElement.dataset.tema as ModoVisual | undefined;
  if (fase === 'amanecer' || fase === 'atardecer') ponerCielo(doc, progresoDelCielo(estilo, fase, ahora));
}

type DocConVT = Document & {
  startViewTransition?: (actualizar: () => void) => { finished: Promise<unknown> };
};

interface Recorrido {
  pasos: ModoVisual[];
  /** Índice de la fase que se ve (o que se está pintando). */
  i: number;
  cancelado: boolean;
  /** Cómo pintar una fase: se actualiza si llega otro estilo con el mismo destino. */
  pintar: (fase: ModoVisual) => void;
}
let recorrido: Recorrido | null = null;
let finTransicion = 0;

/** Lo que falta para acabar el recorrido en curso: quien repinte lienzos (gráficas) espera. */
export const msHastaFinDeTransicion = () => Math.max(0, finTransicion - Date.now());

const puedeAnimar = (doc: Document) => {
  const win = doc.defaultView;
  return !!win && !!(doc as DocConVT).startViewTransition && !win.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
};

function recorrer(doc: Document, pasos: ModoVisual[], pintar: (fase: ModoVisual) => void): void {
  const raiz = doc.documentElement;
  const d = doc as DocConVT;
  const win = doc.defaultView!;
  const r: Recorrido = { pasos, i: 0, cancelado: false, pintar };
  recorrido = r;
  raiz.classList.add('tema-vt');
  finTransicion = Date.now() + (pasos.length - 1) * (DURACION_FASE_MS + PAUSA_ENTRE_FASES_MS) + 100;
  const terminar = () => {
    if (recorrido !== r) return;
    recorrido = null;
    // Sin tema-en-transicion, la F de neón se enciende (con su parpadeo) si se ha llegado a una fase oscura.
    raiz.classList.remove('tema-vt', 'tema-en-transicion');
  };
  const siguiente = () => {
    if (r.cancelado) return;
    if (r.i >= pasos.length - 1) return terminar();
    r.i++;
    const fase = pasos[r.i];
    const pintarPaso = () => {
      // Dentro de la actualización: la foto de «antes» guarda la F de neón y la
      // de «después» ya no; vuelve al final del recorrido.
      raiz.classList.add('tema-en-transicion');
      r.pintar(fase);
    };
    let fin: Promise<unknown>;
    try {
      fin = d.startViewTransition!(pintarPaso).finished;
    } catch {
      pintarPaso();
      fin = Promise.resolve();
    }
    const seguir = () => (r.i < pasos.length - 1 ? win.setTimeout(siguiente, PAUSA_ENTRE_FASES_MS) : siguiente());
    fin.then(seguir, seguir);
  };
  siguiente();
}

export function aplicarEstilo(estilo: Estilo, doc: Document = document, opciones: { transicion?: boolean } = {}): void {
  const guardado = normalizarEstilo(estilo);
  const e = estiloEfectivo(guardado);
  const vars = variablesDe(e);
  const raiz = doc.documentElement;
  const esquema = esClaro(e.modo) ? 'light' : 'dark';
  const pintarFase = (fase: ModoVisual) => {
    const v = fase === e.modo ? vars : variablesDe({ ...e, modo: fase });
    for (const [k, valor] of Object.entries(v)) raiz.style.setProperty(k, valor);
    raiz.dataset.tema = fase;
    raiz.style.colorScheme = esClaro(fase) ? 'light' : 'dark';
    if (fase === 'amanecer' || fase === 'atardecer') ponerCielo(doc, progresoDelCielo(guardado, fase));
  };
  if (opciones.transicion !== false && recorrido && !recorrido.cancelado && recorrido.pasos[recorrido.pasos.length - 1] === e.modo) {
    // Ya va hacia ahí (p. ej. el editor aplica lo que acaba de guardar): que
    // siga, con los colores de este estilo.
    recorrido.pintar = pintarFase;
  } else {
    // Sin data-tema (primera visita, sin espejo) se ve el de la hoja de
    // estilos, que es el de noche; solo cuenta como «cambio» si lo pide quien llama.
    const desde =
      (recorrido && !recorrido.cancelado ? recorrido.pasos[recorrido.i] : undefined) ??
      ((raiz.dataset.tema ?? (opciones.transicion ? 'noche' : undefined)) as ModoVisual | undefined);
    if (recorrido) recorrido.cancelado = true;
    recorrido = null;
    raiz.classList.remove('tema-vt', 'tema-en-transicion');
    if (!desde || desde === e.modo || opciones.transicion === false || !puedeAnimar(doc)) pintarFase(e.modo);
    else recorrer(doc, caminoFases(desde, e.modo, !!guardado.automatico), pintarFase);
  }
  doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', vars['--ink-900']);
  doc.querySelector('meta[name="color-scheme"]')?.setAttribute('content', esquema);
  const favicon = faviconDataUrl(e);
  doc.querySelector('link[rel="icon"]')?.setAttribute('href', favicon);
  actualizarIconoTactil(doc, e);
  try {
    // El espejo para el primer pintado: las variables ya calculadas, para que
    // el script del <head> no tenga que repetir estas cuentas. Con el
    // automático, también los cuatro juegos y los límites de las fases de hoy
    // (en minutos del día): el script elige uno según la hora.
    let auto: Record<string, unknown> | undefined;
    if (guardado.automatico) {
      const l = limitesFases(new Date(), lugarDe(guardado));
      const juego = (modo: ModoVisual) => {
        const v = { ...e, modo };
        return { vars: variablesDe(v), favicon: faviconDataUrl(v) };
      };
      auto = {
        ...(l
          ? {
              alba: minutosDelDia(l.alba),
              diaDesde: minutosDelDia(l.diaDesde),
              diaHasta: minutosDelDia(l.diaHasta),
              ocaso: minutosDelDia(l.ocaso),
            }
          : { siempre: e.modo }),
        dia: juego('dia'),
        noche: juego('noche'),
        amanecer: juego('amanecer'),
        atardecer: juego('atardecer'),
      };
    }
    doc.defaultView?.localStorage.setItem(CLAVE_ESPEJO, JSON.stringify({ estilo: e, vars, favicon, auto }));
  } catch {
    /* modo privado o almacenamiento lleno: el estilo se aplica igual */
  }
}

/** Valor resuelto de una variable del tema (`colorTema('text3')`), para lo que no entiende var(). */
export function colorTema(nombre: string, doc: Document = document): string {
  return doc.defaultView?.getComputedStyle(doc.documentElement).getPropertyValue(`--${nombre}`).trim() ?? '';
}

/** `rgba()` con una variable `--x-rgb` del tema: `rgbaTema('accent-rgb', 0.2)`. */
export function rgbaTema(nombre: string, alfa: number, doc: Document = document): string {
  return `rgba(${colorTema(nombre, doc)}, ${alfa})`;
}

// ── Editor ─────────────────────────────────────────────────────────────────

export interface DepsEditorEstilo {
  /** El estilo guardado ahora mismo. */
  actual: () => Estilo;
  /** Guarda el estilo en la configuración. */
  guardar: (estilo: Estilo) => void;
  doc?: Document;
}

const estiloVars = (vars: Record<string, string>) =>
  Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';');

/** La vista previa: una pantalla en miniatura pintada con las variables del estilo candidato. */
export function vistaPreviaHtml(estilo: EstiloVisual): string {
  const vars = variablesDe(estilo);
  return `<div class="estilo-preview" data-estilo-preview style="${estiloVars(vars)}">
    <div class="estilo-preview-barra">
      <span class="estilo-preview-logo">F</span><strong>Finance<span style="color:var(--accent)">App</span></strong>
      <span class="estilo-preview-menu"><span class="activo">Dashboard</span><span>Préstamos</span></span>
    </div>
    <div class="estilo-preview-cuerpo">
      <div class="card estilo-preview-card">
        <div class="card-title">Saldo actual</div>
        <div class="estilo-preview-cifra">12.480,00 €</div>
        <svg viewBox="0 0 120 34" class="estilo-preview-linea" aria-hidden="true">
          <path d="M0 26 L20 22 L40 24 L60 14 L80 16 L100 8 L120 6" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
        <div class="flex gap-6 flex-wrap">
          <span class="tag active">alquiler</span>
          <span class="badge" style="background:var(--red-dim);color:var(--red)">−120 €</span>
          <span class="badge" style="background:var(--yellow-dim);color:var(--yellow)">Aviso</span>
        </div>
      </div>
      <div class="flex gap-8 items-center flex-wrap">
        <button type="button" class="btn-primary btn-sm" tabindex="-1">Guardar</button>
        <button type="button" class="btn-secondary btn-sm" tabindex="-1">Cancelar</button>
        <label class="toggle" aria-hidden="true"><input type="checkbox" checked tabindex="-1"/><span class="toggle-slider"></span></label>
      </div>
      <div class="text-sm" style="color:var(--text2)">Texto secundario <span style="color:var(--text3)">· y terciario</span></div>
    </div>
  </div>`;
}

export function instalarEditorEstilo(deps: DepsEditorEstilo): { abrir: () => void; detener: () => void } {
  const doc = deps.doc ?? document;
  const ID_BOTON = 'btn-estilo';

  function abrir(): void {
    const overlay = doc.getElementById('modal-overlay');
    const actual = doc.getElementById('modal-content');
    if (!overlay || !actual) return;
    const content = actual.cloneNode(false) as HTMLElement;
    actual.replaceWith(content);
    doc.getElementById('modal-box')?.classList.remove('modal-box--ancho');

    let borrador = normalizarEstilo(deps.actual());

    /** Mensaje de la ubicación exacta (permiso denegado, sin GPS…), hasta el próximo repintado. */
    let avisoUbicacion = '';

    const pintar = () => {
      const aviso = avisoDeTono(borrador.tono);
      const auto = !!borrador.automatico;
      // Lo que se ve en la vista previa y las muestras: el modo que toca ahora.
      const efectivo = estiloEfectivo(borrador);
      content.innerHTML = `
        <div class="modal-title">Estilo</div>
        <p class="text-sm" style="color:var(--text2);margin:0 0 14px">
          Elige el modo y el color de la aplicación. La vista previa cambia al momento; nada se aplica hasta que guardas.
        </p>
        <div class="form-group">
          <span class="form-label" id="estilo-modo-etq">Modo${auto ? ` · lo decide el sol (ahora: ${NOMBRE_MODO[efectivo.modo]})` : ''}</span>
          <div class="estilo-modos" role="radiogroup" aria-labelledby="estilo-modo-etq">
            ${(['noche', 'dia'] as ModoEstilo[])
              .map(
                (m) => `<button type="button" class="estilo-modo${efectivo.modo === m ? ' activo' : ''}" role="radio"
                  aria-checked="${efectivo.modo === m}" data-estilo-modo="${m}"${auto ? ' disabled aria-disabled="true"' : ''}>
                  <span aria-hidden="true">${m === 'noche' ? '🌙' : '☀️'}</span>${m === 'noche' ? 'Noche' : 'Día'}</button>`,
              )
              .join('')}
          </div>
          <div class="form-row mt-8">
            <label class="form-label" for="estilo-auto">Automático según el sol</label>
            <label class="toggle"><input type="checkbox" id="estilo-auto"${auto ? ' checked' : ''}/><span class="toggle-slider"></span></label>
          </div>
          <div class="estilo-sol text-sm" data-estilo-sol>
            ${
              auto
                ? `<div><strong>${resumenSol(borrador)}</strong></div>
                   <div style="color:var(--text3)">${origenLugar(borrador)}</div>
                   <div class="flex gap-8 mt-4 flex-wrap">
                     ${
                       borrador.ubicacion
                         ? `<button type="button" class="btn-secondary btn-sm" data-estilo-quitar-ubicacion
                              title="Volver a la estimación por la zona horaria y olvidar la ubicación guardada">Olvidar mi ubicación</button>`
                         : `<button type="button" class="btn-secondary btn-sm" data-estilo-ubicacion
                              title="Pide permiso al navegador una vez. Se guarda redondeada a unos 10 km.">📍 Usar mi ubicación exacta</button>`
                     }
                   </div>
                   ${avisoUbicacion ? `<div class="mt-4" style="color:var(--yellow)">${avisoUbicacion}</div>` : ''}`
                : `<span style="color:var(--text3)">Como en los mapas: amanecer, día, atardecer y noche según el sol donde estés. Sin permisos: basta con la zona horaria.</span>`
            }
          </div>
        </div>
        <div class="form-group mt-8">
          <span class="form-label" id="estilo-paleta-etq">Paleta</span>
          <div class="estilo-paletas" role="radiogroup" aria-labelledby="estilo-paleta-etq">
            ${PALETAS.map((p) => {
              const { acento, pareja } = acentoDe({ ...efectivo, tono: p.tono });
              const activa = borrador.tono === p.tono;
              return `<button type="button" class="estilo-paleta${activa ? ' activa' : ''}" role="radio" aria-checked="${activa}"
                data-estilo-tono="${p.tono}" title="${p.nombre}" aria-label="${p.nombre}">
                <span style="background:linear-gradient(105deg,${acento},${pareja})"></span></button>`;
            }).join('')}
          </div>
        </div>
        <div class="form-group mt-8">
          <label class="form-label" for="estilo-tono">Tono a medida · <span data-estilo-grados>${borrador.tono}°</span></label>
          <input type="range" id="estilo-tono" class="estilo-tono" min="0" max="359" step="1" value="${borrador.tono}"
            style="--tono-modo:${esClaro(efectivo.modo) ? '32%' : '54%'}"/>
          <div class="text-sm mt-4" data-estilo-aviso style="color:var(--yellow);min-height:1.2em">${aviso ?? ''}</div>
        </div>
        <div class="grid-2 mt-8" style="gap:12px">
          <div class="form-group">
            <label class="form-label" for="estilo-saturacion">Saturación · <span data-estilo-sat>${borrador.saturacion ?? 100} %</span></label>
            <input type="range" id="estilo-saturacion" class="estilo-rango" min="40" max="130" step="5" value="${borrador.saturacion ?? 100}"
              aria-describedby="estilo-sat-ayuda"/>
            <div class="text-sm" id="estilo-sat-ayuda" style="color:var(--text3)">Menos: tonos apagados, más sobrios. Más: más vivos.</div>
          </div>
          <div class="form-group">
            <label class="form-label" for="estilo-brillo">Brillo · <span data-estilo-bri>${(borrador.brillo ?? 0) > 0 ? '+' : ''}${borrador.brillo ?? 0}</span></label>
            <input type="range" id="estilo-brillo" class="estilo-rango" min="-15" max="15" step="1" value="${borrador.brillo ?? 0}"
              aria-describedby="estilo-bri-ayuda"/>
            <div class="text-sm" id="estilo-bri-ayuda" style="color:var(--text3)">Más claro u oscuro; el texto de los botones siempre se lee.</div>
          </div>
        </div>
        <div class="form-row mt-8">
          <label class="form-label" for="estilo-estacion">Color de la estación</label>
          <label class="toggle"><input type="checkbox" id="estilo-estacion"${borrador.sinEstacion ? '' : ' checked'}/><span class="toggle-slider"></span></label>
        </div>
        <div class="text-sm" style="color:var(--text3)">Un velo muy leve que tiñe la app: azul en invierno, verde en primavera, dorado en verano, ocre en otoño.</div>
        <div class="form-group mt-8">
          <span class="form-label">Vista previa</span>
          <div data-estilo-preview-host>${vistaPreviaHtml(efectivo)}</div>
        </div>
        <div class="flex gap-8 mt-16" style="justify-content:space-between;flex-wrap:wrap">
          <button type="button" class="btn-secondary" data-estilo-restablecer title="Noche y menta, el estilo original">Restablecer</button>
          <div class="flex gap-8">
            <button type="button" class="btn-secondary" data-estilo-cancelar>Cancelar</button>
            <button type="button" class="btn-primary" data-estilo-guardar>Guardar</button>
          </div>
        </div>`;
    };

    /** Solo la vista previa y lo que depende del tono: repintar todo perdería el arrastre del deslizador. */
    const refrescarPreview = () => {
      const host = content.querySelector('[data-estilo-preview-host]');
      if (host) host.innerHTML = vistaPreviaHtml(estiloEfectivo(borrador));
      const grados = content.querySelector('[data-estilo-grados]');
      if (grados) grados.textContent = `${borrador.tono}°`;
      const satEl = content.querySelector('[data-estilo-sat]');
      if (satEl) satEl.textContent = `${borrador.saturacion ?? 100} %`;
      const briEl = content.querySelector('[data-estilo-bri]');
      if (briEl) briEl.textContent = `${(borrador.brillo ?? 0) > 0 ? '+' : ''}${borrador.brillo ?? 0}`;
      // Las muestras de la paleta, con la saturación y el brillo elegidos.
      content.querySelectorAll<HTMLElement>('[data-estilo-tono] span').forEach((sp) => {
        const tono = Number((sp.parentElement as HTMLElement).dataset.estiloTono);
        const { acento, pareja } = acentoDe({ ...estiloEfectivo(borrador), tono });
        sp.style.background = `linear-gradient(105deg,${acento},${pareja})`;
      });
      const aviso = content.querySelector('[data-estilo-aviso]');
      if (aviso) aviso.textContent = avisoDeTono(borrador.tono) ?? '';
      content.querySelectorAll<HTMLElement>('[data-estilo-tono]').forEach((b) => {
        const activa = Number(b.dataset.estiloTono) === borrador.tono;
        b.classList.toggle('activa', activa);
        b.setAttribute('aria-checked', String(activa));
      });
    };

    const cerrar = () => overlay.classList.add('hidden');

    content.addEventListener('click', (ev) => {
      const t = ev.target as HTMLElement;
      const modo = t.closest<HTMLElement>('[data-estilo-modo]');
      const tono = t.closest<HTMLElement>('[data-estilo-tono]');
      if (modo) {
        if (borrador.automatico) return;
        borrador = { ...borrador, modo: modo.dataset.estiloModo as ModoEstilo };
        pintar();
      } else if (t.closest('[data-estilo-ubicacion]')) {
        pedirUbicacion();
      } else if (t.closest('[data-estilo-quitar-ubicacion]')) {
        const { ubicacion: _olvidada, ...resto } = borrador;
        borrador = resto;
        avisoUbicacion = '';
        pintar();
      } else if (tono) {
        borrador = { ...borrador, tono: Number(tono.dataset.estiloTono) };
        const range = content.querySelector<HTMLInputElement>('#estilo-tono');
        if (range) range.value = String(borrador.tono);
        refrescarPreview();
      } else if (t.closest('[data-estilo-restablecer]')) {
        borrador = { ...ESTILO_DEFECTO };
        pintar();
      } else if (t.closest('[data-estilo-cancelar]')) {
        cerrar();
      } else if (t.closest('[data-estilo-guardar]')) {
        const final = normalizarEstilo(borrador);
        deps.guardar(final);
        aplicarEstilo(final, doc, { transicion: true });
        cerrar();
      }
    });
    content.addEventListener('change', (ev) => {
      const t = ev.target as HTMLInputElement;
      if (t.id === 'estilo-estacion') {
        borrador = t.checked ? (({ sinEstacion: _s, ...resto }) => resto)(borrador) : { ...borrador, sinEstacion: true };
        return;
      }
      if (t.id !== 'estilo-auto') return;
      borrador = t.checked ? { ...borrador, automatico: true } : (({ automatico: _a, ...resto }) => resto)(borrador);
      avisoUbicacion = '';
      pintar();
    });

    /** Ubicación exacta: solo al pulsar el botón, nunca sin preguntar. */
    function pedirUbicacion(): void {
      const geo = doc.defaultView?.navigator.geolocation;
      if (!geo) {
        avisoUbicacion = 'Este navegador no da la ubicación: se sigue usando la aproximada.';
        pintar();
        return;
      }
      geo.getCurrentPosition(
        (pos) => {
          borrador = normalizarEstilo({ ...borrador, ubicacion: { lat: pos.coords.latitude, lon: pos.coords.longitude } });
          avisoUbicacion = '';
          pintar();
        },
        () => {
          avisoUbicacion = 'No se ha podido obtener la ubicación (¿permiso denegado?): se sigue usando la aproximada.';
          pintar();
        },
        { enableHighAccuracy: false, timeout: 15_000, maximumAge: 3_600_000 },
      );
    }

    content.addEventListener('input', (ev) => {
      const t = ev.target as HTMLInputElement;
      if (t.id === 'estilo-saturacion') borrador = { ...borrador, saturacion: Number(t.value) };
      else if (t.id === 'estilo-brillo') borrador = { ...borrador, brillo: Number(t.value) };
      else if (t.id === 'estilo-tono') borrador = { ...borrador, tono: Number(t.value) };
      else return;
      refrescarPreview();
    });

    pintar();
    overlay.classList.remove('hidden');
  }

  /** Botón «Estilo» en el pie del menú, justo antes de «Administrar datos». */
  function ponerBoton(): void {
    if (doc.getElementById(ID_BOTON)) return;
    const pie = doc.querySelector('.sidebar-footer');
    if (!pie) return;
    const btn = doc.createElement('button');
    btn.id = ID_BOTON;
    btn.className = 'nav-btn';
    btn.title = 'Modo día o noche y color de la aplicación';
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg><span>Estilo</span>`;
    btn.addEventListener('click', () => {
      doc.getElementById('sidebar')?.classList.remove('open');
      doc.getElementById('sidebar-overlay')?.classList.add('hidden');
      abrir();
    });
    pie.insertBefore(btn, doc.getElementById('btn-data-mgmt'));
  }

  ponerBoton();
  return { abrir, detener: () => doc.getElementById(ID_BOTON)?.remove() };
}
