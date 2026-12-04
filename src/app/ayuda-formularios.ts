// ── app/ayuda-formularios ─────────────────────────────────────────────────────
// Lo que explica el «?» de cada ventana de formulario (crear, editar…). Es el
// mismo tour guiado que el de las vistas (ui/tour), pero recorre los campos de
// la ventana abierta.
//
// Cada ayuda se reconoce por un campo que solo tiene su formulario (`si`), no
// por el título: «Editar» es el título de varias ventanas distintas. Los pasos
// de campos que no están a la vista (los que solo salen con otro tipo, o los
// de «Opciones» con el desplegable cerrado) se saltan solos.

import type { AyudaFormulario, PasoTour } from '@/ui/tour';

const FILA = '.form-group, .form-row';

/** Primer paso: el título de la ventana, con para qué sirve. */
const ventana = (titulo: string, texto: string): PasoTour => ({ sel: '.modal-title', titulo, texto });
/** Un campo, iluminado con su etiqueta. */
const campo = (id: string, titulo: string, texto: string): PasoTour => ({ sel: `#${id}`, contenedor: FILA, titulo, texto });
/** Un elemento cualquiera de la ventana. */
const zona = (sel: string, titulo: string, texto: string, contenedor?: string): PasoTour => ({ sel, titulo, texto, contenedor });
/** El desplegable «Opciones» de los formularios. */
const opciones = (texto: string): PasoTour => ({
  sel: '.form-advanced-summary',
  titulo: 'Opciones',
  texto: `${texto} Ábrelo si necesitas alguno; si no, los valores por defecto sirven.`,
});

