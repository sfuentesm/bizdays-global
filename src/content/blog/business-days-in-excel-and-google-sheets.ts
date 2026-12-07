import type { BlogPost } from "@/types/blog";
import { countryLink } from "@/lib/blog-data";

const weekendCodes = (locale: "en" | "es") => {
  const rows: Array<[string, string, string]> = [
    ["1", "Saturday, Sunday", "sábado y domingo"],
    ["2", "Sunday, Monday", "domingo y lunes"],
    ["3", "Monday, Tuesday", "lunes y martes"],
    ["4", "Tuesday, Wednesday", "martes y miércoles"],
    ["5", "Wednesday, Thursday", "miércoles y jueves"],
    ["6", "Thursday, Friday", "jueves y viernes"],
    ["7", "Friday, Saturday", "viernes y sábado"],
    ["11", "Sunday only", "solo domingo"],
    ["12", "Monday only", "solo lunes"],
    ["13", "Tuesday only", "solo martes"],
    ["14", "Wednesday only", "solo miércoles"],
    ["15", "Thursday only", "solo jueves"],
    ["16", "Friday only", "solo viernes"],
    ["17", "Saturday only", "solo sábado"],
  ];
  const body = rows
    .map(
      ([code, en, es]) =>
        `<tr><td class="num">${code}</td><td>${locale === "es" ? es : en}</td></tr>`
    )
    .join("");
  return `<div class="table-wrap"><table>
<caption>${locale === "es" ? "Códigos de fin de semana (.INTL)" : "Weekend codes (.INTL functions)"}</caption>
<thead><tr><th scope="col" class="num">${locale === "es" ? "Código" : "Code"}</th><th scope="col">${
    locale === "es" ? "Días no laborables" : "Non-working days"
  }</th></tr></thead>
<tbody>${body}</tbody>
</table></div>`;
};

