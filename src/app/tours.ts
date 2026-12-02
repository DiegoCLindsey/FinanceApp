// ── app/tours ─────────────────────────────────────────────────────────────────
// Lo que cuenta el tour guiado («?» junto al título) de cada vista. El motor
// está en ui/tour; aquí solo hay contenido, escrito para quien abre la vista
// por primera vez.
//
// Un paso cuyo elemento no está en pantalla se salta solo, así que se puede
// apuntar a cosas que solo existen a veces (la primera tarjeta de una lista,
// una pestaña con datos, una entrada del menú con su funcionalidad apagada).
// Los pasos `enMenu` señalan dónde vive en el menú algo de OTRA vista.

import type { PasoTour } from '@/ui/tour';

const menu = (ruta: string) => `.nav-btn[data-view="${ruta}"]`;

export const TOURS: Record<string, PasoTour[]> = {
  dashboard: [
    {
      sel: '#view-dashboard .page-title',
      titulo: 'Cuadro de mando',
      texto:
        'El resumen de tu dinero: cuánto tienes, cuánto entra y sale este mes y cómo va a evolucionar tu saldo según lo que tienes previsto.',
    },
    {
      sel: '#period-bar',
      titulo: 'Periodo',
      texto:
        'Qué fechas se miran en todas las pantallas. «Hoy ±12M» va de un año atrás a un año adelante y avanza solo con los días; «Intervalo específico» fija unas fechas concretas.',
    },
    {
      sel: '[data-mes-card]',
      titulo: 'Este mes',
      texto: 'Lo que ya ha entrado y salido este mes, lo que falta por llegar y con cuánto margen acabarás.',
    },
    {
      sel: '[data-dash-tabs]',
      titulo: 'Pestañas',
      texto: 'Resumen es la vista general. Préstamos, Por persona y Análisis por etiquetas desglosan lo mismo desde otros ángulos.',
    },
    {
      sel: '#chart-saldo',
      contenedor: '.card',
      titulo: 'Evolución del saldo',
      texto:
        'La línea es tu saldo previsto día a día. Con «∥ Líneas» o «Apilado» lo ves por cuenta, con «🕯 Velas» ves cómo abre, cierra y oscila cada mes o año, y «㏒ Log» cambia la escala. Los puntos son los saldos reales que has registrado; la línea «Hoy» marca el día de hoy y las 🏁, cuándo termina cada préstamo.',
    },
    {
      sel: '[data-crear-informe]',
      titulo: 'Crear informe',
      texto: 'Un documento del periodo con lo que pasó de verdad y lo que se prevé, para guardar o imprimir.',
    },
    {
      sel: menu('expenses'),
      enMenu: true,
      titulo: 'De dónde salen los números',
      texto:
        'La previsión se calcula con lo que das de alta en «Gastos e Ingresos», «Nóminas» y «Préstamos». Si algo no cuadra, empieza por ahí.',
    },
    {
      sel: menu('accounts'),
      enMenu: true,
      titulo: 'Saldos reales',
      texto:
        'En «Cuentas y contabilidad» registras cuánto tienes de verdad en cada cuenta e importas los movimientos del banco. Eso ancla la previsión a la realidad.',
    },
    {
      sel: '#btn-data-mgmt',
      enMenu: true,
      titulo: 'Guarda tus datos',
      texto: 'Tus datos viven en este navegador. Desde «Administrar datos» puedes exportarlos o guardarlos en la nube.',
    },
  ],

  expenses: [
    {
      sel: '#view-expenses .page-title',
      titulo: 'Gastos e Ingresos',
      texto:
        'Tus gastos e ingresos previstos: el alquiler, las facturas, la compra… Cada uno con su importe y cada cuánto se repite. Con ellos se calcula la previsión.',
    },
    {
      sel: '#view-expenses [data-nuevo]',
      titulo: 'Añadir',
      texto:
        'Crea un gasto, un ingreso o una transferencia entre tus cuentas. Indica cuánto, desde cuándo y cada cuánto se repite (mensual, anual, una sola vez…).',
    },
    {
      sel: '#view-expenses .filter-bar',
      titulo: 'Buscar y filtrar',
      texto: 'Busca por nombre o filtra por tipo, cuenta y fechas.',
    },
    {
      sel: '#view-expenses .tag-filter-bar',
      titulo: 'Etiquetas',
      texto:
        'Toca una etiqueta para ver solo lo que la lleva. Las etiquetas también agrupan los gastos en los gráficos del cuadro de mando.',
    },
    {
      sel: '#view-expenses .exp-table-head',
      contenedor: '.card',
      titulo: 'La lista',
      texto: 'Con el lápiz de cada fila la editas. Tocando las cabeceras ordenas la lista.',
    },
    {
      sel: '#view-expenses [data-expirados]',
      contenedor: 'label',
      titulo: 'Expirados',
      texto: 'Enseña también los que ya terminaron. Por defecto se ocultan para que la lista no crezca sin fin.',
    },
    {
      sel: menu('nominas'),
      enMenu: true,
      titulo: 'Tu sueldo va en Nóminas',
      texto: 'Las nóminas van aparte, porque ahí se calcula el IRPF y el neto que cobras cada mes.',
    },
    {
      sel: menu('loans'),
      enMenu: true,
      titulo: 'Y las cuotas, en Préstamos',
      texto: 'Hipoteca o préstamos: dalos de alta en «Préstamos» y sus cuotas se calculan solas. No hace falta repetirlas aquí.',
    },
  ],

  loans: [
    {
      sel: '#view-loans .page-title',
      titulo: 'Mis préstamos',
      texto: 'Hipotecas y préstamos. Con el capital, el interés y el plazo, la app calcula cada cuota y lo que te queda por pagar.',
    },
    {
      sel: '#view-loans [data-nuevo-loan]',
      titulo: 'Nuevo préstamo',
      texto: 'Da de alta un préstamo. Si es de interés variable o ya has hecho amortizaciones, también se pueden indicar.',
    },
    {
      sel: '#view-loans [data-persona-tab]',
      contenedor: 'div',
      titulo: 'Por persona',
      texto: 'Si compartes préstamos con otras personas, aquí ves solo los de cada una.',
    },
    {
      sel: '#view-loans [data-toggle-loan]',
      titulo: 'Cada préstamo',
      texto:
        'Tócalo para desplegarlo: verás el cuadro de amortización y podrás simular amortizaciones anticipadas para ver cuánto ahorras.',
    },
    {
      sel: '#view-loans [data-toggle-finalizados]',
      titulo: 'Finalizados',
      texto: 'Los préstamos ya pagados se ocultan; con este botón los vuelves a ver.',
    },
    {
      sel: menu('dashboard'),
      enMenu: true,
      titulo: 'El resumen, en el Dashboard',
      texto: 'En el cuadro de mando, la pestaña «Préstamos» resume lo que pagas al mes y cuándo termina cada uno.',
    },
    {
      sel: '#btn-personas',
      enMenu: true,
      titulo: 'Personas',
      texto: 'Para repartir un préstamo entre varias personas, créalas primero aquí.',
    },
  ],

  nominas: [
    {
      sel: '#view-nominas .page-title',
      titulo: 'Rendimientos del trabajo',
      texto:
        'Tus nóminas. A partir del bruto anual y las pagas, la app calcula el IRPF, la Seguridad Social y el neto que cobras cada mes.',
    },
    {
      sel: '#view-nominas [data-nueva-nomina]',
      titulo: 'Nueva nómina',
      texto: 'Añade una nómina: bruto anual, número de pagas, la cuenta donde la cobras y desde cuándo.',
    },
    {
      sel: '#view-nominas [data-tramos]',
      titulo: 'Tramos de IRPF',
      texto: 'Los tramos del impuesto que se aplican. Vienen configurados; solo hace falta tocarlos si cambian.',
    },
    {
      sel: '#view-nominas [data-persona-tab]',
      contenedor: 'div',
      titulo: 'Por persona',
      texto: 'Si hay varias personas, aquí ves las nóminas de cada una.',
    },
    {
      sel: '#view-nominas [data-nueva-pension]',
      titulo: 'Planes de pensiones',
      texto: 'Tus planes de pensiones y lo que aportas. Al rescatarlos tributan como rendimiento del trabajo, y se calcula aquí abajo.',
    },
    {
      sel: menu('expenses'),
      enMenu: true,
      titulo: 'Otros ingresos',
      texto: 'Lo que no sea una nómina (un alquiler que cobras, una ayuda…) se da de alta en «Gastos e Ingresos».',
    },
    {
      sel: menu('accounts'),
      enMenu: true,
      titulo: 'La cuenta donde cobras',
      texto: 'Las cuentas se crean en «Cuentas y contabilidad». La nómina se ingresa en la que elijas.',
    },
  ],

  margenes: [
    {
      sel: '#view-margenes .page-title',
      titulo: 'Márgenes de seguridad',
      texto: 'El saldo mínimo que no quieres bajar en una cuenta. Si la previsión lo cruza, te avisa.',
    },
    {
      sel: '#view-margenes [data-nuevo-margen]',
      titulo: 'Añadir margen',
      texto: 'Elige la cuenta (o varias) y el mínimo: una cantidad fija o unos meses de gastos básicos.',
    },
    {
      sel: '#view-margenes [data-toggle-margen]',
      contenedor: '.card',
      titulo: 'Cada margen',
      texto: 'Puedes activarlo o desactivarlo sin borrarlo, y hacer que el mínimo cambie a partir de una fecha.',
    },
    {
      sel: menu('dashboard'),
      enMenu: true,
      titulo: 'Dónde se ven los avisos',
      texto: 'En el cuadro de mando: los márgenes salen como líneas en la gráfica del saldo y los cruces, como puntos críticos.',
    },
  ],

  accounts: [
    {
      sel: '#view-accounts .page-title',
      titulo: 'Cuentas y contabilidad',
      texto: 'Tus cuentas, fondos y planes, y lo que de verdad ha pasado en ellas: saldos reales y movimientos del banco.',
    },
    {
      sel: '#view-accounts [data-cuentas-tabs]',
      titulo: 'Pestañas',
      texto:
        'Cuentas: tus cuentas y su saldo. Movimientos: lo que entró y salió. Importar CSV: trae el extracto del banco. Cierre y precisión: compara lo previsto con lo real.',
    },
    {
      sel: '#view-accounts [data-nueva-acc]',
      titulo: 'Nueva cuenta',
      texto: 'Una cuenta corriente, de ahorro, un fondo de inversión o un plan de pensiones.',
    },
    {
      sel: '#view-accounts [data-hist-acc]',
      titulo: 'Histórico de saldos',
      texto: 'Apunta aquí el saldo real que te dice el banco en una fecha. Es lo que ancla la previsión: cuanto más reciente, más fiable.',
    },
    {
      sel: '#view-accounts [data-reset-base]',
      titulo: 'Actualizar saldo base',
      texto: 'Toma el saldo de hoy como nuevo punto de partida de todas las cuentas.',
    },
    {
      sel: '#view-accounts [data-cuentas-tab="importar"]',
      titulo: 'Importar del banco',
      texto: 'Descarga el extracto de tu banco en CSV y súbelo aquí: los movimientos entran solos y el histórico se rellena.',
    },
    {
      sel: menu('expenses'),
      enMenu: true,
      titulo: 'Lo previsto, en Gastos e Ingresos',
      texto: 'Aquí está lo que pasó; lo que esperas que pase (gastos fijos, ingresos) se da de alta en «Gastos e Ingresos».',
    },
    {
      sel: menu('margenes'),
      enMenu: true,
      titulo: 'Avísame si baja de…',
      texto: 'Para que te avise si una cuenta va a quedarse por debajo de un mínimo, crea un margen de seguridad.',
    },
  ],
};
