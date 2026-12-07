import type { BlogPost } from "@/types/blog";
import { countryLink } from "@/lib/blog-data";

const jsSnippet = `function businessDaysBetween(start, end, holidays, weekend = [0, 6]) {
  const off = new Set(holidays);           // ["2026-11-11", "2026-11-26"]
  let count = 0;
  for (const d = new Date(start); d &lt;= end; d.setDate(d.getDate() + 1)) {
    const iso = d.toLocaleDateString("sv-SE"); // "YYYY-MM-DD" in local time
    if (!weekend.includes(d.getDay()) &amp;&amp; !off.has(iso)) count++;
  }
  return count;                            // both dates included
}

businessDaysBetween(new Date(2026, 10, 2), new Date(2026, 10, 27),
                    ["2026-11-11", "2026-11-26"]);   // 18`;

const pySnippet = `import numpy as np

# The end date is NOT included, so pass the day after the last day
np.busday_count("2026-11-02", "2026-11-28",
                holidays=["2026-11-11", "2026-11-26"])          # 18

# Friday–Saturday weekend: weekmask runs Monday→Sunday, 1 = working day
np.busday_count("2027-03-01", "2027-04-01", weekmask="1111001",
                holidays=["2027-03-09", "2027-03-10", "2027-03-11"])  # 20`;

