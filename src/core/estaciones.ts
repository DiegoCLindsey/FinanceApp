// ── core/estaciones ───────────────────────────────────────────────────────────
// En qué estación estamos y cuánto falta para la siguiente, para el indicador
// del menú (ui/estacion). Las estaciones astronómicas: empiezan en los
// equinoccios y solsticios, cuyo instante sale de las fórmulas de Meeus
// («Astronomical Algorithms», cap. 27): unos minutos de error, de sobra para
// contar días. En el hemisferio sur van al revés.

export type Estacion = 'primavera' | 'verano' | 'otono' | 'invierno';

const MS_DIA = 86_400_000;
const J1970 = 2440587.5;

/** Los cuatro inicios del año (equinoccio de marzo, solsticio de junio, equinoccio de septiembre, solsticio de diciembre). */
export function iniciosDelAno(ano: number): [Date, Date, Date, Date] {
  const y = (ano - 2000) / 1000;
  const pol = (c: number[]) => c.reduce((s, k, i) => s + k * y ** i, 0);
  const jde = [
    pol([2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057]),
    pol([2451716.56767, 365241.62603, 0.00325, 0.00888, -0.0003]),
    pol([2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078]),
    pol([2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032]),
  ];
  return jde.map((j) => new Date((j - J1970) * MS_DIA)) as [Date, Date, Date, Date];
}

const NORTE: Estacion[] = ['primavera', 'verano', 'otono', 'invierno'];
const SUR: Estacion[] = ['otono', 'invierno', 'primavera', 'verano'];

export interface InfoEstacion {
  estacion: Estacion;
  siguiente: Estacion;
  /** Cuándo empieza la siguiente. */
  cambio: Date;
  /** Días que faltan (contando días de calendario). */
  dias: number;
  /** Lo que lleva recorrido, de 0 a 1. */
  progreso: number;
}

const medianoche = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

export function estacionDe(ahora: Date, lat: number): InfoEstacion {
  const nombres = lat < 0 ? SUR : NORTE;
  const a = ahora.getFullYear();
  // Los límites alrededor de hoy: el último de diciembre del año anterior, los
  // del año y el primero del siguiente.
  const limites: { t: Date; i: number }[] = [
    { t: iniciosDelAno(a - 1)[3], i: 3 },
    ...iniciosDelAno(a).map((t, i) => ({ t, i })),
    { t: iniciosDelAno(a + 1)[0], i: 0 },
  ];
  let k = 0;
  while (k < limites.length - 1 && limites[k + 1].t <= ahora) k++;
  const desde = limites[k];
  const hasta = limites[k + 1];
  const total = hasta.t.getTime() - desde.t.getTime();
  return {
    estacion: nombres[desde.i],
    siguiente: nombres[hasta.i],
    cambio: hasta.t,
    dias: Math.round((medianoche(hasta.t) - medianoche(ahora)) / MS_DIA),
    progreso: Math.min(1, Math.max(0, (ahora.getTime() - desde.t.getTime()) / total)),
  };
}
