import type { BlogPost } from "@/types/blog";
import { countryLink, customWeekendTable, workedExamplesTable } from "@/lib/blog-data";

const sameStart = [
  { country: "SA", start: "2027-02-25", days: 1 },
  { country: "AE", start: "2027-02-25", days: 1 },
  { country: "ES", start: "2027-02-25", days: 1 },
  { country: "IR", start: "2027-02-25", days: 1 },
  { country: "BN", start: "2027-02-25", days: 1 },
];

const eid = [
  { country: "SA", start: "2027-03-03", days: 5 },
  { country: "AE", start: "2027-03-03", days: 5 },
  { country: "ES", start: "2027-03-03", days: 5 },
];

export const post: BlogPost = {
  slug: "friday-saturday-weekend-countries",
  title: {
    en: "Countries With a Friday–Saturday Weekend: How to Count Business Days",
    es: "Países con fin de semana de viernes y sábado: cómo contar días laborables",
  },
  description: {
    en: "Saudi Arabia, Egypt, Israel and other countries do not rest on Saturday and Sunday. Which countries have a different weekend, how it changes deadlines, and the Excel weekend codes to use.",
    es: "Arabia Saudí, Egipto, Israel y otros países no descansan sábado y domingo. Qué países tienen otro fin de semana, cómo cambia los plazos y qué códigos de fin de semana usar en Excel.",
  },
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "friday saturday weekend countries",
    "countries with friday weekend",
    "países fin de semana viernes sábado",
    "networkdays.intl weekend 7",
    "saudi arabia business days",
  ],
  category: { en: "Guides", es: "Guías" },
  related: [
    "business-days-in-excel-and-google-sheets",
    "business-days-in-2027",
    "public-holidays-2027-guide-international-teams",
  ],
  body: {
    en: `
<p>Most business-day tools assume the weekend is Saturday and Sunday. For a good part of the Middle East and North Africa that is wrong: in Saudi Arabia, Egypt or Israel, <strong>Sunday is a normal working day and Friday is not</strong>. If you count deadlines with a Monday-to-Friday rule, you will be off by one or two days every week.</p>

<h2>Which countries have a different weekend</h2>
<p>These are the countries where BizDays Global applies a weekend other than Saturday–Sunday. Every other country in the calculator uses Saturday and Sunday.</p>
${customWeekendTable("en")}

<p>A few remarks on the table:</p>
<ul>
  <li><strong>Saudi Arabia</strong> moved from a Thursday–Friday weekend to Friday–Saturday in 2013, partly to share more working days with international markets.</li>
  <li><strong>Israel's</strong> weekly rest day is Saturday (Shabbat). Friday is a day off or a short day for most offices, so the usual office week runs Sunday to Thursday.</li>
  <li><strong>Iran</strong> has Friday as its official weekly rest day; many offices also close or work shorter hours on Thursday.</li>
  <li><strong>Brunei</strong> rests on Friday and Sunday, with Saturday as a working day.</li>
  <li><strong>The United Arab Emirates</strong> is not on the list on purpose: since January 2022 its federal government works Monday to Friday, with a shorter Friday, and the weekend is Saturday–Sunday.</li>
</ul>

<div class="callout">
  <p class="callout-title">Regional exceptions</p>
  <p>Weekends can differ inside a country. In Malaysia, for example, some states such as Kelantan and Terengganu rest on Friday and Saturday, while the federal weekend is Saturday–Sunday. The calculator uses the national weekend.</p>
</div>

<h2>Same start date, different result</h2>
<p>Adding <strong>one business day to Thursday 25 February 2027</strong> gives a different answer depending on the weekend:</p>
${workedExamplesTable(sameStart, "en", "Thursday 25 February 2027 + 1 business day")}
<p>In Saudi Arabia the next business day after Thursday is Sunday; in the UAE and Spain it is Friday; in Iran and Brunei, where Saturday is a working day, it is Saturday.</p>

<h2>Shared working days with Europe and the Americas</h2>
<p>A company in Riyadh and one in Madrid only share <strong>four working days a week: Monday to Thursday</strong>. On Friday the Spanish office works and the Saudi one does not; on Sunday it is the other way round. In practice:</p>
<ul>
  <li>A request sent from Madrid on Thursday afternoon may not be read in Riyadh until Sunday, which is still the weekend in Madrid.</li>
  <li>A "next business day" reply promised from Riyadh on Thursday arrives on Sunday, not Friday.</li>
  <li>Meetings, approvals and bank transfers that need both sides should be planned Monday to Thursday.</li>
</ul>

<h2>Islamic holidays add a second layer</h2>
<p>In these countries the longest closures are usually Eid al-Fitr and Eid al-Adha, which follow the lunar calendar and move about eleven days earlier each year. For 2027 the expected dates are around 9 March and 15–16 May. In the data used by the calculator, Eid al-Fitr covers several days, so a short deadline can stretch considerably:</p>
${workedExamplesTable(eid, "en", "Wednesday 3 March 2027 + 5 business days")}
<p>Saudi Arabia and the UAE land on the same date, but for different reasons: Saudi Arabia skips Friday–Saturday weekends, the UAE skips Saturday–Sunday. Official Eid dates are confirmed shortly before, so treat any date more than a few weeks ahead as an estimate.</p>

<h2>Excel and Google Sheets: weekend codes</h2>
<p><code>NETWORKDAYS</code> and <code>WORKDAY</code> always assume a Saturday–Sunday weekend. For any other weekend use the <code>.INTL</code> versions, which accept a weekend code or a seven-character string:</p>
<div class="table-wrap"><table>
<caption>Weekend argument for NETWORKDAYS.INTL and WORKDAY.INTL</caption>
<thead><tr><th scope="col">Weekend</th><th scope="col">Code</th><th scope="col">String (Mon→Sun)</th><th scope="col">Countries</th></tr></thead>
<tbody>
<tr><td>Saturday–Sunday</td><td class="num">1</td><td><code>"0000011"</code></td><td>Most countries</td></tr>
<tr><td>Friday–Saturday</td><td class="num">7</td><td><code>"0000110"</code></td><td>${countryLink("SA", "en")}, ${countryLink("EG", "en")}, ${countryLink("IL", "en")}, ${countryLink("DZ", "en")}…</td></tr>
<tr><td>Friday only</td><td class="num">16</td><td><code>"0000100"</code></td><td>${countryLink("IR", "en")}</td></tr>
<tr><td>Friday and Sunday</td><td class="num">—</td><td><code>"0000101"</code></td><td>${countryLink("BN", "en")}</td></tr>
</tbody>
</table></div>
<p>In the string, each position is a day from Monday to Sunday, and <code>1</code> means "non-working". Friday and Sunday has no numeric code, so it must be written as a string.</p>
<div class="formula">
<p><strong>Saudi Arabia: one business day after Thursday 25 February 2027</strong></p>
<pre><code>=WORKDAY.INTL(DATE(2027,2,25), 1, 7)          → Sunday 28 February 2027
=NETWORKDAYS.INTL(A2, B2, 7, Holidays!A:A)   → business days between A2 and B2</code></pre>
</div>
<p>For the full syntax and examples with holiday lists, see <a href="/en/blog/business-days-in-excel-and-google-sheets">business days in Excel and Google Sheets</a>.</p>

<h2>Checklist for cross-border deadlines</h2>
<ol class="steps">
  <li>Confirm the weekend of the country where the work or the payment happens.</li>
  <li>Add the national holidays, and in the Gulf check the official Eid announcement.</li>
  <li>When two countries are involved, calculate the date in both and keep the later one.</li>
  <li>Write the final date in the message ("Sunday 28 February"), not just "next business day".</li>
</ol>
<p>The <a href="/en#calculator">calculator</a> applies each country's weekend automatically; country pages show it next to the holiday list, for example ${countryLink("SA", "en")} or ${countryLink("IL", "en")}.</p>
`,
    es: `
<p>Casi todas las herramientas de días laborables dan por hecho que el fin de semana es sábado y domingo. En buena parte de Oriente Medio y el norte de África no es así: en Arabia Saudí, Egipto o Israel <strong>el domingo es un día laborable normal y el viernes no</strong>. Si cuentas plazos con la regla de lunes a viernes, te equivocarás en uno o dos días cada semana.</p>

<h2>Qué países tienen otro fin de semana</h2>
<p>Estos son los países en los que BizDays Global aplica un fin de semana distinto de sábado y domingo. El resto de países de la calculadora usan sábado y domingo.</p>
${customWeekendTable("es")}

<p>Algunas precisiones sobre la tabla:</p>
<ul>
  <li><strong>Arabia Saudí</strong> pasó de descansar jueves y viernes a hacerlo viernes y sábado en 2013, en parte para compartir más días laborables con los mercados internacionales.</li>
  <li>En <strong>Israel</strong> el descanso semanal es el sábado (Shabat). El viernes es libre o jornada corta en la mayoría de oficinas, así que la semana laboral habitual va de domingo a jueves.</li>
  <li><strong>Irán</strong> tiene el viernes como día oficial de descanso; muchas oficinas cierran también el jueves o trabajan menos horas.</li>
  <li><strong>Brunéi</strong> descansa viernes y domingo, y el sábado es laborable.</li>
  <li><strong>Emiratos Árabes Unidos</strong> no figura a propósito: desde enero de 2022 su administración federal trabaja de lunes a viernes, con el viernes más corto, y el fin de semana es sábado y domingo.</li>
</ul>

<div class="callout">
  <p class="callout-title">Excepciones regionales</p>
  <p>El fin de semana puede cambiar dentro de un mismo país. En Malasia, por ejemplo, algunos estados como Kelantan o Terengganu descansan viernes y sábado, mientras que el fin de semana federal es sábado y domingo. La calculadora usa el fin de semana nacional.</p>
</div>

<h2>Misma fecha de inicio, resultado distinto</h2>
<p>Sumar <strong>un día laborable al jueves 25 de febrero de 2027</strong> da una respuesta distinta según el fin de semana:</p>
${workedExamplesTable(sameStart, "es", "Jueves 25 de febrero de 2027 + 1 día laborable")}
<p>En Arabia Saudí, el siguiente día laborable después del jueves es el domingo; en Emiratos y en España, el viernes; en Irán y Brunéi, donde el sábado se trabaja, el sábado.</p>

<h2>Días laborables compartidos con Europa y América</h2>
<p>Una empresa de Riad y otra de Madrid solo comparten <strong>cuatro días laborables a la semana: de lunes a jueves</strong>. El viernes trabaja la oficina española y no la saudí; el domingo, al revés. En la práctica:</p>
<ul>
  <li>Una petición enviada desde Madrid el jueves por la tarde puede no leerse en Riad hasta el domingo, que en Madrid sigue siendo fin de semana.</li>
  <li>Una respuesta «para el siguiente día laborable» prometida desde Riad un jueves llega el domingo, no el viernes.</li>
  <li>Las reuniones, aprobaciones y transferencias que necesitan a las dos partes conviene planificarlas de lunes a jueves.</li>
</ul>

<h2>Los festivos islámicos añaden una segunda capa</h2>
<p>En estos países los cierres más largos suelen ser el Eid al-Fitr y el Eid al-Adha, que siguen el calendario lunar y se adelantan unos once días cada año. Para 2027 se esperan hacia el 9 de marzo y el 15–16 de mayo. En los datos que usa la calculadora, el Eid al-Fitr abarca varios días, así que un plazo corto puede alargarse bastante:</p>
${workedExamplesTable(eid, "es", "Miércoles 3 de marzo de 2027 + 5 días laborables")}
<p>Arabia Saudí y Emiratos llegan a la misma fecha por motivos distintos: Arabia Saudí se salta los fines de semana de viernes y sábado, y Emiratos los de sábado y domingo. Las fechas oficiales del Eid se confirman pocos días antes, así que toma como estimación cualquier fecha a más de unas semanas vista.</p>

<h2>Excel y Google Sheets: códigos de fin de semana</h2>
<p><code>DIAS.LAB</code> y <code>DIA.LAB</code> (en inglés, <code>NETWORKDAYS</code> y <code>WORKDAY</code>) siempre suponen un fin de semana de sábado y domingo. Para cualquier otro, usa las versiones <code>.INTL</code>, que aceptan un código de fin de semana o una cadena de siete caracteres:</p>
<div class="table-wrap"><table>
<caption>Argumento de fin de semana en DIAS.LAB.INTL y DIA.LAB.INTL</caption>
<thead><tr><th scope="col">Fin de semana</th><th scope="col">Código</th><th scope="col">Cadena (lun→dom)</th><th scope="col">Países</th></tr></thead>
<tbody>
<tr><td>Sábado y domingo</td><td class="num">1</td><td><code>"0000011"</code></td><td>La mayoría</td></tr>
<tr><td>Viernes y sábado</td><td class="num">7</td><td><code>"0000110"</code></td><td>${countryLink("SA", "es")}, ${countryLink("EG", "es")}, ${countryLink("IL", "es")}, ${countryLink("DZ", "es")}…</td></tr>
<tr><td>Solo viernes</td><td class="num">16</td><td><code>"0000100"</code></td><td>${countryLink("IR", "es")}</td></tr>
<tr><td>Viernes y domingo</td><td class="num">—</td><td><code>"0000101"</code></td><td>${countryLink("BN", "es")}</td></tr>
</tbody>
</table></div>
<p>En la cadena, cada posición es un día de lunes a domingo y el <code>1</code> significa «no laborable». Viernes y domingo no tiene código numérico, así que hay que escribirlo como cadena.</p>
<div class="formula">
<p><strong>Arabia Saudí: un día laborable después del jueves 25 de febrero de 2027 (Excel en español)</strong></p>
<pre><code>=DIA.LAB.INTL(FECHA(2027;2;25); 1; 7)          → domingo 28 de febrero de 2027
=DIAS.LAB.INTL(A2; B2; 7; Festivos!A:A)       → días laborables entre A2 y B2</code></pre>
</div>
<p>Tienes la sintaxis completa y ejemplos con listas de festivos en <a href="/es/blog/business-days-in-excel-and-google-sheets">días laborables en Excel y Google Sheets</a>.</p>

<h2>Checklist para plazos entre países</h2>
<ol class="steps">
  <li>Confirma el fin de semana del país donde se hace el trabajo o el pago.</li>
  <li>Añade los festivos nacionales y, en el Golfo, comprueba el anuncio oficial del Eid.</li>
  <li>Si intervienen dos países, calcula la fecha en ambos y quédate con la más tardía.</li>
  <li>Escribe la fecha final en el mensaje («domingo 28 de febrero»), no solo «el siguiente día laborable».</li>
</ol>
<p>La <a href="/es#calculator">calculadora</a> aplica automáticamente el fin de semana de cada país, y las páginas de país lo muestran junto a la lista de festivos, por ejemplo ${countryLink("SA", "es")} o ${countryLink("IL", "es")}.</p>
`,
  },
};
