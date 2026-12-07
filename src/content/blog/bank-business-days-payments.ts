import type { BlogPost } from "@/types/blog";
import { countryLink, workedExamplesTable } from "@/lib/blog-data";

const usObserved = [
  { country: "US", start: "2027-06-17", days: 1 },
  { country: "US", start: "2027-12-23", days: 1 },
  { country: "US", start: "2027-12-30", days: 1 },
];

export const post: BlogPost = {
  slug: "bank-business-days-payments",
  title: {
    en: "Bank Business Days: When Does a Payment Actually Arrive?",
    es: "Días hábiles bancarios: cuándo llega de verdad un pago",
  },
  description: {
    en: "Why the banking calendar is not the same as the public holiday calendar: SEPA and TARGET closing days, Federal Reserve holidays, UK payment systems, and how to handle due dates that fall on a non-business day.",
    es: "Por qué el calendario bancario no coincide con el de festivos: días de cierre de SEPA y TARGET, festivos de la Reserva Federal, sistemas de pago británicos y qué hacer cuando un vencimiento cae en día inhábil.",
  },
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "bank business days",
    "días hábiles bancarios",
    "TARGET closing days",
    "SEPA transfer business day",
    "federal reserve holidays",
    "modified following business day",
  ],
  category: { en: "Finance", es: "Finanzas" },
  related: [
    "net-30-business-days-vs-calendar-days",
    "public-holidays-2027-guide-international-teams",
    "business-days-in-excel-and-google-sheets",
  ],
  body: {
    en: `
<p>"The transfer will arrive in two business days" sounds precise, but whose business days? A payment crosses at least three calendars: the sender's bank, the payment system that settles it, and the recipient's bank. They usually agree, but not always, and the difference is enough to make an invoice late or a payroll arrive after payday.</p>

<p>This guide explains where banking calendars differ from public holidays and how to plan payment dates with some margin.</p>

<h2>What a "business day" means for a bank</h2>
<p>In the European Union, the Payment Services Directive (PSD2) defines a business day as a day on which the payment service provider involved is open for the business needed to execute a payment. That is a practical definition: it depends on the bank, not only on the official holiday calendar. For a standard euro transfer, PSD2 also sets the maximum time: <strong>the money must reach the recipient's bank by the end of the next business day</strong> after the order is received (one more day for paper orders).</p>

<p>Two consequences follow:</p>
<ul>
  <li><strong>Cut-off times matter.</strong> An order placed after the bank's daily cut-off is treated as received the next business day.</li>
  <li><strong>Weekends and holidays pause the clock.</strong> An order placed on Friday evening is usually received on Monday and credited on Tuesday.</li>
</ul>

<h2>Euro payments: TARGET closing days</h2>
<p>Euro payments between banks are settled through the Eurosystem's TARGET services, which close on weekends and on six fixed days: <strong>1 January, Good Friday, Easter Monday, 1 May, 25 December and 26 December</strong>. Those days are the same in every euro country.</p>
<p>That list does not match any national calendar exactly. In Spain, 6 January, 15 August or 8 December are public holidays but TARGET days, so interbank settlement may run while bank branches and many companies are closed. In Germany it is the other way round for Whit Monday: a public holiday nationwide, but a TARGET day. Whether your transfer moves on those days depends on your bank, which is why it pays to ask for its processing calendar if you make payments around holidays.</p>

<div class="callout">
  <p class="callout-title">Instant transfers change the picture</p>
  <p>SEPA Instant Credit Transfers work 24 hours a day, every day of the year, and settle in seconds. Under Regulation (EU) 2024/886, payment providers in the euro area must be able to receive them since January 2025 and send them since October 2025, at a price no higher than a standard transfer. If both banks support them, weekends and holidays stop being a problem for that payment.</p>
</div>

<h3>SEPA direct debits</h3>
<p>For a SEPA Core direct debit, the creditor's bank must submit the collection at least one interbank business day before the due date. If the due date falls on a day TARGET is closed, settlement moves to the next TARGET day. Payroll and supplier runs scheduled for the 1st of January or 1st of May therefore settle on the next working day.</p>

<h2>United States: federal holidays vs Federal Reserve holidays</h2>
<p>US interbank systems such as Fedwire and FedACH follow the Federal Reserve's holiday schedule, which has the same eleven holidays as the federal government with <strong>one important exception</strong>: when a holiday falls on a Saturday, federal offices close on the preceding Friday, but the Reserve Banks stay open. When it falls on a Sunday, both close on Monday.</p>
<p>2027 has three of those Fridays. The calculator, which uses the federal calendar, treats them as holidays:</p>
${workedExamplesTable(usObserved, "en", "US federal calendar: observed Friday holidays in 2027")}
<p>On <strong>Friday 18 June, Friday 24 December and Friday 31 December 2027</strong> the Federal Reserve is open, so Fedwire and ACH payments can settle even though federal offices, and often your counterparties, are closed. If you are counting bank settlement days rather than office days, treat those three Fridays as business days. The official schedule is published on the <a href="https://www.federalreserve.gov/aboutthefed/k8.htm" rel="noopener noreferrer" target="_blank">Federal Reserve holidays page</a>.</p>

<h2>United Kingdom: three payment systems, three timelines</h2>
<ul>
  <li><strong>Faster Payments</strong> run 24/7 and usually arrive within minutes, including at weekends.</li>
  <li><strong>Bacs</strong> (salaries, direct debits, many supplier runs) works on a three-day cycle: input on day one, processing on day two, money in the account on day three. Only working days count, so a Bacs file submitted on Thursday pays out on Monday.</li>
  <li><strong>CHAPS</strong> settles high-value payments the same day, but only on working days.</li>
</ul>
<p>Bank holidays stop Bacs and CHAPS. Around Christmas 2027, with substitute days on 27 and 28 December, a Bacs run submitted on Thursday 23 December will not pay until Wednesday 29 December. See the ${countryLink("GB", "en", "UK holiday calendar")} for the full list.</p>

<h2>When a due date falls on a non-business day</h2>
<p>Contracts and financial markets use a few standard conventions to decide what happens when a payment date is not a business day:</p>
<div class="table-wrap"><table>
<caption>Business day conventions (example: due Sunday 31 October 2027 in Spain)</caption>
<thead><tr><th scope="col">Convention</th><th scope="col">Rule</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><th scope="row">Following</th><td>Move to the next business day</td><td>Tue 2 Nov (Mon 1 Nov is All Saints' Day)</td></tr>
<tr><th scope="row">Modified following</th><td>Next business day, unless that falls in the next month; then the previous one</td><td>Fri 29 Oct</td></tr>
<tr><th scope="row">Preceding</th><td>Move to the previous business day</td><td>Fri 29 Oct</td></tr>
</tbody>
</table></div>
<p>If your contract says nothing, the general rules of the applicable law decide, and they vary between countries. The safest option is to write the convention into the contract ("if the due date is not a business day in Spain, payment is due on the following business day") and to schedule payments so that they arrive before the date, not on it.</p>

<h2>Working backwards from a deadline</h2>
<p>To know the latest day to send a payment, subtract business days from the date the money must arrive. Example: a supplier in Spain must have the funds on <strong>Monday 4 January 2027</strong> and you pay by standard SEPA transfer (next business day). One business day before 4 January is <strong>Thursday 31 December 2026</strong>, because 1 January is a holiday (and a TARGET closing day) and 2–3 January is a weekend. In the <a href="/en/calculator/business-days/espana">Spain calculator</a>, enter 4 January 2027 and −1.</p>

<ol class="steps">
  <li>Find the date the money must be <strong>available</strong>, not the date it must be sent.</li>
  <li>Subtract the processing time of the payment method in business days (D+1 for SEPA, three days for Bacs, zero for instant payments).</li>
  <li>Check the bank's cut-off time and add one more day of margin if you are close to it.</li>
  <li>Around holidays, check the calendar of both banks and of the payment system.</li>
</ol>
`,
    es: `
<p>«La transferencia llegará en dos días hábiles» suena preciso, pero ¿hábiles para quién? Un pago atraviesa al menos tres calendarios: el del banco que envía, el del sistema que lo liquida y el del banco que recibe. Casi siempre coinciden, pero no siempre, y la diferencia basta para que una factura se pague tarde o una nómina llegue después del día de cobro.</p>

<p>Esta guía explica en qué se diferencia el calendario bancario del de festivos y cómo fijar fechas de pago con margen.</p>

<h2>Qué es un «día hábil» para un banco</h2>
<p>En la Unión Europea, la Directiva de servicios de pago (PSD2), incorporada en España por el Real Decreto-ley 19/2018, define el día hábil como aquel en que el proveedor de servicios de pago está abierto para la actividad necesaria para ejecutar la operación. Es una definición práctica: depende del banco, no solo del calendario oficial de festivos. Para una transferencia ordinaria en euros, la norma fija además el plazo máximo: <strong>el dinero debe llegar al banco del beneficiario como tarde al final del día hábil siguiente</strong> a la recepción de la orden (un día más si la orden es en papel).</p>

<p>De ahí salen dos consecuencias:</p>
<ul>
  <li><strong>La hora de corte importa.</strong> Una orden dada después de la hora límite del banco se considera recibida el día hábil siguiente.</li>
  <li><strong>Los fines de semana y festivos detienen el reloj.</strong> Una orden dada el viernes por la tarde suele recibirse el lunes y abonarse el martes.</li>
</ul>

<h2>Pagos en euros: los días de cierre de TARGET</h2>
<p>Los pagos en euros entre bancos se liquidan en los servicios TARGET del Eurosistema, que cierran los fines de semana y seis días fijos: <strong>1 de enero, Viernes Santo, Lunes de Pascua, 1 de mayo, 25 de diciembre y 26 de diciembre</strong>. Son los mismos en todos los países del euro.</p>
<p>Esa lista no coincide con ningún calendario nacional. En España, el 6 de enero, el 15 de agosto o el 8 de diciembre son festivos pero días TARGET, así que la liquidación interbancaria puede funcionar mientras las oficinas bancarias y muchas empresas están cerradas. El 26 de diciembre ocurre lo contrario: no es festivo nacional en España, pero TARGET cierra. Que tu transferencia avance esos días depende de tu banco; si haces pagos en torno a festivos, conviene pedirle su calendario operativo.</p>

<div class="callout">
  <p class="callout-title">Las transferencias inmediatas cambian las reglas</p>
  <p>Las transferencias inmediatas SEPA funcionan las 24 horas, todos los días del año, y se liquidan en segundos. Con el Reglamento (UE) 2024/886, los proveedores de la zona euro deben poder recibirlas desde enero de 2025 y enviarlas desde octubre de 2025, a un precio no superior al de una transferencia ordinaria. Si los dos bancos las admiten, los fines de semana y festivos dejan de ser un problema para ese pago.</p>
</div>

<h3>Domiciliaciones SEPA</h3>
<p>En un adeudo directo SEPA básico (Core), el banco del acreedor debe presentar el cobro al menos un día hábil interbancario antes de la fecha de vencimiento. Si el vencimiento cae en un día de cierre de TARGET, la liquidación pasa al siguiente día TARGET. Los cobros programados para el 1 de enero o el 1 de mayo se liquidan, por tanto, el siguiente día hábil.</p>

<h2>Estados Unidos: festivos federales frente a festivos de la Reserva Federal</h2>
<p>Los sistemas interbancarios de EE. UU., como Fedwire y FedACH, siguen el calendario de la Reserva Federal, que tiene los mismos once festivos que la administración federal con <strong>una excepción importante</strong>: cuando un festivo cae en sábado, las oficinas federales cierran el viernes anterior, pero los bancos de la Reserva Federal abren. Cuando cae en domingo, ambos cierran el lunes.</p>
<p>2027 tiene tres de esos viernes. La calculadora, que usa el calendario federal, los trata como festivos:</p>
${workedExamplesTable(usObserved, "es", "Calendario federal de EE. UU.: viernes observados en 2027")}
<p>El <strong>viernes 18 de junio, el viernes 24 de diciembre y el viernes 31 de diciembre de 2027</strong> la Reserva Federal está abierta, así que los pagos por Fedwire y ACH pueden liquidarse aunque las oficinas federales, y a menudo tus contrapartes, estén cerradas. Si cuentas días de liquidación bancaria y no días de oficina, trata esos tres viernes como hábiles. El calendario oficial está en la <a href="https://www.federalreserve.gov/aboutthefed/k8.htm" rel="noopener noreferrer" target="_blank">página de festivos de la Reserva Federal</a>.</p>

<h2>Reino Unido: tres sistemas de pago, tres plazos</h2>
<ul>
  <li><strong>Faster Payments</strong> funciona 24/7 y suele abonar en minutos, también en fin de semana.</li>
  <li><strong>Bacs</strong> (nóminas, domiciliaciones y muchos pagos a proveedores) trabaja en un ciclo de tres días: envío el primero, procesamiento el segundo y abono el tercero. Solo cuentan los días laborables, así que un fichero Bacs enviado el jueves se abona el lunes.</li>
  <li><strong>CHAPS</strong> liquida pagos de importe alto en el mismo día, pero solo en días laborables.</li>
</ul>
<p>Los bank holidays detienen Bacs y CHAPS. En la Navidad de 2027, con días sustitutos el 27 y el 28 de diciembre, un fichero Bacs enviado el jueves 23 no se abonará hasta el miércoles 29. Tienes la lista completa en el ${countryLink("GB", "es", "calendario de Reino Unido")}.</p>

<h2>Cuando el vencimiento cae en día inhábil</h2>
<p>Los contratos y los mercados financieros usan unas pocas convenciones estándar para decidir qué pasa cuando la fecha de pago no es hábil:</p>
<div class="table-wrap"><table>
<caption>Convenciones de día hábil (ejemplo: vencimiento el domingo 31 de octubre de 2027 en España)</caption>
<thead><tr><th scope="col">Convención</th><th scope="col">Regla</th><th scope="col">Resultado</th></tr></thead>
<tbody>
<tr><th scope="row">Día hábil siguiente (<em>following</em>)</th><td>Se pasa al siguiente día hábil</td><td>mar 2 nov (el lun 1 es Todos los Santos)</td></tr>
<tr><th scope="row">Siguiente modificado (<em>modified following</em>)</th><td>Siguiente día hábil, salvo que caiga en el mes siguiente; entonces, el anterior</td><td>vie 29 oct</td></tr>
<tr><th scope="row">Día hábil anterior (<em>preceding</em>)</th><td>Se adelanta al día hábil anterior</td><td>vie 29 oct</td></tr>
</tbody>
</table></div>
<p>Si el contrato no dice nada, deciden las normas generales de la ley aplicable, que cambian de un país a otro. Lo más seguro es escribir la convención en el contrato («si el vencimiento no es día hábil en España, el pago se realizará el día hábil siguiente») y programar los pagos para que lleguen antes de la fecha, no ese mismo día.</p>

<h2>Calcular hacia atrás desde la fecha límite</h2>
<p>Para saber el último día en que puedes ordenar un pago, resta días hábiles a la fecha en que el dinero debe estar disponible. Ejemplo: un proveedor en España debe tener los fondos el <strong>lunes 4 de enero de 2027</strong> y pagas con transferencia SEPA ordinaria (día hábil siguiente). Un día hábil antes del 4 de enero es el <strong>jueves 31 de diciembre de 2026</strong>, porque el 1 de enero es festivo (y día de cierre de TARGET) y el 2 y el 3 son fin de semana. En la <a href="/es/calculator/business-days/espana">calculadora de España</a>, introduce el 4 de enero de 2027 y −1.</p>

<ol class="steps">
  <li>Parte de la fecha en que el dinero debe estar <strong>disponible</strong>, no de la fecha de envío.</li>
  <li>Resta el plazo del medio de pago en días hábiles (D+1 en SEPA, tres días en Bacs, cero en transferencias inmediatas).</li>
  <li>Comprueba la hora de corte del banco y añade un día de margen si vas justo.</li>
  <li>En torno a festivos, revisa el calendario de los dos bancos y del sistema de pago.</li>
</ol>
`,
  },
};
