import type { BlogPost } from "@/types/blog";
import { workedExamplesTable } from "@/lib/blog-data";

const examples = [
  { country: "US", start: "2026-11-27", days: 2 },
  { country: "ES", start: "2026-12-23", days: 2 },
  { country: "GB", start: "2026-12-14", days: 15 },
];

const christmas2027 = ["US", "GB", "ES", "DE"].map((country) => ({
  country,
  start: "2027-12-22",
  days: 5,
}));

export const post: BlogPost = {
  slug: "estimate-delivery-dates-with-business-days",
  title: {
    en: "How to Estimate Delivery Dates Using Business Days (Shipping & SLAs)",
    es: "Cómo estimar fechas de entrega con días laborables (envíos y SLA)",
  },
  description: {
    en: "Turn lead times like \"3–5 business days\" into real delivery dates: cut-off times, processing vs transit, holidays at origin and destination, and worked examples around Thanksgiving and Christmas.",
    es: "Convierte plazos como «3–5 días laborables» en fechas de entrega reales: horas de corte, preparación frente a tránsito, festivos en origen y destino, y ejemplos resueltos en Navidad.",
  },
  publishedAt: "2026-04-13",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "estimate delivery date business days",
    "shipping business days calculator",
    "SLA business days",
    "fecha de entrega días laborables",
    "plazo de entrega días hábiles",
  ],
  category: { en: "Operations", es: "Operaciones" },
  related: [
    "public-holidays-2027-guide-international-teams",
    "business-days-calculator-guide",
    "net-30-business-days-vs-calendar-days",
  ],
  body: {
    en: `
<p>"Ships in 2 business days", "delivery in 3–5 business days", "response within 1 business day": lead times in business days are everywhere in e-commerce, logistics and service agreements. They are honest, because warehouses and support teams do not work every day, but they only help the customer if you turn them into a date. This guide shows how to do that reliably.</p>

<h2>Step 1: define what counts as a business day</h2>
<p>Before calculating anything, write down the rule your operation actually follows:</p>
<ul>
  <li><strong>Which days the warehouse or team works.</strong> Monday to Friday is the default, but many warehouses also ship on Saturdays. The calculator has an option to count Saturdays as working days.</li>
  <li><strong>Which holiday calendar applies.</strong> Usually the country where the work is done. A Spanish warehouse follows Spanish holidays, including regional and local ones.</li>
  <li><strong>Whether the carrier has its own calendar.</strong> Postal services and carriers may deliver on some days your warehouse is closed, or the other way round.</li>
</ul>

<h2>Step 2: fix the starting point (cut-off time)</h2>
<p>Most operations have a daily cut-off: orders received before it are processed that day; orders after it, the next business day. The rule is simple:</p>
<ol class="steps">
  <li>If the order arrives <strong>before the cut-off on a business day</strong>, that day is day 0.</li>
  <li>If it arrives <strong>after the cut-off, or on a weekend or holiday</strong>, day 0 is the next business day.</li>
  <li>Then add the lead time in business days. Day 1 is the first business day after day 0, which is how the <a href="/en#calculator">calculator</a> and Excel's <code>WORKDAY</code> count.</li>
</ol>

<h2>Step 3: separate processing time from transit time</h2>
<p>A promise like "delivered in 5 business days" usually mixes two things: the time to prepare the order (processing) and the time the carrier needs (transit). Calculate them separately when they follow different calendars, for example when the warehouse is in one country and the customer in another:</p>
<ol class="steps">
  <li>Processing: add the processing days to day 0 using the <strong>warehouse's</strong> calendar. That gives the dispatch date.</li>
  <li>Transit: add the transit days to the dispatch date using the <strong>destination</strong> calendar (or the carrier's, if it publishes one).</li>
</ol>

<h2>Worked examples</h2>
${workedExamplesTable(examples, "en", "Lead times around Thanksgiving and Christmas 2026")}
<ul>
  <li><strong>US, Black Friday order, 2 business days:</strong> an order on Friday 27 November 2026 arrives on Tuesday 1 December. Thanksgiving was the day before, so it does not affect this window.</li>
  <li><strong>Spain, order on 23 December, 2 business days:</strong> Thursday 24 is day 1, Christmas Day is skipped, and with the weekend day 2 is Monday 28 December.</li>
  <li><strong>UK, 15 business days from 14 December:</strong> Christmas, the Boxing Day substitute on Monday 28 December and New Year's Day push the date to Thursday 7 January 2027, more than three weeks later.</li>
</ul>

<h2>The Christmas week in 2027 is a good stress test</h2>
<p>Christmas 2027 falls on a Saturday, and each country handles it differently. Five business days from Wednesday 22 December:</p>
${workedExamplesTable(christmas2027, "en", "Wednesday 22 December 2027 + 5 business days")}
<p>The US closes on Friday 24 December (observed Christmas), the UK on Monday 27 and Tuesday 28 (substitute days), while Spain and Germany lose no weekday that week at national level. A single "5 business days" promise therefore lands on three different dates.</p>

<h2>Communicate a date, and a range when needed</h2>
<ul>
  <li><strong>Show the date, not only the term:</strong> "Estimated delivery: Tuesday 1 December" is clearer than "2 business days".</li>
  <li><strong>For ranges, calculate both ends:</strong> "3–5 business days" from Monday 14 December 2026 in the UK is Thursday 17 to Monday 21 December.</li>
  <li><strong>Explain holiday delays upfront:</strong> "Orders placed after 22 December will ship from 29 December."</li>
  <li><strong>Leave margin for the carrier:</strong> peak season adds delays that no calendar can predict.</li>
</ul>

<h2>Writing SLAs in business days</h2>
<p>For service-level agreements, ambiguity costs more than in shipping. A good SLA clause states:</p>
<ul>
  <li>which days count (for example, Monday to Friday excluding national public holidays in a named country);</li>
  <li>the business hours, if the SLA is measured in hours;</li>
  <li>the time zone;</li>
  <li>when the clock starts (ticket creation, acknowledgement, receipt of all information).</li>
</ul>

<h2>Common mistakes</h2>
<ul>
  <li><strong>Counting the order day as day 1.</strong> It inflates the promise by a day.</li>
  <li><strong>Ignoring the cut-off.</strong> An order at 23:00 on Friday is not processed on Friday.</li>
  <li><strong>Using the customer's calendar for processing.</strong> The warehouse's holidays are what stop dispatch.</li>
  <li><strong>Forgetting observed days.</strong> In the US and the UK, a holiday that falls on a weekend moves to a weekday.</li>
</ul>
<p>To check other dates, use the <a href="/en#calculator">calculator</a> or the country pages, which list the year's holidays and business days per month.</p>
`,
    es: `
<p>«Envío en 2 días laborables», «entrega en 3–5 días laborables», «respuesta en 1 día laborable»: los plazos en días laborables están por todas partes en el comercio electrónico, la logística y los acuerdos de servicio. Son honestos, porque los almacenes y los equipos de soporte no trabajan todos los días, pero solo le sirven al cliente si los conviertes en una fecha. Esta guía explica cómo hacerlo de forma fiable.</p>

<h2>Paso 1: define qué cuenta como día laborable</h2>
<p>Antes de calcular nada, deja por escrito la regla que sigue de verdad tu operación:</p>
<ul>
  <li><strong>Qué días trabaja el almacén o el equipo.</strong> De lunes a viernes es lo habitual, pero muchos almacenes también envían los sábados. La calculadora tiene una opción para contar el sábado como laborable.</li>
  <li><strong>Qué calendario de festivos se aplica.</strong> Normalmente, el del lugar donde se hace el trabajo. Un almacén en Zaragoza sigue los festivos nacionales, los de Aragón y los locales.</li>
  <li><strong>Si el transportista tiene su propio calendario.</strong> Correos o las empresas de mensajería pueden repartir días en que tu almacén cierra, o al revés.</li>
</ul>

<h2>Paso 2: fija el punto de partida (hora de corte)</h2>
<p>Casi todas las operaciones tienen una hora de corte diaria: los pedidos que llegan antes se preparan ese día; los que llegan después, el siguiente día laborable. La regla es sencilla:</p>
<ol class="steps">
  <li>Si el pedido llega <strong>antes de la hora de corte en un día laborable</strong>, ese día es el día 0.</li>
  <li>Si llega <strong>después del corte, en fin de semana o en festivo</strong>, el día 0 es el siguiente día laborable.</li>
  <li>Después suma el plazo en días laborables. El día 1 es el primer laborable después del día 0, que es como cuentan la <a href="/es#calculator">calculadora</a> y la función <code>DIA.LAB</code> de Excel.</li>
</ol>

<h2>Paso 3: separa la preparación del tránsito</h2>
<p>Una promesa como «entrega en 5 días laborables» suele mezclar dos cosas: el tiempo de preparar el pedido y el que necesita el transportista. Calcúlalos por separado cuando siguen calendarios distintos, por ejemplo si el almacén está en un país y el cliente en otro:</p>
<ol class="steps">
  <li>Preparación: suma los días de preparación al día 0 con el calendario <strong>del almacén</strong>. Así obtienes la fecha de salida.</li>
  <li>Tránsito: suma los días de tránsito a la fecha de salida con el calendario <strong>del destino</strong> (o el del transportista, si lo publica).</li>
</ol>

<h2>Ejemplos resueltos</h2>
${workedExamplesTable(examples, "es", "Plazos en torno a Acción de Gracias y Navidad de 2026")}
<ul>
  <li><strong>EE. UU., pedido del Black Friday con 2 días laborables:</strong> un pedido del viernes 27 de noviembre de 2026 llega el martes 1 de diciembre. Acción de Gracias fue el día anterior, así que no afecta a este plazo.</li>
  <li><strong>España, pedido del 23 de diciembre con 2 días laborables:</strong> el jueves 24 es el día 1, se salta Navidad y, con el fin de semana, el día 2 es el lunes 28 de diciembre.</li>
  <li><strong>Reino Unido, 15 días laborables desde el 14 de diciembre:</strong> Navidad, el sustituto de Boxing Day el lunes 28 y Año Nuevo llevan la fecha al jueves 7 de enero de 2027, más de tres semanas después.</li>
</ul>

<h2>La semana de Navidad de 2027, una buena prueba</h2>
<p>Navidad de 2027 cae en sábado y cada país lo resuelve de una forma. Cinco días laborables desde el miércoles 22 de diciembre:</p>
${workedExamplesTable(christmas2027, "es", "Miércoles 22 de diciembre de 2027 + 5 días laborables")}
<p>Estados Unidos cierra el viernes 24 (Navidad observada) y Reino Unido el lunes 27 y el martes 28 (días sustitutos), mientras que España y Alemania no pierden ningún día laborable esa semana a nivel nacional. La misma promesa de «5 días laborables» acaba en tres fechas distintas.</p>

<h2>Comunica una fecha, y un rango si hace falta</h2>
<ul>
  <li><strong>Muestra la fecha, no solo el plazo:</strong> «Entrega estimada: lunes 28 de diciembre» es más claro que «2 días laborables».</li>
  <li><strong>En los rangos, calcula los dos extremos:</strong> «3–5 días laborables» desde el lunes 14 de diciembre de 2026 en España es del jueves 17 al lunes 21 de diciembre.</li>
  <li><strong>Avisa de los retrasos por festivos con antelación:</strong> «Los pedidos realizados después del 22 de diciembre se enviarán a partir del 28».</li>
  <li><strong>Deja margen para el transportista:</strong> la temporada alta añade retrasos que ningún calendario puede prever.</li>
</ul>

<h2>Cómo redactar un SLA en días laborables</h2>
<p>En un acuerdo de nivel de servicio, la ambigüedad cuesta más que en un envío. Una buena cláusula indica:</p>
<ul>
  <li>qué días cuentan (por ejemplo, de lunes a viernes, excepto los festivos nacionales de un país concreto, o también los autonómicos);</li>
  <li>el horario laboral, si el SLA se mide en horas;</li>
  <li>la zona horaria;</li>
  <li>cuándo empieza a contar el plazo (creación de la incidencia, acuse de recibo, recepción de toda la información).</li>
</ul>

<h2>Errores habituales</h2>
<ul>
  <li><strong>Contar el día del pedido como día 1.</strong> Infla la promesa en un día.</li>
  <li><strong>Ignorar la hora de corte.</strong> Un pedido a las 23:00 del viernes no se prepara el viernes.</li>
  <li><strong>Usar el calendario del cliente para la preparación.</strong> Lo que detiene la salida son los festivos del almacén.</li>
  <li><strong>Olvidar los festivos autonómicos y locales.</strong> La calculadora usa el calendario nacional; añádelos si tu almacén los cierra.</li>
</ul>
<p>Para comprobar otras fechas, usa la <a href="/es#calculator">calculadora</a> o las páginas de país, que muestran los festivos del año y los días laborables de cada mes.</p>
`,
  },
};