export const post: BlogPost = {
  slug: "business-days-in-excel-and-google-sheets",
  title: {
    en: "Business Days in Excel & Google Sheets (With Holidays)",
    es: "Días laborables en Excel y Google Sheets (con festivos)",
  },
  description: {
    en: "NETWORKDAYS, WORKDAY and their .INTL versions explained with tested examples: count business days between dates, add or subtract them, use a holiday list, custom weekends and business days per month.",
    es: "DIAS.LAB, DIA.LAB y sus versiones .INTL explicadas con ejemplos comprobados: contar días laborables entre fechas, sumarlos o restarlos, usar una lista de festivos, fines de semana distintos y días laborables por mes.",
  },
  publishedAt: "2026-04-13",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "networkdays excel",
    "workday excel holidays",
    "networkdays.intl weekend codes",
    "dias.lab excel",
    "dia.lab festivos",
    "días laborables excel google sheets",
  ],
  category: { en: "Guides", es: "Guías" },
  related: [
    "how-to-calculate-business-days-between-two-dates",
    "friday-saturday-weekend-countries",
    "business-days-in-2027",
  ],
  body: {
    en: `
<p>Excel and Google Sheets have four functions that cover almost every business-day calculation. Two of them count business days between dates, two of them add or subtract business days, and the <code>.INTL</code> versions let you change the weekend. This guide shows each one with an example whose result has been checked against the <a href="/en#calculator">BizDays Global calculator</a>.</p>

<div class="table-wrap"><table>
<caption>The four functions</caption>
<thead><tr><th scope="col">Function</th><th scope="col">What it returns</th><th scope="col">Weekend</th></tr></thead>
<tbody>
<tr><td><code>NETWORKDAYS(start, end, [holidays])</code></td><td>Business days between two dates, both included</td><td>Saturday–Sunday</td></tr>
<tr><td><code>WORKDAY(start, days, [holidays])</code></td><td>The date N business days after (or before) a date</td><td>Saturday–Sunday</td></tr>
<tr><td><code>NETWORKDAYS.INTL(start, end, [weekend], [holidays])</code></td><td>Same as NETWORKDAYS</td><td>Any</td></tr>
<tr><td><code>WORKDAY.INTL(start, days, [weekend], [holidays])</code></td><td>Same as WORKDAY</td><td>Any</td></tr>
</tbody>
</table></div>
<p>The four work the same way in Excel (2010 or later, Microsoft 365 and Excel for the web) and in Google Sheets.</p>

<h2>Step 1: set up a holiday list</h2>
<p>Every function accepts an optional list of holidays. Without it, they only skip weekends, which is rarely what you want.</p>
<ol class="steps">
  <li>Create a sheet called <code>Holidays</code> and put one date per row in column A, as real dates (not text).</li>
  <li>Take the dates from the country's official calendar. The country pages list them for the current and next year, for example ${countryLink("US", "en")} or ${countryLink("GB", "en")}.</li>
  <li>Include observed or substitute days, which are the actual days off: for the US in 2026, Friday 3 July rather than Saturday 4 July.</li>
  <li>Refer to the list with an absolute reference (<code>Holidays!$A$2:$A$30</code>) or a named range, so it does not shift when you copy the formula down.</li>
</ol>

<h2>Step 2: count business days between two dates</h2>
<div class="formula">
<p><strong>US, 2 to 27 November 2026</strong>, with Veterans Day (11 November) and Thanksgiving (26 November) in the holiday list:</p>
<pre><code>=NETWORKDAYS(DATE(2026,11,2), DATE(2026,11,27), Holidays!$A$2:$A$30)   → 18</code></pre>
</div>
<p>The range has 20 weekdays; two of them are holidays, so the result is 18. <strong>NETWORKDAYS counts both the start and the end date</strong> if they are business days. If you want "business days after the start date", which is how a deadline is usually counted, subtract one: <code>=NETWORKDAYS(A2, B2, Holidays!$A$2:$A$30) - 1</code> gives 17.</p>
<p>If the start date is later than the end date, the result is negative.</p>

<h2>Step 3: add or subtract business days</h2>
<div class="formula">
<p><strong>US, 3 business days after Monday 23 November 2026:</strong></p>
<pre><code>=WORKDAY(DATE(2026,11,23), 3, Holidays!$A$2:$A$30)   → Friday 27 November 2026</code></pre>
</div>
<p>WORKDAY does not count the start date: Tuesday 24 is day 1, Wednesday 25 is day 2, Thursday 26 is Thanksgiving, so day 3 is Friday 27. This matches the calculator.</p>
<p>Use a negative number to go back: <code>=WORKDAY(A2, -5, Holidays!$A$2:$A$30)</code> returns the date five business days before A2.</p>
<div class="callout">
  <p class="callout-title">If you see a number like 46353</p>
  <p>WORKDAY returns a date serial number. Format the cell as a date (Format Cells → Date) to read it.</p>
</div>

<h2>Step 4: other weekends with .INTL</h2>
<p>For countries that do not rest on Saturday and Sunday, use the <code>.INTL</code> versions with a weekend code:</p>
${weekendCodes("en")}
<p>You can also pass a seven-character string from Monday to Sunday, where <code>1</code> means non-working: <code>"0000110"</code> is Friday–Saturday, and <code>"0000101"</code> is Friday and Sunday (Brunei), which has no numeric code.</p>
<div class="formula">
<p><strong>Saudi Arabia (Friday–Saturday weekend), one business day after Thursday 25 February 2027:</strong></p>
<pre><code>=WORKDAY.INTL(DATE(2027,2,25), 1, 7)   → Sunday 28 February 2027</code></pre>
</div>
<p>More context in <a href="/en/blog/friday-saturday-weekend-countries">countries with a Friday–Saturday weekend</a>.</p>

<h2>Useful formulas</h2>
<h3>Business days in a month</h3>
<pre><code>=NETWORKDAYS(DATE(2027,3,1), EOMONTH(DATE(2027,3,1),0), Holidays!$A$2:$A$30)</code></pre>
<p>With Spain's national holidays this returns 22 for March 2027 (23 weekdays minus Good Friday). The monthly tables in <a href="/en/blog/business-days-in-2027">business days in 2027</a> were computed the same way.</p>

<h3>Is a date a business day?</h3>
<pre><code>=NETWORKDAYS(A2, A2, Holidays!$A$2:$A$30) = 1</code></pre>

<h3>Move a date to the next business day if it is not one</h3>
<pre><code>=WORKDAY(A2 - 1, 1, Holidays!$A$2:$A$30)</code></pre>
<p>If A2 is already a business day, it returns A2; otherwise it returns the next one. Useful for due dates that fall on a weekend.</p>

<h2>Google Sheets</h2>
<ul>
  <li>The function names are the same: <code>NETWORKDAYS</code>, <code>WORKDAY</code>, <code>NETWORKDAYS.INTL</code>, <code>WORKDAY.INTL</code>.</li>
  <li>The argument separator depends on the spreadsheet's locale (File → Settings). With a US or UK locale it is a comma; with locales that use a decimal comma, such as Spain, it is a semicolon.</li>
  <li>A holiday list on another tab is referenced the same way: <code>Holidays!$A$2:$A$30</code>.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Dates stored as text.</strong> If a date is left-aligned in the cell, it is probably text; the functions will return an error or ignore it.</li>
  <li><strong>Relative references to the holiday list.</strong> Copying the formula down shifts the range and silently drops holidays. Use <code>$</code> or a named range.</li>
  <li><strong>Forgetting observed days.</strong> In the US and the UK the day off is the observed date, not the calendar date.</li>
  <li><strong>Mixing inclusive and exclusive counts.</strong> NETWORKDAYS includes the start date; WORKDAY and most deadline rules do not.</li>
  <li><strong>Using last year's holidays.</strong> Movable holidays such as Easter or Thanksgiving change every year.</li>
</ul>

<h2>Spreadsheet or calculator?</h2>
<p>For hundreds of rows, a spreadsheet is the right tool. For a single date, or to double-check a few rows of the spreadsheet, the <a href="/en#calculator">calculator</a> is faster and shows which holidays it skipped. If you want to understand the manual method behind these functions, see <a href="/en/blog/how-to-calculate-business-days-between-two-dates">how to calculate business days between two dates</a>.</p>
`,
    es: `
<p>Excel y Google Sheets tienen cuatro funciones que cubren casi cualquier cálculo de días laborables. Dos cuentan días laborables entre fechas, dos suman o restan días laborables, y las versiones <code>.INTL</code> permiten cambiar el fin de semana. Esta guía explica cada una con un ejemplo cuyo resultado se ha comprobado con la <a href="/es#calculator">calculadora de BizDays Global</a>.</p>

<p>En Excel en español las funciones tienen nombre propio y los argumentos se separan con punto y coma; en Google Sheets se usan los nombres en inglés. La tabla recoge las dos versiones:</p>

<div class="table-wrap"><table>
<caption>Las cuatro funciones</caption>
<thead><tr><th scope="col">Excel en español</th><th scope="col">Nombre en inglés (Google Sheets)</th><th scope="col">Qué devuelve</th><th scope="col">Fin de semana</th></tr></thead>
<tbody>
<tr><td><code>DIAS.LAB</code></td><td><code>NETWORKDAYS</code></td><td>Días laborables entre dos fechas, ambas incluidas</td><td>Sábado y domingo</td></tr>
<tr><td><code>DIA.LAB</code></td><td><code>WORKDAY</code></td><td>La fecha que cae N días laborables después (o antes)</td><td>Sábado y domingo</td></tr>
<tr><td><code>DIAS.LAB.INTL</code></td><td><code>NETWORKDAYS.INTL</code></td><td>Igual que DIAS.LAB</td><td>Cualquiera</td></tr>
<tr><td><code>DIA.LAB.INTL</code></td><td><code>WORKDAY.INTL</code></td><td>Igual que DIA.LAB</td><td>Cualquiera</td></tr>
</tbody>
</table></div>
<p>Las sintaxis son <code>DIAS.LAB(fecha_inicial; fecha_final; [festivos])</code>, <code>DIA.LAB(fecha_inicial; días; [festivos])</code> y, en las versiones .INTL, un argumento <code>[fin_de_semana]</code> antes de los festivos. Funcionan igual en Excel 2010 o posterior, Microsoft 365, Excel para la web y Google Sheets.</p>

<h2>Paso 1: prepara una lista de festivos</h2>
<p>Todas las funciones aceptan una lista opcional de festivos. Sin ella solo se saltan los fines de semana, que casi nunca es lo que necesitas.</p>
<ol class="steps">
  <li>Crea una hoja llamada <code>Festivos</code> y escribe una fecha por fila en la columna A, como fecha real (no como texto).</li>
  <li>Toma las fechas del calendario oficial del país. Las páginas de país las recogen para el año en curso y el siguiente, por ejemplo ${countryLink("ES", "es")} o ${countryLink("MX", "es")}.</li>
  <li>Añade los festivos autonómicos y locales que te afecten: en España no están en el calendario nacional y cambian según la comunidad.</li>
  <li>Haz referencia a la lista con una referencia absoluta (<code>Festivos!$A$2:$A$30</code>) o un rango con nombre, para que no se desplace al copiar la fórmula hacia abajo.</li>
</ol>

<h2>Paso 2: contar días laborables entre dos fechas</h2>
<div class="formula">
<p><strong>España, del 1 al 31 de diciembre de 2026</strong>, con la Inmaculada (8 de diciembre) y Navidad (25 de diciembre) en la lista de festivos:</p>
<pre><code>=DIAS.LAB(FECHA(2026;12;1); FECHA(2026;12;31); Festivos!$A$2:$A$30)   → 21</code></pre>
</div>
<p>El mes tiene 23 días de lunes a viernes; dos son festivos, así que el resultado es 21. (El 6 de diciembre de 2026 cae en domingo y no resta nada a nivel nacional.) <strong>DIAS.LAB cuenta la fecha inicial y la final</strong> si son laborables. Si quieres los «días laborables después de la fecha de inicio», que es como suele contarse un plazo, resta uno: <code>=DIAS.LAB(A2; B2; Festivos!$A$2:$A$30) - 1</code>.</p>
<p>Si la fecha inicial es posterior a la final, el resultado es negativo.</p>

<h2>Paso 3: sumar o restar días laborables</h2>
<div class="formula">
<p><strong>España, 30 días laborables después del martes 1 de diciembre de 2026:</strong></p>
<pre><code>=DIA.LAB(FECHA(2026;12;1); 30; Festivos!$A$2:$A$30)   → lunes 18 de enero de 2027</code></pre>
</div>
<p>DIA.LAB no cuenta la fecha de inicio. Por el camino se salta el 8 y el 25 de diciembre, el 1 y el 6 de enero, y siete fines de semana. Es el mismo resultado que da la calculadora.</p>
<p>Con un número negativo, cuenta hacia atrás: <code>=DIA.LAB(A2; -5; Festivos!$A$2:$A$30)</code> devuelve la fecha cinco días laborables antes de A2.</p>
<div class="callout">
  <p class="callout-title">Si ves un número como 46405</p>
  <p>DIA.LAB devuelve un número de serie de fecha. Da formato de fecha a la celda (Formato de celdas → Fecha) para leerlo.</p>
</div>

<h2>Paso 4: otros fines de semana con .INTL</h2>
<p>Para países que no descansan sábado y domingo, usa las versiones <code>.INTL</code> con un código de fin de semana:</p>
${weekendCodes("es")}
<p>También puedes indicar una cadena de siete caracteres de lunes a domingo, donde <code>1</code> significa no laborable: <code>"0000110"</code> es viernes y sábado, y <code>"0000101"</code> es viernes y domingo (Brunéi), que no tiene código numérico.</p>
<div class="formula">
<p><strong>Arabia Saudí (fin de semana de viernes y sábado), un día laborable después del jueves 25 de febrero de 2027:</strong></p>
<pre><code>=DIA.LAB.INTL(FECHA(2027;2;25); 1; 7)   → domingo 28 de febrero de 2027</code></pre>
</div>
<p>Más contexto en <a href="/es/blog/friday-saturday-weekend-countries">países con fin de semana de viernes y sábado</a>.</p>

<h2>Fórmulas útiles</h2>
<h3>Días laborables de un mes</h3>
<pre><code>=DIAS.LAB(FECHA(2027;3;1); FIN.MES(FECHA(2027;3;1);0); Festivos!$A$2:$A$30)</code></pre>
<p>Con los festivos nacionales de España devuelve 22 para marzo de 2027 (23 días de lunes a viernes menos el Viernes Santo). Las tablas mensuales de <a href="/es/blog/business-days-in-2027">días laborables en 2027</a> se calcularon de la misma forma.</p>

<h3>¿Es laborable una fecha?</h3>
<pre><code>=DIAS.LAB(A2; A2; Festivos!$A$2:$A$30) = 1</code></pre>

<h3>Pasar una fecha al siguiente día laborable si no lo es</h3>
<pre><code>=DIA.LAB(A2 - 1; 1; Festivos!$A$2:$A$30)</code></pre>
<p>Si A2 ya es laborable, devuelve A2; si no, el siguiente laborable. Útil para vencimientos que caen en fin de semana.</p>

<h2>Google Sheets</h2>
<ul>
  <li>Usa los nombres en inglés: <code>NETWORKDAYS</code>, <code>WORKDAY</code>, <code>NETWORKDAYS.INTL</code>, <code>WORKDAY.INTL</code>, y <code>DATE</code> y <code>EOMONTH</code> para fechas y fin de mes.</li>
  <li>El separador de argumentos depende de la configuración regional de la hoja (Archivo → Configuración). Con configuración de España es el punto y coma: <code>=NETWORKDAYS(DATE(2026;12;1); DATE(2026;12;31); Festivos!$A$2:$A$30)</code>.</li>
  <li>Una lista de festivos en otra pestaña se referencia igual: <code>Festivos!$A$2:$A$30</code>.</li>
</ul>

<h2>Errores habituales</h2>
<ul>
  <li><strong>Fechas guardadas como texto.</strong> Si una fecha aparece alineada a la izquierda, probablemente es texto; la función dará error o no la tendrá en cuenta.</li>
  <li><strong>Referencias relativas a la lista de festivos.</strong> Al copiar la fórmula hacia abajo el rango se desplaza y se pierden festivos sin avisar. Usa <code>$</code> o un rango con nombre.</li>
  <li><strong>Olvidar los festivos autonómicos y locales.</strong> En España suponen varios días al año que no están en el calendario nacional, entre ellos los dos festivos locales de cada municipio.</li>
  <li><strong>Mezclar conteo inclusivo y exclusivo.</strong> DIAS.LAB incluye la fecha inicial; DIA.LAB y la mayoría de plazos, no.</li>
  <li><strong>Usar los festivos del año anterior.</strong> Los festivos móviles, como la Semana Santa, cambian cada año.</li>
</ul>

<h2>¿Hoja de cálculo o calculadora?</h2>
<p>Para cientos de filas, la hoja de cálculo es la herramienta adecuada. Para una fecha suelta, o para comprobar algunas filas de la hoja, la <a href="/es#calculator">calculadora</a> es más rápida y muestra qué festivos se ha saltado. Si quieres entender el método manual que hay detrás de estas funciones, lee <a href="/es/blog/how-to-calculate-business-days-between-two-dates">cómo calcular días laborables entre dos fechas</a>.</p>
`,
  },
};
