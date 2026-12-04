// ── core/sol ──────────────────────────────────────────────────────────────────
// Salida y puesta del sol en un lugar y una fecha, para que el modo
// automático (ui/tema) pase solo por noche, amanecer, día y atardecer, como
// hacen los mapas.
//
// Es la «ecuación del amanecer» de siempre (la aproximación del NOAA): con un
// par de minutos de error, que para decidir el color de la pantalla sobra. Se
// cuenta el sol como salido cuando su borde superior asoma por el horizonte
// (-0,833°, con la refracción), igual que las horas que publican los
// almanaques. Sin dependencias ni red: funciona sin conexión.

export interface Coordenadas {
  /** Latitud en grados, positiva al norte. */
  lat: number;
  /** Longitud en grados, positiva al este. */
  lon: number;
}

export type HorasSol =
  | { tipo: 'normal'; salida: Date; puesta: Date }
  /** Sol de medianoche (todo el día de día) o noche polar (todo de noche). */
  | { tipo: 'siempre'; modo: 'dia' | 'noche' };

const RAD = Math.PI / 180;
const MS_DIA = 86_400_000;
const J1970 = 2440587.5;
const J2000 = 2451545;

const aJuliano = (ms: number) => ms / MS_DIA + J1970;
const deJuliano = (j: number) => new Date((j - J1970) * MS_DIA);

/**
 * Salida y puesta del sol el día civil (local del dispositivo) de `fecha`.
 * `altura` es la del centro del sol que cuenta como salida: −0,833° (el borde
 * asomando, con refracción) por defecto; −6° da el alba y el ocaso civiles.
 */
export function horasSol(fecha: Date, { lat, lon }: Coordenadas, altura = -0.833): HorasSol {
  // Mediodía local de ese día, en días julianos, para no caer en el de al lado.
  const mediodia = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), 12).getTime();
  const n = Math.round(aJuliano(mediodia) - J2000 - 0.0008 + lon / 360);
  const jEstrella = n - lon / 360; // mediodía solar medio
  const m = (357.5291 + 0.98560028 * jEstrella) % 360; // anomalía media
  const c = 1.9148 * Math.sin(m * RAD) + 0.02 * Math.sin(2 * m * RAD) + 0.0003 * Math.sin(3 * m * RAD);
  const lambda = (m + c + 180 + 102.9372) % 360; // longitud eclíptica
  const transito = J2000 + jEstrella + 0.0053 * Math.sin(m * RAD) - 0.0069 * Math.sin(2 * lambda * RAD);
  const senDecl = Math.sin(lambda * RAD) * Math.sin(23.4397 * RAD);
  const cosDecl = Math.cos(Math.asin(senDecl));
  const cosW = (Math.sin(altura * RAD) - Math.sin(lat * RAD) * senDecl) / (Math.cos(lat * RAD) * cosDecl);
  if (cosW > 1) return { tipo: 'siempre', modo: 'noche' };
  if (cosW < -1) return { tipo: 'siempre', modo: 'dia' };
  const w = Math.acos(cosW) / RAD;
  return { tipo: 'normal', salida: deJuliano(transito - w / 360), puesta: deJuliano(transito + w / 360) };
}

/** ¿Es de día en ese momento y lugar? */
export function esDeDia(ahora: Date, lugar: Coordenadas): boolean {
  const h = horasSol(ahora, lugar);
  if (h.tipo === 'siempre') return h.modo === 'dia';
  return ahora >= h.salida && ahora < h.puesta;
}

// ── Las cuatro fases del día ─────────────────────────────────────────────────
// Para el modo automático: noche · amanecer · día · atardecer.
//  · amanecer: del alba civil (el sol a 6° bajo el horizonte: ya clarea)
//    hasta MINUTOS_LUZ_DORADA después de salir el sol;
//  · atardecer: desde MINUTOS_LUZ_DORADA antes de ponerse hasta el ocaso civil.
// Donde no hay alba civil (noches blancas cerca del círculo polar) se toman
// MINUTOS_LUZ_DORADA antes y después de la salida o la puesta.

export type FaseSol = 'noche' | 'amanecer' | 'dia' | 'atardecer';
export const MINUTOS_LUZ_DORADA = 40;

export interface LimitesFases {
  alba: Date;
  diaDesde: Date;
  diaHasta: Date;
  ocaso: Date;
}

/** Los cuatro límites de un día; null si el sol no sale o no se pone ese día. */
export function limitesFases(fecha: Date, lugar: Coordenadas): LimitesFases | null {
  const sol = horasSol(fecha, lugar);
  if (sol.tipo === 'siempre') return null;
  const civil = horasSol(fecha, lugar, -6);
  const min = (d: Date, m: number) => new Date(d.getTime() + m * 60_000);
  const alba = civil.tipo === 'normal' ? civil.salida : min(sol.salida, -MINUTOS_LUZ_DORADA);
  const ocaso = civil.tipo === 'normal' ? civil.puesta : min(sol.puesta, MINUTOS_LUZ_DORADA);
  let diaDesde = min(sol.salida, MINUTOS_LUZ_DORADA);
  let diaHasta = min(sol.puesta, -MINUTOS_LUZ_DORADA);
  // Días muy cortos (invierno al norte): sin hueco para el «día», el centro.
  if (diaDesde > diaHasta) diaDesde = diaHasta = new Date((sol.salida.getTime() + sol.puesta.getTime()) / 2);
  return { alba, diaDesde, diaHasta, ocaso };
}