export const post: BlogPost = {
  slug: "how-to-calculate-business-days-between-two-dates",
  title: {
    en: "How to Calculate Business Days Between Two Dates",
    es: "Cómo calcular días laborables entre dos fechas",
  },
  description: {
    en: "A step-by-step method to count business days between two dates, with worked examples for the US, Spain and Saudi Arabia, the inclusive vs exclusive question, and the equivalent formulas in Excel, JavaScript and Python.",
    es: "Método paso a paso para contar los días laborables entre dos fechas, con ejemplos resueltos para España, Estados Unidos y Arabia Saudí, la duda de si se incluyen los extremos y las fórmulas equivalentes en Excel, JavaScript y Python.",
  },
  publishedAt: "2025-07-15",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "business days between two dates",
    "calculate working days between dates",
    "días laborables entre dos fechas",
    "calcular días hábiles entre fechas",
    "networkdays manual calculation",
  ],
  category: { en: "Guides", es: "Guías" },
  related: [
    "business-days-in-excel-and-google-sheets",
    "business-days-in-2027",
    "business-days-calculator-guide",
  ],
  body: {
    en: `
<p>Counting the business days between two dates comes down to three questions: which days are the weekend, which holidays apply, and whether the first and last dates count. Answer those three and the calculation is mechanical. This guide walks through the manual method with real examples and then shows the same calculation in Excel, JavaScript and Python.</p>

<h2>First decide: are both dates included?</h2>
<p>This is the most common source of off-by-one errors. There are two conventions:</p>
<ul>
  <li><strong>Inclusive</strong>: both the start and the end date count if they are business days. This is what Excel's <code>NETWORKDAYS</code> does, and what you want for questions like "how many working days are there in November?".</li>
  <li><strong>Exclusive of the start</strong>: counting starts the day after. This is how deadlines are normally counted ("10 business days from notification"), how Excel's <code>WORKDAY</code> works, and how the <a href="/en#calculator">calculator</a> counts.</li>
</ul>
<p>When both dates are business days, the exclusive count is the inclusive count minus one.</p>

<h2>The manual method</h2>
<ol class="steps">
  <li><strong>Count the calendar days</strong> from the start to the end date, both included.</li>
  <li><strong>Split them into full weeks and remaining days.</strong> Each full week contains exactly five working days (with a two-day weekend).</li>
  <li><strong>Add the working days in the remaining days</strong>, checking which weekdays they are.</li>
  <li><strong>Subtract the public holidays that fall on working days</strong> within the range. Holidays on a weekend do not change anything, but observed or substitute days do.</li>
  <li><strong>Apply your convention:</strong> subtract one if the start date should not count.</li>
</ol>

<h2>Example 1: United States, 2 to 27 November 2026</h2>
<ol class="steps">
  <li>From Monday 2 to Friday 27 November there are 26 calendar days.</li>
  <li>That is 3 full weeks (21 days, 15 working days) plus 5 remaining days.</li>
  <li>The remaining days are Monday 23 to Friday 27: 5 working days. Total: 20.</li>
  <li>Two federal holidays fall on working days: Veterans Day (Wednesday 11 November) and Thanksgiving (Thursday 26 November). 20 − 2 = <strong>18</strong>.</li>
  <li>Excluding the start date: <strong>17</strong>.</li>
</ol>
<p><strong>Check it with the calculator:</strong> if the inclusive count is N and both ends are business days, adding N − 1 business days to the start must give the end date. In the ${countryLink("US", "en", "US calculator")}, Monday 2 November 2026 + 17 business days gives Friday 27 November.</p>

<h2>Example 2: Spain, December 2026</h2>
<ol class="steps">
  <li>December has 31 days: 4 full weeks (20 working days) plus 3 days.</li>
  <li>The 3 remaining days are Tuesday 29 to Thursday 31: 3 working days. Total: 23.</li>
  <li>National holidays on working days: Immaculate Conception (Tuesday 8) and Christmas (Friday 25). Constitution Day, 6 December, is a Sunday. 23 − 2 = <strong>21</strong>.</li>
</ol>
<p>In autonomous communities that moved Constitution Day to Monday 7 December, the answer is 20. National calendars are a starting point; see the ${countryLink("ES", "en", "Spain page")} for the regional picture.</p>

<h2>Example 3: Saudi Arabia, March 2027 (Friday–Saturday weekend)</h2>
<p>With a Friday–Saturday weekend, the working days are Sunday to Thursday. March 2027 has 23 of them. Eid al-Fitr is expected to fall on 9–11 March (Tuesday to Thursday), so the count is 23 − 3 = <strong>20</strong>. Because Eid follows the lunar calendar, confirm the official dates closer to the time. More in <a href="/en/blog/friday-saturday-weekend-countries">countries with a Friday–Saturday weekend</a>.</p>

<h2>The same calculation in Excel, JavaScript and Python</h2>
<h3>Excel and Google Sheets</h3>
<pre><code>=NETWORKDAYS(DATE(2026,11,2), DATE(2026,11,27), Holidays!$A$2:$A$30)   → 18
=NETWORKDAYS.INTL(DATE(2027,3,1), DATE(2027,3,31), 7, Holidays!$A$2:$A$30)   → 20 (Saudi Arabia)</code></pre>
<p>Full explanation, including weekend codes, in <a href="/en/blog/business-days-in-excel-and-google-sheets">business days in Excel and Google Sheets</a>.</p>

<h3>JavaScript</h3>
<pre><code>${jsSnippet}</code></pre>
<p>Compare dates as local calendar dates ("YYYY-MM-DD"), not as UTC timestamps. Converting through UTC can shift a holiday by one day depending on where the code runs.</p>

<h3>Python</h3>
<pre><code>${pySnippet}</code></pre>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Mixing conventions.</strong> A report that counts inclusively and a contract that counts from the day after will disagree by one day.</li>
  <li><strong>Subtracting holidays that fall on a weekend.</strong> They are already excluded as weekend days.</li>
  <li><strong>Forgetting observed days.</strong> In the US and the UK, a weekend holiday moves to a weekday, which must be subtracted.</li>
  <li><strong>Using the wrong calendar.</strong> For work done in another country, use that country's weekend and holidays.</li>
  <li><strong>Ignoring regional holidays.</strong> National calendars do not include them.</li>
</ul>

<h2>Monthly and yearly totals</h2>
<p>If what you need is the number of business days in each month, there is no need to calculate it by hand: each country page shows them for the current and next year, and <a href="/en/blog/business-days-in-2027">business days in 2027</a> compares fourteen countries month by month.</p>
`,
    es: `
<p>Contar los días laborables entre dos fechas se reduce a tres preguntas: qué días son fin de semana, qué festivos se aplican y si la primera y la última fecha cuentan. Respondidas esas tres, el cálculo es mecánico. Esta guía explica el método manual con ejemplos reales y después muestra el mismo cálculo en Excel, JavaScript y Python.</p>

<h2>Primero decide: ¿se incluyen las dos fechas?</h2>
<p>Es la fuente más habitual de errores de un día. Hay dos convenciones:</p>
<ul>
  <li><strong>Inclusiva</strong>: la fecha inicial y la final cuentan si son laborables. Es lo que hace <code>DIAS.LAB</code> en Excel y lo que buscas en preguntas como «¿cuántos días laborables tiene noviembre?».</li>
  <li><strong>Sin contar el inicio</strong>: el cómputo empieza al día siguiente. Así se cuentan normalmente los plazos («10 días hábiles desde la notificación»), así funciona <code>DIA.LAB</code> en Excel y así cuenta la <a href="/es#calculator">calculadora</a>.</li>
</ul>
<p>Cuando las dos fechas son laborables, el resultado sin contar el inicio es el inclusivo menos uno.</p>

<h2>El método manual</h2>
<ol class="steps">
  <li><strong>Cuenta los días naturales</strong> entre la fecha inicial y la final, ambas incluidas.</li>
  <li><strong>Sepáralos en semanas completas y días sueltos.</strong> Cada semana completa tiene exactamente cinco días laborables (con un fin de semana de dos días).</li>
  <li><strong>Suma los días laborables de los días sueltos</strong>, comprobando qué día de la semana es cada uno.</li>
  <li><strong>Resta los festivos que caen en día laborable</strong> dentro del intervalo. Los que caen en fin de semana no cambian nada; los días trasladados u observados, sí.</li>
  <li><strong>Aplica tu convención:</strong> resta uno si la fecha inicial no debe contar.</li>
</ol>

<h2>Ejemplo 1: España, diciembre de 2026</h2>
<ol class="steps">
  <li>Diciembre tiene 31 días: 4 semanas completas (20 días laborables) y 3 días sueltos.</li>
  <li>Los 3 días sueltos son del martes 29 al jueves 31: 3 laborables. Total: 23.</li>
  <li>Festivos nacionales en día laborable: la Inmaculada Concepción (martes 8) y Navidad (viernes 25). El Día de la Constitución, el 6, cae en domingo. 23 − 2 = <strong>21</strong>.</li>
</ol>
<p>En las comunidades autónomas que trasladaron el Día de la Constitución al lunes 7 de diciembre, la respuesta es 20. El calendario nacional es el punto de partida; en la ${countryLink("ES", "es", "página de España")} tienes el detalle regional.</p>

<h2>Ejemplo 2: Estados Unidos, del 2 al 27 de noviembre de 2026</h2>
<ol class="steps">
  <li>Del lunes 2 al viernes 27 de noviembre hay 26 días naturales.</li>
  <li>Son 3 semanas completas (21 días, 15 laborables) y 5 días sueltos.</li>
  <li>Los días sueltos van del lunes 23 al viernes 27: 5 laborables. Total: 20.</li>
  <li>Dos festivos federales caen en día laborable: el Día de los Veteranos (miércoles 11) y Acción de Gracias (jueves 26). 20 − 2 = <strong>18</strong>.</li>
  <li>Sin contar la fecha inicial: <strong>17</strong>.</li>
</ol>
<p><strong>Compruébalo con la calculadora:</strong> si el resultado inclusivo es N y los dos extremos son laborables, al sumar N − 1 días laborables a la fecha inicial debes llegar a la final. En la ${countryLink("US", "es", "calculadora de Estados Unidos")}, el lunes 2 de noviembre de 2026 + 17 días laborables da el viernes 27 de noviembre.</p>

<h2>Ejemplo 3: Arabia Saudí, marzo de 2027 (fin de semana de viernes y sábado)</h2>
<p>Con fin de semana de viernes y sábado, los días laborables van de domingo a jueves. Marzo de 2027 tiene 23. Se espera que el Eid al-Fitr caiga del 9 al 11 de marzo (de martes a jueves), así que el resultado es 23 − 3 = <strong>20</strong>. Como el Eid sigue el calendario lunar, confirma las fechas oficiales cuando se acerquen. Más en <a href="/es/blog/friday-saturday-weekend-countries">países con fin de semana de viernes y sábado</a>.</p>

<h2>El mismo cálculo en Excel, JavaScript y Python</h2>
<h3>Excel y Google Sheets</h3>
<pre><code>=DIAS.LAB(FECHA(2026;12;1); FECHA(2026;12;31); Festivos!$A$2:$A$30)   → 21 (España)
=DIAS.LAB.INTL(FECHA(2027;3;1); FECHA(2027;3;31); 7; Festivos!$A$2:$A$30)   → 20 (Arabia Saudí)</code></pre>
<p>En Google Sheets, con los nombres en inglés: <code>NETWORKDAYS</code> y <code>NETWORKDAYS.INTL</code>. Tienes la explicación completa, con los códigos de fin de semana, en <a href="/es/blog/business-days-in-excel-and-google-sheets">días laborables en Excel y Google Sheets</a>.</p>

<h3>JavaScript</h3>
<pre><code>${jsSnippet}</code></pre>
<p>Compara las fechas como fechas de calendario locales («AAAA-MM-DD»), no como marcas de tiempo UTC. Convertir a UTC puede desplazar un festivo un día según dónde se ejecute el código.</p>

<h3>Python</h3>
<pre><code>${pySnippet}</code></pre>

<h2>Errores habituales</h2>
<ul>
  <li><strong>Mezclar convenciones.</strong> Un informe que cuenta de forma inclusiva y un contrato que cuenta desde el día siguiente discreparán en un día.</li>
  <li><strong>Restar festivos que caen en fin de semana.</strong> Ya están excluidos como fin de semana.</li>
  <li><strong>Olvidar los días trasladados.</strong> En Estados Unidos y Reino Unido, un festivo en fin de semana pasa a un día laborable, que sí hay que restar.</li>
  <li><strong>Usar el calendario equivocado.</strong> Para trabajo hecho en otro país, usa su fin de semana y sus festivos.</li>
  <li><strong>Olvidar los festivos autonómicos y locales.</strong> Los calendarios nacionales no los incluyen.</li>
</ul>

<h2>Totales mensuales y anuales</h2>
<p>Si lo que necesitas es el número de días laborables de cada mes, no hace falta calcularlo a mano: cada página de país los muestra para el año en curso y el siguiente, y <a href="/es/blog/business-days-in-2027">días laborables en 2027</a> compara catorce países mes a mes.</p>
`,
  },
};
