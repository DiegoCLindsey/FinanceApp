// ── ui/estacion ───────────────────────────────────────────────────────────────
// La píldora de la estación bajo el logo del menú: en qué estación estamos,
// cuánto falta para la siguiente y una barra fina con lo recorrido. Sale de
// la fecha y del hemisferio (el lugar del modo automático o la zona horaria).

import { estacionDe, type Estacion, type InfoEstacion } from '@/core/estaciones';

export const NOMBRE_ESTACION: Record<Estacion, string> = {
  primavera: 'Primavera',
  verano: 'Verano',
  otono: 'Otoño',
  invierno: 'Invierno',
};

const ICONO: Record<Estacion, string> = {
  invierno: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
  primavera:
    '<path d="M12 21v-8"/><path d="M12 13c-4 0-6-3-6-6 3 0 6 2 6 6z"/><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7z"/><path d="M8 21h8"/>',
  verano:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  otono: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
};

const fechaCorta = (d: Date) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');

/** La frase de debajo: «18 días para el invierno», «Mañana empieza el verano»… */
export function frasePara(info: InfoEstacion): string {
  const sig = NOMBRE_ESTACION[info.siguiente].toLowerCase();
  const art = info.siguiente === 'primavera' ? 'la' : 'el';
  if (info.dias <= 0) return `Hoy empieza ${art} ${sig}`;
  if (info.dias === 1) return `Mañana empieza ${art} ${sig}`;
  return `${info.dias} días para ${art} ${sig}`;
}

export function pildoraHtml(info: InfoEstacion): string {
  const pct = Math.round(info.progreso * 100);
  return `<svg class="estacion-icono" viewBox="0 0 24 24" aria-hidden="true">${ICONO[info.estacion]}</svg>
<span class="estacion-textos">
  <span class="estacion-nombre">${NOMBRE_ESTACION[info.estacion]}</span>
  <span class="estacion-falta">${frasePara(info)}</span>
  <span class="estacion-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Estación recorrida"><i style="width:${pct}%"></i></span>
</span>`;
}

/**
 * Pinta (o repinta) la píldora en `#sidebar-estacion`, si existe, y pone la
 * estación en <html data-estacion> para el velo de color (ui.css), salvo con
 * `velo: false`.
 */
export function pintarEstacion(
  lat: number,
  ahora: Date = new Date(),
  doc: Document = document,
  opciones: { velo?: boolean } = {},
): InfoEstacion | null {
  const info = estacionDe(ahora, lat);
  const raiz = doc.documentElement;
  if (opciones.velo === false) delete raiz.dataset.estacion;
  else raiz.dataset.estacion = info.estacion;
  const el = doc.getElementById('sidebar-estacion');
  if (!el) return null;
  const clave = `${info.estacion}:${info.dias}:${Math.round(info.progreso * 100)}`;
  if (el.dataset.clave !== clave) {
    el.dataset.clave = clave;
    el.dataset.estacion = info.estacion;
    el.innerHTML = pildoraHtml(info);
    el.title = `${NOMBRE_ESTACION[info.siguiente]} desde el ${fechaCorta(info.cambio)}`;
  }
  el.hidden = false;
  return info;
}