/** La fase del día en ese momento y lugar. */
export function faseSol(ahora: Date, lugar: Coordenadas): FaseSol {
  const l = limitesFases(ahora, lugar);
  if (!l) return esDeDia(ahora, lugar) ? 'dia' : 'noche';
  if (ahora < l.alba || ahora >= l.ocaso) return 'noche';
  if (ahora < l.diaDesde) return 'amanecer';
  if (ahora < l.diaHasta) return 'dia';
  return 'atardecer';
}

/** Cuánto lleva de su fase el amanecer o el atardecer (0 al empezar, 1 al acabar); 0,5 si no aplica. */
export function progresoFase(ahora: Date, lugar: Coordenadas, fase: FaseSol): number {
  const l = limitesFases(ahora, lugar);
  if (!l || (fase !== 'amanecer' && fase !== 'atardecer')) return 0.5;
  const [desde, hasta] = fase === 'amanecer' ? [l.alba, l.diaDesde] : [l.diaHasta, l.ocaso];
  const total = hasta.getTime() - desde.getTime();
  if (total <= 0) return 0.5;
  return Math.min(1, Math.max(0, (ahora.getTime() - desde.getTime()) / total));
}

/**
 * El próximo momento en que cambia la fase (alba, pleno día, atardecer u
 * ocaso), buscando hasta una semana adelante; `null` si no cambia en ese
 * tiempo (verano o invierno polar), y entonces basta con volver a mirar más
 * tarde.
 */
export function proximoCambio(ahora: Date, lugar: Coordenadas): Date | null {
  for (let d = 0; d < 8; d++) {
    const dia = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + d, 12);
    const l = limitesFases(dia, lugar);
    if (!l) continue;
    for (const t of [l.alba, l.diaDesde, l.diaHasta, l.ocaso]) if (t > ahora) return t;
  }
  return null;
}

/**
 * Coordenadas aproximadas a partir de la zona horaria, para no tener que
 * pedir la ubicación: basta con saber el país para acertar la hora del
 * atardecer con unos minutos de margen. Las zonas que no están en la lista
 * se estiman por su desfase horario (la longitud) y una latitud media.
 */
const ZONAS: Record<string, [number, number]> = {
  'Europe/Madrid': [40.4, -3.7],
  'Atlantic/Canary': [28.1, -15.4],
  'Africa/Ceuta': [35.9, -5.3],
  'Europe/Lisbon': [38.7, -9.1],
  'Atlantic/Madeira': [32.7, -16.9],
  'Atlantic/Azores': [37.7, -25.7],
  'Europe/London': [51.5, -0.1],
  'Europe/Dublin': [53.3, -6.3],
  'Europe/Paris': [48.9, 2.4],
  'Europe/Brussels': [50.8, 4.4],
  'Europe/Amsterdam': [52.4, 4.9],
  'Europe/Berlin': [52.5, 13.4],
  'Europe/Zurich': [47.4, 8.5],
  'Europe/Rome': [41.9, 12.5],
  'Europe/Andorra': [42.5, 1.5],
  'America/Mexico_City': [19.4, -99.1],
  'America/Bogota': [4.7, -74.1],
  'America/Lima': [-12.0, -77.0],
  'America/Caracas': [10.5, -66.9],
  'America/Santiago': [-33.4, -70.7],
  'America/Argentina/Buenos_Aires': [-34.6, -58.4],
  'America/Montevideo': [-34.9, -56.2],
  'America/Asuncion': [-25.3, -57.6],
  'America/La_Paz': [-16.5, -68.1],
  'America/Guayaquil': [-2.2, -79.9],
  'America/Panama': [9.0, -79.5],
  'America/Costa_Rica': [9.9, -84.1],
  'America/Guatemala': [14.6, -90.5],
  'America/Santo_Domingo': [18.5, -69.9],
  'America/Havana': [23.1, -82.4],
  'America/Puerto_Rico': [18.5, -66.1],
  'America/New_York': [40.7, -74.0],
  'America/Chicago': [41.9, -87.6],
  'America/Denver': [39.7, -105.0],
  'America/Los_Angeles': [34.1, -118.2],
};

export function ubicacionPorZona(zona: string | undefined, desfaseMin: number): Coordenadas & { conocida: boolean } {
  const z = zona ? ZONAS[zona] : undefined;
  if (z) return { lat: z[0], lon: z[1], conocida: true };
  // getTimezoneOffset() es positivo al oeste de Greenwich: UTC+1 da -60.
  return { lat: 40, lon: Math.max(-180, Math.min(180, (-desfaseMin / 60) * 15)), conocida: false };
}

/** La zona y el desfase del dispositivo. */
export function zonaDelDispositivo(): { zona: string | undefined; desfaseMin: number } {
  let zona: string | undefined;
  try {
    zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    zona = undefined;
  }
  return { zona, desfaseMin: new Date().getTimezoneOffset() };
}