export const AYUDAS_FORMULARIO: AyudaFormulario[] = [
  {
    si: '#ef-concepto',
    pasos: [
      ventana(
        'Gasto, ingreso o transferencia',
        'Algo que entra o sale de tus cuentas y se repite (o pasa una vez). Con esto se calcula la previsión del saldo.',
      ),
      campo('ef-concepto', 'Concepto', 'Un nombre para reconocerlo: «Alquiler», «Luz», «Gimnasio»…'),
      campo(
        'ef-tipo',
        'Tipo',
        'Gasto si sale dinero, ingreso si entra, y transferencia si lo mueves entre dos cuentas tuyas (por ejemplo, al ahorro).',
      ),
      campo('ef-cuantia', 'Cuantía', 'Cuánto, en euros, cada vez que ocurre. Sin signo: el tipo ya dice si entra o sale.'),
      campo(
        'ef-tipo-frec',
        'Cada cuánto',
        'Junto con «Frecuencia»: 1 y mensual es cada mes, 3 y mensual cada trimestre, 12 y mensual una vez al año. Con «Diaria» la frecuencia son días. «Único / Extraordinario» ocurre una sola vez.',
      ),
      campo('ef-fecha-ini', 'Fecha de inicio', 'El primer día que ocurre. A partir de ahí se repite según la frecuencia.'),
      campo('ef-cuenta', 'Cuenta', 'De qué cuenta sale o a cuál entra.'),
      campo('ef-cuenta-dest', 'Cuenta destino', 'En una transferencia, la cuenta que recibe el dinero.'),
      campo(
        'ef-imprevisto',
        'Imprevisto',
        'Márcalo para gastos que no esperabas (una avería, el dentista). Se siguen aparte y sirven para estimar cuánto apartar para imprevistos.',
      ),
      campo('ef-activo', 'Activo', 'Desactívalo para que deje de contar en la previsión sin borrarlo.'),
      opciones(
        'Aquí están la fecha de fin, el día exacto de cobro, si es una necesidad o un capricho, las etiquetas, si es un gasto básico y el reparto entre personas.',
      ),
      campo('ef-fecha-fin', 'Fecha de fin', 'Si deja de ocurrir en una fecha (un préstamo, una suscripción), ponla aquí.'),
      campo(
        'ef-clasificacion',
        'Necesidad o deseo',
        'Separa lo imprescindible de los caprichos en el análisis del cuadro de mando. «Sin clasificar» lo deja fuera de ese análisis.',
      ),
      campo('ef-factura', '¿Factura o recibo?', 'Decide en qué bloque de «Este mes» aparece en el cuadro de mando.'),
      campo(
        'ef-tags',
        'Etiquetas',
        'Palabras para agrupar, separadas por coma: «casa, suministros». Sirven para filtrar y en los gráficos.',
      ),
      campo(
        'ef-basico',
        'Gasto básico',
        'Lo que pagarías sí o sí cada mes. Con ellos se calcula tu colchón: cuántos meses aguantarías sin ingresos.',
      ),
      campo('ef-sujetoIRPF', 'Retención de IRPF', 'Para un ingreso al que le retienen impuestos: calcula y proyecta esa retención.'),
      zona('[data-guardar]', 'Guardar', 'Guarda los cambios. «Cancelar» cierra sin guardar.'),
    ],
  },
  {
    si: '#f-capital',
    pasos: [
      ventana('Préstamo', 'Una hipoteca o préstamo. Con estos datos se calcula cada cuota y el cuadro de amortización.'),
      campo('f-nombre', 'Nombre', 'Para reconocerlo: «Hipoteca piso», «Préstamo coche»…'),
      campo(
        'f-capital',
        'Importe pendiente',
        'Lo que queda por devolver en la fecha de inicio que pongas abajo (no lo que pediste en su día).',
      ),
      campo('f-tin', 'Tipo de interés (TIN)', 'El interés anual nominal que figura en el contrato, en %.'),
      campo('f-meses', 'Plazo', 'Cuántos meses quedan desde la fecha de inicio.'),
      campo('f-fecha', 'Fecha de inicio', 'La fecha a la que corresponde el importe pendiente. Las cuotas se cuentan desde ahí.'),
      opciones('Aquí están la cuenta de cargo, el día de pago, si es de tipo fijo o variable, las comisiones y las etiquetas.'),
      campo('f-cuenta', 'Cuenta', 'La cuenta donde te cargan la cuota.'),
      campo('f-tipo-tasa', 'Fijo o variable', 'Con tipo variable la cuota puede cambiar con el mercado.'),
      campo('f-com-ap', 'Comisión de apertura', 'El % que cobró el banco al firmar, si lo hubo.'),
      campo(
        'f-com-am',
        'Comisión de amortización',
        'El % que cobra el banco si devuelves dinero antes de tiempo. Se tiene en cuenta al simular amortizaciones.',
      ),
      campo('f-tags', 'Etiquetas', 'Para agrupar y filtrar, separadas por coma.'),
      campo('f-sim', 'Simulación', 'Márcalo para probar un préstamo que aún no tienes: sale en la previsión como «qué pasaría si».'),
      campo('f-mostrar-fin', 'Fin en el cuadro de mando', 'Marca en la gráfica del saldo el día en que terminas de pagarlo.'),
      zona('[data-guardar-loan]', 'Guardar', 'Guarda el préstamo.'),
    ],
  },
  {
    si: '#am-cant',
    pasos: [
      ventana('Amortización anticipada', 'Dinero que devuelves antes de tiempo para pagar menos intereses.'),
      campo('am-fecha', 'Fecha', 'El día en que haces (o harías) la amortización.'),
      campo('am-cant', 'Cantidad', 'Cuánto devuelves de golpe.'),
      campo(
        'am-tipo',
        'Efecto',
        'Reducir cuota: pagas menos cada mes, el mismo tiempo. Reducir plazo: pagas lo mismo, pero acabas antes (suele ahorrar más intereses).',
      ),
      campo('am-sim', 'Simulación', 'Márcalo para probarla sin que cuente como hecha: verás cuánto ahorrarías.'),
    ],
  },
  {
    si: '#nf-bruto',
    pasos: [
      ventana('Nómina', 'Tu sueldo. A partir del bruto anual se calcula el IRPF, la Seguridad Social y el neto que cobras.'),
      campo('nf-nombre', 'Nombre o empresa', 'Para reconocerla si tienes varias.'),
      campo('nf-bruto', 'Bruto anual', 'Lo que pone tu contrato al año, antes de impuestos.'),
      campo('nf-npagas', 'Número de pagas', '12, o 14 si cobras dos pagas extra. Cambia lo que cobras cada mes, no el total del año.'),
      campo('nf-cuenta', 'Cuenta', 'Donde te ingresan la nómina.'),
      zona('#nf-preview', 'Lo que cobrarás', 'El cálculo al momento: retención de IRPF, Seguridad Social y neto por paga.'),
      opciones(
        'Aquí están las fechas, el grupo, la subida por IPC, el IRPF manual, cómo se ve en la previsión, la cotización y la retribución flexible.',
      ),
      campo('nf-fecha-ini', 'Fechas', 'Desde cuándo cobras esta nómina (y hasta cuándo, si va a acabar).'),
      campo(
        'nf-grupo',
        'Grupo',
        'Pon el mismo nombre a nóminas del mismo pagador para que el IRPF se calcule sumándolas, como hace Hacienda.',
      ),
      campo('nf-mes-ipc', 'Actualización por IPC', 'Si tu sueldo sube con la inflación cada año, el mes en que se actualiza.'),
      campo(
        'nf-irpfmodo',
        'Modo de IRPF',
        'Automático lo calcula con los tramos del impuesto. Manual usa el % que te retienen en la nómina real.',
      ),
      campo('nf-irpfpct', 'Retención', 'El % de IRPF que aparece en tu nómina.'),
      campo(
        'nf-representacion',
        'En la previsión',
        'Detallado muestra bruto, IRPF y Seguridad Social por separado; simplificado, solo el neto.',
      ),
      campo('nf-sspct', 'Seguridad Social', 'Lo que cotizas tú. El valor por defecto es el general; cámbialo solo si tu nómina dice otro.'),
      zona(
        '#flex-comp-container',
        'Retribución flexible',
        'Tickets de restaurante, transporte… que se pagan del bruto y no tributan. Reducen el IRPF.',
      ),
    ],
  },
  {
    si: '#pen-nombre',
    pasos: [
      ventana('Plan de pensiones', 'Un plan de pensiones: lo que tiene, lo que aportas y lo que rinde.'),
      campo('pen-nombre', 'Nombre', 'Para reconocerlo.'),
      campo('pen-saldo', 'Saldo actual', 'Lo que vale hoy, según tu gestora.'),
      campo('pen-saldo-ini', 'Saldo inicial', 'Lo que valía en la fecha de abajo: es el punto de partida de la previsión.'),
      campo('pen-fecha-ini', 'Fecha del saldo inicial', 'La fecha a la que corresponde el saldo inicial.'),
      campo('pen-interes', 'Rentabilidad', 'Lo que esperas que rinda al año, en %. Es una estimación: no está garantizada.'),
      campo('pen-bloqueo', 'Bloqueo', 'Meses que tiene que pasar una aportación antes de poder rescatarla.'),
      campo('pen-impuesto', 'Impuesto al rescatar', 'El % fijo que pagarías al sacarlo, si no usas el de tus nóminas.'),
      campo('pen-grupo', 'Grupo de nóminas', 'Para calcular el impuesto del rescate con tu tipo real de IRPF.'),
      zona('#pen-aport-container', 'Aportaciones programadas', 'Lo que metes periódicamente: importe, cada cuánto y desde cuándo.'),
      campo('pen-sim', 'Simulación', 'Para probar un plan que aún no tienes.'),
    ],
  },
  {
    si: '#ac-modelo',
    pasos: [
      ventana('Cuenta o fondo', 'Una cuenta bancaria, un fondo de inversión o una tarjeta de beneficios (restaurante, transporte).'),
      campo('ac-nombre', 'Nombre', 'Para reconocerla: «Cuenta nómina», «Fondo indexado»…'),
      campo('ac-modelo', 'Tipo', 'Cuenta bancaria, fondo de inversión (calcula plusvalías e impuestos) o tarjeta de beneficios.'),
      campo('ac-saldo', 'Saldo actual', 'Lo que tienes hoy. Si lo cambias, se guarda como saldo real con la fecha de hoy.'),
      campo('ac-saldo-ini', 'Saldo inicial', 'Lo que había en la fecha de abajo: el punto de partida del cuadro de mando.'),
      campo('ac-fecha-ini', 'Fecha del saldo inicial', 'La fecha a la que corresponde el saldo inicial.'),
      campo('ac-interes', 'Rentabilidad', 'El interés o lo que esperas que rinda al año, en %. 0 si no da nada.'),
      campo('ac-activo', 'Activa', 'Desactívala si ya no la usas: deja de contar sin perder su historial.'),
      opciones('Aquí están cada cuánto se cobran los intereses, el grupo de nóminas, las aportaciones y la simulación.'),
      campo('ac-periodo', 'Capitalización', 'Cada cuánto te abonan los intereses.'),
      zona('#ac-aport-container', 'Aportaciones programadas', 'Dinero que metes periódicamente: importe, cada cuánto y desde cuándo.'),
      campo('ac-sim', 'Simulación', 'Para probar una cuenta que aún no tienes.'),
    ],
  },
  {
    si: '#mg-nombre',
    pasos: [
      ventana('Margen de seguridad', 'Un saldo mínimo que no quieres bajar. Si la previsión lo cruza, el cuadro de mando te avisa.'),
      campo('mg-nombre', 'Nombre', 'Por ejemplo «Colchón» o «Mínimo cuenta nómina».'),
      zona('[data-chip]', 'Cuentas', 'Las cuentas que se vigilan, sumadas. Sin ninguna marcada, se vigilan todas las activas.', FILA),
      campo('mg-p-fecha', 'Desde cuándo', 'A partir de qué fecha se aplica este mínimo.'),
      campo('mg-p-tipo', 'Tipo de mínimo', 'Una cantidad fija en euros, o unos meses de tus gastos básicos (crece si tus gastos crecen).'),
      campo('mg-p-importe', 'Importe', 'El saldo mínimo, en euros.'),
      campo('mg-p-meses', 'Meses', 'Cuántos meses de gastos básicos quieres tener siempre.'),
    ],
  },
  {
    si: 'input[name="inf-periodo"]',
    pasos: [
      ventana('Crear informe', 'Un documento con lo que ha pasado en tus cuentas y lo previsto, para leer con calma o imprimir.'),
      zona('.inf-opciones', 'Periodo', 'Qué fechas abarca. Puedes mirar atrás, adelante o las dos cosas.'),
      campo('inf-desde', 'Fechas', 'Con «Elegir fechas», el principio y el fin del informe.'),
      zona(
        '[data-inf-ver]',
        'Ver informe',
        'Abre el informe en una pestaña nueva, listo para leer o imprimir. «Descargar» lo guarda como archivo.',
      ),
    ],
  },
  {
    si: '#hi-saldo',
    pasos: [
      ventana(
        'Histórico de saldos',
        'Los saldos reales de esta cuenta. Son lo que ancla la previsión a la realidad: cuanto más reciente, más fiable.',
      ),
      zona(
        '[data-hist-semanal-activo]',
        'Puntos semanales',
        'La app puede calcular un saldo por semana a partir de los movimientos. Aquí lo activas o desactivas.',
        'label',
      ),
      zona('[data-hist-semanal]', 'Recalcular', 'Vuelve a calcular los puntos semanales con los movimientos de ahora.'),
      zona('[data-hist-quitar-calculados]', 'Quitar calculados', 'Borra los puntos semanales y deja solo los saldos que has apuntado tú.'),
      zona(
        '[data-hist-inicial]',
        'Usar como inicio',
        '«⟲ Inicio» toma ese saldo como punto de partida del cuadro de mando. La ✕ lo borra.',
      ),
      campo('hi-fecha', 'Fecha', 'El día al que corresponde el saldo.'),
      campo('hi-saldo', 'Saldo real', 'Lo que dice tu banco que tenías ese día.'),
      campo('hi-nota', 'Nota', 'Opcional: de dónde sale el dato («extracto de enero»).'),
      zona('[data-hist-anadir]', 'Añadir', 'Guarda el saldo. Si ya había uno ese día, lo sustituye.'),
    ],
  },
  {
    si: '#estilo-tono',
    pasos: [
      ventana('Estilo', 'El aspecto de la aplicación. Se guarda en tu configuración y se aplica en todas las pantallas.'),
      zona('[data-estilo-modo]', 'Modo', 'Noche: fondo oscuro, el de siempre. Día: fondo claro, mejor con mucha luz.', '.estilo-modos'),
      campo(
        'estilo-auto',
        'Automático según el sol',
        'Sigue al sol, como los mapas: amanecer (tonos cálidos y claros) al clarear, día con el sol alto, atardecer (cálidos y oscuros) cuando baja y noche al oscurecer. Amanecer y atardecer llevan un cielo de color desde una esquina que crece según avanza la fase, y cada cambio es un fundido suave, pasando por las fases de en medio. El lugar se estima por la zona horaria; con «Usar mi ubicación exacta» se afina.',
      ),
      zona(
        '[data-estilo-tono]',
        'Paleta',
        'El color de los botones, lo activo y los realces. Al cambiarlo, todos sus tonos giran a la vez para que combinen.',
        '.estilo-paletas',
      ),
      campo(
        'estilo-tono',
        'Tono a medida',
        'Cualquier color del círculo. Si se parece al rojo o al ámbar de los avisos, te lo dice: podría confundirse.',
      ),
      campo('estilo-saturacion', 'Saturación', 'Menos: colores más apagados y sobrios. Más: más vivos.'),
      campo('estilo-brillo', 'Brillo', 'Aclara u oscurece el color de los botones. El texto encima siempre se sigue leyendo.'),
      campo(
        'estilo-estacion',
        'Color de la estación',
        'Un velo muy leve que tiñe toda la app según la estación: azul en invierno, verde en primavera, dorado en verano y ocre en otoño. Solo cambia el matiz, no la legibilidad.',
      ),
      zona('[data-estilo-preview]', 'Vista previa', 'Así se verá. Nada cambia en la aplicación hasta que pulsas «Guardar».'),
      zona('[data-estilo-restablecer]', 'Restablecer', 'Vuelve a noche y menta, el estilo original.'),
    ],
  },
  {
    si: '#tr-origen',
    pasos: [
      ventana(
        'Trasladar a otra cuenta',
        'Para cuando cambias de banco o de cuenta principal: los cobros y cargos de una cuenta pasan a otra desde una fecha. Lo anterior se queda en la cuenta vieja.',
      ),
      campo('tr-origen', 'Desde la cuenta', 'La cuenta donde se cobraban hasta ahora.'),
      campo('tr-destino', 'A la cuenta', 'La cuenta donde se cobran a partir de ahora.'),
      campo(
        'tr-fecha',
        'A partir del',
        'Desde cuándo. Los gastos que siguen vivos se parten: hasta el día anterior en la vieja, y desde aquí en la nueva, con el mismo día de cobro.',
      ),
      campo('tr-principal', 'Cuenta principal', 'Marca la nueva como principal: la que se propone por defecto al crear cosas.'),
      campo('tr-desactivar', 'Desactivar la vieja', 'Si la has cerrado: deja de contar en la previsión sin perder su historial.'),
      zona('[data-trasladar]', 'Trasladar', 'Aplica los cambios de la lista. Nóminas y préstamos solo cambian de cuenta.'),
    ],
  },
  {
    si: '#persona-nuevo-nombre',
    pasos: [
      ventana('Personas', 'Las personas con las que compartes gastos, préstamos o nóminas, para repartirlos entre ellas.'),
      zona(
        '[data-persona-fila]',
        'Cada persona',
        'Puedes cambiarle el nombre o el color, marcarla por defecto, desactivarla o eliminarla.',
      ),
      campo('persona-nuevo-nombre', 'Nueva persona', 'Escribe su nombre, elige un color y añádela.'),
    ],
  },
  {
    si: '#proyecto-nuevo-nombre',
    pasos: [
      ventana('Proyectos', 'Conjuntos de datos separados: por ejemplo, tus finanzas y las de un negocio, o un escenario de prueba.'),
      zona('[data-proyecto-fila]', 'Cada proyecto', 'Cámbiate a otro, renómbralo, duplícalo para hacer pruebas o elimínalo.'),
      campo('proyecto-nuevo-nombre', 'Nuevo proyecto', 'Crea uno vacío con este nombre.'),
      campo('proyecto-import-origen', 'Traer datos', 'Copia datos de otro proyecto a este.'),
    ],
  },
  {
    si: '[data-feature-toggle]',
    pasos: [
      ventana('Funcionalidades', 'Activa solo lo que uses: lo apagado desaparece del menú y de las pantallas, sin borrar datos.'),
      zona('[data-feature-toggle]', 'Interruptores', 'Cada uno enciende o apaga una parte de la app. Algunas dependen de otras.', FILA),
      zona('[data-feature-action]', 'Configuración', 'Puedes exportar o importar esta selección, o volver a la de por defecto.'),
    ],
  },
  {
    si: '#irpf-new-year',
    pasos: [
      ventana(
        'Tramos de IRPF por año',
        'Las tablas del impuesto sobre el sueldo, una por ejercicio. Si un año no tiene la suya, se usa la del año anterior más cercano o la de por defecto.',
      ),
      zona('[data-editar-tabla]', 'Editar una tabla', 'Abre los tramos de ese año para cambiarlos.'),
      zona(
        '#irpf-new-year',
        'Añadir un año',
        'Crea la tabla de un ejercicio nuevo, por ejemplo cuando Hacienda cambia los tramos.',
        '.flex',
      ),
    ],
  },
  {
    si: '#tg-new-year',
    pasos: [
      ventana(
        'Tramos de ganancias de capital por año',
        'Las tablas del impuesto sobre lo que ganan tus ahorros, una por ejercicio. Si un año no tiene la suya, se usa la más cercana anterior o la de por defecto.',
      ),
      zona('[data-editar-tg]', 'Editar una tabla', 'Abre los tramos de ese año para cambiarlos.'),
      zona('#tg-new-year', 'Añadir un año', 'Crea la tabla de un ejercicio nuevo.', '.flex'),
    ],
  },
  {
    si: '#irpf-tramos-rows',
    pasos: [
      ventana(
        'Tramos de IRPF',
        'Cuánto se paga de impuesto por cada parte del sueldo: hasta tal cantidad un %, de ahí a la siguiente otro…',
      ),
      zona('#irpf-tramos-rows', 'Los tramos', 'Cada fila: desde qué base imponible y qué %. Ordenados de menor a mayor.'),
    ],
  },
  {
    si: '#tg-rows',
    pasos: [
      ventana(
        'Tramos de ganancias de capital',
        'El impuesto sobre lo que ganan tus ahorros: plusvalías de fondos, intereses y dividendos.',
      ),
      zona('#tg-rows', 'Los tramos', 'Cada fila: desde qué ganancia y qué %. Ordenados de menor a mayor.'),
    ],
  },
  {
    si: '#dm-export',
    pasos: [
      ventana('Administrar datos', 'Tus datos se guardan en este navegador. Aquí haces copias y los guardas en la nube.'),
      zona('#dm-export', 'Exportar', 'Descarga un archivo con todos tus datos. Guárdalo: es tu copia de seguridad.'),
      zona('#dm-import', 'Importar', 'Carga un archivo exportado antes. Sustituye los datos actuales.'),
      zona(
        '#dm-connect-firebase',
        'Guardar en la nube',
        'Conecta Firebase o Dropbox para tener una copia fuera del navegador y usar la app en varios dispositivos.',
      ),
      zona('#dm-fbx-save', 'Guardar ahora', 'Sube a la nube el estado actual.'),
      zona('#dm-dbx-save', 'Guardar ahora', 'Sube a Dropbox el estado actual.'),
      zona('#dm-autosave', 'Autoguardado', 'Sube los cambios solos cada cierto tiempo.', FILA),
      zona('#dm-autologout', 'Cierre de sesión', 'Cierra la sesión sola tras un rato sin usar la app.', FILA),
    ],
  },
];

/** Para cualquier otra ventana con campos que no tenga ayuda propia. */
export const AYUDA_FORMULARIO_GENERICA: PasoTour[] = [
  ventana(
    'Cómo se usa esta ventana',
    'Rellena los campos y guarda. Los que tienen un valor de ejemplo en gris son opcionales o vienen con un valor razonable.',
  ),
  opciones('Las opciones avanzadas están plegadas aquí.'),
  zona('.btn-primary', 'Guardar', 'Guarda lo que has puesto. «Cancelar» o la ✕ cierran sin guardar.'),
];
