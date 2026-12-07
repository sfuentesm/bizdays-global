import type { BlogPost } from "@/types/blog";
import { countryLinks, workedExamplesTable } from "@/lib/blog-data";

const testCases = [
  { country: "US", start: "2026-11-23", days: 3 },
  { country: "US", start: "2026-07-02", days: 1 },
  { country: "GB", start: "2027-12-22", days: 5 },
  { country: "DE", start: "2027-03-25", days: 1 },
  { country: "SA", start: "2027-02-25", days: 1 },
  { country: "ES", start: "2026-12-24", days: 5 },
];

export const post: BlogPost = {
  slug: "business-days-calculator-guide",
  title: {
    en: "Business Days Calculator: How to Choose a Reliable Tool",
    es: "Calculadora de días laborables: cómo elegir una herramienta fiable",
  },
  description: {
    en: "What a reliable business days calculator must get right (holidays, observed days, weekends, how the start date is counted) and six test cases you can use to check any tool in two minutes.",
    es: "Qué debe hacer bien una calculadora de días laborables (festivos, días trasladados, fines de semana, cómo cuenta la fecha de inicio) y seis casos de prueba para comprobar cualquier herramienta en dos minutos.",
  },
  publishedAt: "2026-06-08",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "business days calculator",
    "calculadora de días laborables",
    "working days calculator",
    "how to choose business days calculator",
    "días hábiles calculadora",
  ],
  category: { en: "Guides", es: "Guías" },
  related: [
    "how-to-calculate-business-days-between-two-dates",
    "business-days-in-excel-and-google-sheets",
    "friday-saturday-weekend-countries",
  ],
  body: {
    en: `
<p>Adding "10 business days" to a date looks trivial until a holiday, a substitute day or a different weekend gets in the way. Most errors are not dramatic: the result is one day early or one day late. That is exactly why they go unnoticed until a delivery, a payment or a filing misses its date.</p>

<p>This guide lists what a business days calculator has to get right and gives you six test cases with known answers, so you can check any tool, including this one, before you rely on it.</p>

<h2>What a reliable calculator must get right</h2>
<h3>1. The country's public holidays, including observed days</h3>
<p>A calculator should use the holiday calendar of the country you select, and it should know the rules for holidays that fall on a weekend. In the United States and the United Kingdom, such a holiday moves to a nearby weekday (Independence Day 2026 is a Saturday, so the federal holiday is Friday 3 July). In Spain or Germany, national holidays do not move. A tool that ignores observed days will be wrong several times a year in the US and the UK.</p>

<h3>2. The country's weekend</h3>
<p>Saturday–Sunday is not universal. Saudi Arabia, Egypt or Israel rest on Friday and Saturday, Iran on Friday, Brunei on Friday and Sunday. A calculator that applies Monday-to-Friday everywhere will be off by one or two days every week for those countries. See <a href="/en/blog/friday-saturday-weekend-countries">countries with a Friday–Saturday weekend</a>.</p>

<h3>3. A clear rule for the start date</h3>
<p>Does "5 business days from Monday" end on Friday or on the following Monday? The usual convention, and the one Excel's <code>WORKDAY</code> uses, is that the start date is not counted: day 1 is the next business day, so the answer is the following Monday. Whatever the tool does, it should say so.</p>

<h3>4. Counting backwards</h3>
<p>Many real questions run backwards: "the goods must arrive on 4 January, when is the last day to ship?" A good calculator accepts negative numbers and applies the same holiday and weekend rules.</p>

<h3>5. A visible breakdown</h3>
<p>A date on its own is hard to trust. The result should show which weekends and which holidays were skipped, so you can check it at a glance and explain it to a client or colleague.</p>

<h3>6. Calendar dates, not timestamps</h3>
<p>Holidays are calendar dates. A tool that converts dates through time zones can shift a holiday by one day: 26 November at midnight in Madrid is still 25 November in New York. We found and fixed exactly this problem in BizDays Global in December 2026; the test cases below are now part of its automated tests.</p>

<h3>7. A named data source</h3>
<p>Holidays change: countries add new ones (Italy restored 4 October as a national holiday from 2026) and move others. The tool should say where its data comes from and when it was last updated. BizDays Global uses the open-source date-holidays library and lists the version on the <a href="/en/about">About page</a>.</p>

<h2>Six test cases to check any calculator</h2>
<p>Enter these in the tool you want to evaluate. Each one exercises a different rule: a moving holiday, an observed day, substitute days, Easter, a Friday–Saturday weekend and the Christmas period.</p>
${workedExamplesTable(testCases, "en", "Test cases and the expected results")}
<ul>
  <li><strong>US, Thanksgiving:</strong> Thursday 26 November must be skipped.</li>
  <li><strong>US, Independence Day:</strong> 4 July 2026 is a Saturday, so Friday 3 July is the observed holiday.</li>
  <li><strong>UK, Christmas 2027:</strong> Christmas and Boxing Day fall on a weekend, so 27 and 28 December are substitute bank holidays.</li>
  <li><strong>Germany, Easter:</strong> one business day after Thursday 25 March 2027 is Tuesday 30 March.</li>
  <li><strong>Saudi Arabia:</strong> one business day after a Thursday is Sunday.</li>
  <li><strong>Spain, Christmas:</strong> 25 December and 1 January are skipped; 6 January falls after the result.</li>
</ul>

<h2>How the BizDays Global calculator works</h2>
<ol class="steps">
  <li><strong>Choose the country.</strong> The calculator loads its national holidays and its weekend.</li>
  <li><strong>Choose the start date.</strong> It is not counted; counting begins on the next business day.</li>
  <li><strong>Enter the number of business days.</strong> Use a negative number to count backwards.</li>
  <li><strong>Optional: count Saturdays as working days</strong>, for operations that work six days a week.</li>
  <li><strong>Read the breakdown.</strong> The result shows how many weekend days were skipped and lists every holiday skipped, by name.</li>
</ol>
<p>Each country also has its own page with the holiday list, business days per month and official sources, for example ${countryLinks(["ES", "US", "GB", "MX", "DE"], "en")}.</p>

<h2>Calculator or spreadsheet?</h2>
<p>Use a calculator for one-off dates, client conversations and quick checks. Use a spreadsheet when you need to process many dates at once, such as a list of orders or invoices. In that case, <a href="/en/blog/business-days-in-excel-and-google-sheets">NETWORKDAYS and WORKDAY with a holiday list</a> do the job, and a calculator is still useful to validate a few rows.</p>

<h2>Limits to keep in mind</h2>
<ul>
  <li><strong>Regional holidays</strong> (a Spanish autonomous community, a German state, a US state) are not included in a national calculation.</li>
  <li><strong>Company calendars</strong>, such as shutdowns or bridge days, depend on each organisation.</li>
  <li><strong>Banking days</strong> can differ from public holidays: see <a href="/en/blog/bank-business-days-payments">bank business days</a>.</li>
  <li><strong>Lunar-calendar holidays</strong>, such as Eid, are estimates until officially announced.</li>
</ul>

<h2>Quick checklist</h2>
<ul>
  <li>Does it use the right country, with observed or substitute days?</li>
  <li>Does it use that country's weekend?</li>
  <li>Does it say whether the start date counts?</li>
  <li>Does it list the holidays it skipped?</li>
  <li>Does it name its data source and update date?</li>
  <li>Does it pass the six test cases above?</li>
</ul>
`,
    es: `
<p>Sumar «10 días laborables» a una fecha parece trivial hasta que se cruza un festivo, un día trasladado o un fin de semana distinto. La mayoría de errores no son llamativos: el resultado sale un día antes o un día después. Precisamente por eso pasan desapercibidos hasta que una entrega, un pago o un trámite se sale de plazo.</p>

<p>Esta guía resume lo que una calculadora de días laborables tiene que hacer bien y te da seis casos de prueba con respuesta conocida, para que puedas comprobar cualquier herramienta, incluida esta, antes de fiarte de ella.</p>

<h2>Qué tiene que hacer bien una calculadora</h2>
<h3>1. Los festivos del país, incluidos los trasladados</h3>
<p>Debe usar el calendario de festivos del país elegido y conocer qué pasa cuando un festivo cae en fin de semana. En Estados Unidos y Reino Unido se traslada a un día laborable cercano (el Día de la Independencia de 2026 cae en sábado, así que el festivo federal es el viernes 3 de julio). En España o Alemania, los festivos nacionales no se mueven. Una herramienta que ignore los días trasladados fallará varias veces al año en EE. UU. y Reino Unido.</p>

<h3>2. El fin de semana del país</h3>
<p>Sábado y domingo no es universal. Arabia Saudí, Egipto o Israel descansan viernes y sábado; Irán, el viernes; Brunéi, viernes y domingo. Una calculadora que aplique de lunes a viernes en todas partes se equivocará en uno o dos días cada semana en esos países. Lo explicamos en <a href="/es/blog/friday-saturday-weekend-countries">países con fin de semana de viernes y sábado</a>.</p>

<h3>3. Una regla clara para la fecha de inicio</h3>
<p>¿«5 días laborables desde el lunes» acaba el viernes o el lunes siguiente? La convención habitual, y la que usa la función <code>DIA.LAB</code> de Excel, es no contar la fecha de inicio: el día 1 es el siguiente día laborable, así que la respuesta es el lunes siguiente. Haga lo que haga la herramienta, debería indicarlo.</p>

<h3>4. Contar hacia atrás</h3>
<p>Muchas preguntas reales van al revés: «la mercancía tiene que llegar el 4 de enero, ¿cuál es el último día para enviarla?». Una buena calculadora admite números negativos y aplica las mismas reglas de festivos y fines de semana.</p>

<h3>5. Un desglose visible</h3>
<p>Una fecha sola cuesta creérsela. El resultado debería mostrar qué fines de semana y qué festivos se han saltado, para comprobarlo de un vistazo y explicárselo a un cliente o a un compañero.</p>

<h3>6. Fechas de calendario, no marcas de tiempo</h3>
<p>Los festivos son fechas de calendario. Una herramienta que convierte fechas entre zonas horarias puede desplazar un festivo un día: el 26 de noviembre a medianoche en Madrid todavía es 25 de noviembre en Nueva York. En diciembre de 2026 detectamos y corregimos justo este problema en BizDays Global; los casos de prueba de abajo forman parte ahora de sus pruebas automáticas.</p>

<h3>7. Una fuente de datos identificada</h3>
<p>Los festivos cambian: los países crean algunos nuevos (Italia recuperó el 4 de octubre como fiesta nacional a partir de 2026) y mueven otros. La herramienta debería decir de dónde salen sus datos y cuándo se actualizaron. BizDays Global usa la biblioteca de código abierto date-holidays e indica su versión en la página <a href="/es/about">Sobre el proyecto</a>.</p>

<h2>Seis casos de prueba para comprobar cualquier calculadora</h2>
<p>Introdúcelos en la herramienta que quieras evaluar. Cada uno pone a prueba una regla distinta: un festivo móvil, un día observado, días sustitutos, la Semana Santa, un fin de semana de viernes y sábado y el periodo navideño.</p>
${workedExamplesTable(testCases, "es", "Casos de prueba y resultado esperado")}
<ul>
  <li><strong>EE. UU., Acción de Gracias:</strong> hay que saltarse el jueves 26 de noviembre.</li>
  <li><strong>EE. UU., Independencia:</strong> el 4 de julio de 2026 es sábado, así que el viernes 3 es el festivo observado.</li>
  <li><strong>Reino Unido, Navidad de 2027:</strong> Navidad y Boxing Day caen en fin de semana, así que el 27 y el 28 de diciembre son festivos sustitutos.</li>
  <li><strong>Alemania, Semana Santa:</strong> un día laborable después del jueves 25 de marzo de 2027 es el martes 30.</li>
  <li><strong>Arabia Saudí:</strong> un día laborable después de un jueves es el domingo.</li>
  <li><strong>España, Navidad:</strong> se saltan el 25 de diciembre y el 1 de enero; el 6 de enero queda después del resultado.</li>
</ul>

<h2>Cómo funciona la calculadora de BizDays Global</h2>
<ol class="steps">
  <li><strong>Elige el país.</strong> La calculadora carga sus festivos nacionales y su fin de semana.</li>
  <li><strong>Elige la fecha de inicio.</strong> No se cuenta; el cómputo empieza el siguiente día laborable.</li>
  <li><strong>Indica el número de días laborables.</strong> Con un número negativo cuenta hacia atrás.</li>
  <li><strong>Opcional: cuenta los sábados como laborables</strong>, para operaciones que trabajan seis días a la semana.</li>
  <li><strong>Revisa el desglose.</strong> El resultado indica cuántos días de fin de semana se han saltado y enumera cada festivo, con su nombre.</li>
</ol>
<p>Cada país tiene además su propia página con la lista de festivos, los días laborables por mes y las fuentes oficiales; por ejemplo, ${countryLinks(["ES", "MX", "US", "GB", "DE"], "es")}.</p>

<h2>¿Calculadora u hoja de cálculo?</h2>
<p>Usa una calculadora para fechas sueltas, conversaciones con clientes y comprobaciones rápidas. Usa una hoja de cálculo cuando tengas que procesar muchas fechas a la vez, como una lista de pedidos o facturas. Para eso sirven <a href="/es/blog/business-days-in-excel-and-google-sheets">DIAS.LAB y DIA.LAB con una lista de festivos</a>, y la calculadora sigue siendo útil para validar algunas filas.</p>

<h2>Límites que conviene tener en cuenta</h2>
<ul>
  <li><strong>Los festivos regionales</strong> (de una comunidad autónoma, un estado alemán o estadounidense) no entran en un cálculo nacional.</li>
  <li><strong>El calendario de cada empresa</strong>, como cierres o puentes, depende de cada organización.</li>
  <li><strong>Los días hábiles bancarios</strong> pueden no coincidir con los festivos: lo explicamos en <a href="/es/blog/bank-business-days-payments">días hábiles bancarios</a>.</li>
  <li><strong>Los festivos del calendario lunar</strong>, como el Eid, son una estimación hasta el anuncio oficial.</li>
</ul>

<h2>Checklist rápido</h2>
<ul>
  <li>¿Usa el país correcto, con sus días trasladados o sustitutos?</li>
  <li>¿Aplica el fin de semana de ese país?</li>
  <li>¿Indica si la fecha de inicio cuenta?</li>
  <li>¿Muestra los festivos que se ha saltado?</li>
  <li>¿Dice cuál es su fuente de datos y cuándo se actualizó?</li>
  <li>¿Supera los seis casos de prueba de arriba?</li>
</ul>
`,
  },
};
