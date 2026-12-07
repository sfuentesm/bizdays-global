import type { BlogPost } from "@/types/blog";
import { workedExamplesTable } from "@/lib/blog-data";

const net30 = ["ES", "US", "GB", "DE", "MX"].map((country) => ({
  country,
  start: "2026-12-01",
  days: 30,
}));

const ext = (href: string, text: string) =>
  `<a href="${href}" rel="noopener noreferrer" target="_blank">${text}</a>`;

const DIRECTIVE = "https://eur-lex.europa.eu/eli/dir/2011/7/oj";
const LEY_3_2004 = "https://www.boe.es/buscar/act.php?id=BOE-A-2004-21614";

export const post: BlogPost = {
  slug: "net-30-business-days-vs-calendar-days",
  title: {
    en: "Net 30 Business Days vs Net 30 Days: The Real Difference",
    es: "Net 30 días laborables vs Net 30 días: cuál es la diferencia real",
  },
  description: {
    en: "Net 30 usually means 30 calendar days. Written as business days, the same invoice can be due two weeks later. Worked examples by country, what EU and Spanish law say, and contract wording that avoids disputes.",
    es: "Net 30 suele significar 30 días naturales. Si se expresa en días laborables, la misma factura puede vencer dos semanas más tarde. Ejemplos por país, qué dicen la ley europea y la española, y redacciones que evitan disputas.",
  },
  publishedAt: "2026-04-13",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "net 30 business days",
    "net 30 calendar days",
    "net 30 días laborables",
    "plazo de pago 30 días naturales",
    "payment terms business days",
  ],
  category: { en: "Finance", es: "Finanzas" },
  related: [
    "bank-business-days-payments",
    "how-to-calculate-business-days-between-two-dates",
    "spain-business-days-legal-deadlines",
  ],
  body: {
    en: `
<p>"Net 30" is one of the most common payment terms in business, and one of the most loosely written. Unless the contract says otherwise, it normally means <strong>30 calendar days</strong>. But some contracts, purchase orders and supplier portals say "30 business days" or "30 working days", and that is a very different deadline: depending on the country and the time of year, it can add two to three weeks.</p>

<h2>Calendar days vs business days</h2>
<ul>
  <li><strong>30 calendar days</strong> counts every day, including weekends and holidays. An invoice issued on 1 December 2026 is due on <strong>31 December 2026</strong>.</li>
  <li><strong>30 business days</strong> counts only working days in the relevant country. Six weeks of weekends are skipped, plus any public holidays in between.</li>
</ul>

<h2>Same invoice, five countries</h2>
<p>An invoice dated <strong>Tuesday 1 December 2026</strong> with 30 business days to pay. Counting starts the day after the invoice date:</p>
${workedExamplesTable(net30, "en", "Tuesday 1 December 2026 + 30 business days")}
<p>Against a calendar-day due date of 31 December, the business-day version gives the buyer between two and two and a half extra weeks, and the exact date changes by country because of the Christmas holidays. In Spain, 6 January (Epiphany) adds one more day.</p>

<h2>What the law says</h2>
<h3>European Union</h3>
<p>The ${ext(DIRECTIVE, "Late Payment Directive (2011/7/EU)")} works in <strong>calendar days</strong>. Between businesses, if the contract does not fix a payment date, interest for late payment is due after 30 calendar days from receipt of the invoice or of the goods or services. Contractual payment terms should not exceed 60 calendar days unless expressly agreed and not grossly unfair to the creditor. Public authorities must generally pay within 30 days.</p>
<h3>Spain</h3>
<p>${ext(LEY_3_2004, "Law 3/2004 on late payment")} sets a default of 30 calendar days from receipt of the goods or services, which the parties can extend by agreement up to a maximum of 60 calendar days. A clause of "30 business days" can easily exceed what the law allows in December or around Easter, so in Spain it is better to stick to calendar days.</p>
<h3>United Kingdom</h3>
<p>Under the Late Payment of Commercial Debts (Interest) Act 1998, if no payment date has been agreed, statutory interest can be claimed after 30 days from delivery or from the invoice, whichever is later.</p>
<h3>United States</h3>
<p>There is no general federal default for private contracts: the terms are whatever the parties agree. For payments by federal agencies, the Prompt Payment Act generally sets 30 days.</p>
<p class="table-note">This is a general overview, not legal advice. Check the rules that apply to your contract.</p>

<h2>When does the clock start?</h2>
<p>Many disputes are not about calendar or business days, but about the starting point:</p>
<ul>
  <li><strong>Invoice date:</strong> the most common reading of "Net 30".</li>
  <li><strong>Receipt of the invoice:</strong> can be several days later, especially with paper invoices or supplier portals.</li>
  <li><strong>Delivery or acceptance:</strong> common in public contracts and construction.</li>
  <li><strong>End of month ("30 days end of month"):</strong> counts 30 days from the last day of the invoice month.</li>
</ul>
<p>And when the due date falls on a weekend or holiday, the contract should say whether payment moves to the previous or the following business day. We cover the usual conventions in <a href="/en/blog/bank-business-days-payments">bank business days</a>.</p>

<h2>Wording that avoids disputes</h2>
<div class="formula">
<p><strong>Calendar days (recommended for most B2B invoices):</strong></p>
<pre><code>Payment is due 30 calendar days from the invoice date. If the due date is
not a business day in [country], payment is due on the following business day.</code></pre>
<p><strong>Business days (when you really mean it):</strong></p>
<pre><code>Payment is due 30 business days after the invoice date. Business days are
Monday to Friday, excluding national public holidays in [country].</code></pre>
</div>

<h2>How to calculate the due date</h2>
<ol class="steps">
  <li>Read the term: calendar days or business days, and from which date.</li>
  <li>For calendar days, add the days directly (or use <code>=A2+30</code> in a spreadsheet).</li>
  <li>For business days, use the <a href="/en#calculator">calculator</a> with the country whose calendar applies, or <code>WORKDAY</code> with a holiday list (see <a href="/en/blog/business-days-in-excel-and-google-sheets">Excel and Google Sheets</a>).</li>
  <li>If the result falls on a non-business day, apply the convention in the contract.</li>
  <li>Write the resulting date on the invoice ("Due date: 31 December 2026"). A date is harder to dispute than a term.</li>
</ol>
`,
    es: `
<p>«Net 30» (o «pago a 30 días») es una de las condiciones de pago más habituales y una de las peor redactadas. Salvo que el contrato diga otra cosa, normalmente significa <strong>30 días naturales</strong>. Pero algunos contratos, pedidos y portales de proveedores hablan de «30 días laborables» o «30 días hábiles», y eso es un plazo muy distinto: según el país y la época del año, puede añadir de dos a tres semanas.</p>

<h2>Días naturales frente a días laborables</h2>
<ul>
  <li><strong>30 días naturales</strong> cuenta todos los días, también fines de semana y festivos. Una factura del 1 de diciembre de 2026 vence el <strong>31 de diciembre de 2026</strong>.</li>
  <li><strong>30 días laborables</strong> cuenta solo los días de trabajo del país correspondiente. Se saltan seis semanas de fines de semana y los festivos que haya por medio.</li>
</ul>

<h2>La misma factura en cinco países</h2>
<p>Factura del <strong>martes 1 de diciembre de 2026</strong> con 30 días laborables para pagar. El cómputo empieza el día siguiente a la fecha de factura:</p>
${workedExamplesTable(net30, "es", "Martes 1 de diciembre de 2026 + 30 días laborables")}
<p>Frente al vencimiento del 31 de diciembre en días naturales, la versión en días laborables da al comprador entre dos y dos semanas y media más, y la fecha exacta cambia según el país por los festivos navideños. En España, el 6 de enero (Reyes) añade un día más.</p>

<h2>Qué dice la ley</h2>
<h3>España</h3>
<p>La ${ext(LEY_3_2004, "Ley 3/2004, de lucha contra la morosidad")} fija un plazo de pago por defecto de 30 días naturales desde la recepción de las mercancías o servicios, que las partes pueden ampliar por pacto hasta un máximo de 60 días naturales. En diciembre o en Semana Santa, una cláusula de «30 días laborables» puede superar con facilidad lo que permite la ley, así que en España conviene hablar siempre de días naturales.</p>
<h3>Unión Europea</h3>
<p>La ${ext(DIRECTIVE, "Directiva 2011/7/UE sobre morosidad")} trabaja en <strong>días naturales</strong>. Entre empresas, si el contrato no fija fecha de pago, se devengan intereses de demora pasados 30 días naturales desde la recepción de la factura o de los bienes o servicios. Los plazos pactados no deberían superar los 60 días naturales, salvo acuerdo expreso que no sea manifiestamente abusivo para el acreedor. Las administraciones públicas deben pagar, con carácter general, en 30 días.</p>
<h3>Reino Unido y Estados Unidos</h3>
<p>En Reino Unido, si no se ha pactado fecha de pago, la Late Payment of Commercial Debts (Interest) Act 1998 permite reclamar intereses a partir de 30 días desde la entrega o la factura, lo que sea posterior. En Estados Unidos no hay un plazo general por defecto para contratos privados: vale lo que pacten las partes; para pagos de agencias federales, la Prompt Payment Act fija con carácter general 30 días.</p>
<p class="table-note">Es un resumen general, no asesoramiento jurídico. Revisa las normas aplicables a tu contrato.</p>

<h2>¿Desde cuándo se cuenta?</h2>
<p>Muchas discusiones no van de días naturales o laborables, sino del punto de partida:</p>
<ul>
  <li><strong>Fecha de factura:</strong> la lectura más habitual de «Net 30».</li>
  <li><strong>Recepción de la factura:</strong> puede ser varios días después, sobre todo con facturas en papel o portales de proveedores.</li>
  <li><strong>Entrega o conformidad:</strong> habitual en contratos públicos y en construcción. Es también la referencia de la Ley 3/2004.</li>
  <li><strong>Fecha factura fin de mes:</strong> cuenta los 30 días desde el último día del mes de la factura.</li>
</ul>
<p>Y cuando el vencimiento cae en fin de semana o festivo, el contrato debería decir si el pago se adelanta o se retrasa al día hábil más próximo. Explicamos las convenciones habituales en <a href="/es/blog/bank-business-days-payments">días hábiles bancarios</a>.</p>

<h2>Redacciones que evitan disputas</h2>
<div class="formula">
<p><strong>En días naturales (lo recomendable en la mayoría de facturas B2B):</strong></p>
<pre><code>El pago se realizará en el plazo de 30 días naturales desde la fecha de
factura. Si el vencimiento no es día hábil en [país], el pago se realizará
el día hábil siguiente.</code></pre>
<p><strong>En días laborables (cuando de verdad es lo que se quiere):</strong></p>
<pre><code>El pago se realizará en el plazo de 30 días laborables desde la fecha de
factura. Son laborables los días de lunes a viernes, excepto los festivos
nacionales de [país].</code></pre>
</div>

<h2>Cómo calcular el vencimiento</h2>
<ol class="steps">
  <li>Lee la condición: días naturales o laborables, y desde qué fecha.</li>
  <li>En días naturales, suma los días directamente (o <code>=A2+30</code> en una hoja de cálculo).</li>
  <li>En días laborables, usa la <a href="/es#calculator">calculadora</a> con el país cuyo calendario se aplica, o <code>DIA.LAB</code> con una lista de festivos (lo explicamos en <a href="/es/blog/business-days-in-excel-and-google-sheets">Excel y Google Sheets</a>).</li>
  <li>Si el resultado cae en un día inhábil, aplica la convención del contrato.</li>
  <li>Escribe la fecha resultante en la factura («Vencimiento: 31 de diciembre de 2026»). Una fecha es más difícil de discutir que un plazo.</li>
</ol>
`,
  },
};
