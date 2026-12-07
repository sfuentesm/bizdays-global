import type { BlogPost } from "@/types/blog";
import { countryLink, holidayTable } from "@/lib/blog-data";

const YEAR = 2027;
const TABLE_COUNTRIES = ["US", "GB", "ES", "DE", "FR", "IT", "MX", "BR"];

const tables = (locale: "en" | "es") =>
  TABLE_COUNTRIES.map(
    (code) => `<h3>${countryLink(code, locale)}</h3>\n${holidayTable(code, YEAR, locale)}`
  ).join("\n");

export const post: BlogPost = {
  slug: "public-holidays-2027-guide-international-teams",
  title: {
    en: "Public Holidays 2027: A Planning Guide for International Teams",
    es: "Festivos 2027: guía de planificación para equipos internacionales",
  },
  description: {
    en: "The 2027 public holidays that affect deadlines across the US, UK, Spain, Germany, France, Italy, Mexico and Brazil: Easter, observed days, the May bridges and a Christmas that falls on a Saturday.",
    es: "Los festivos de 2027 que afectan a los plazos en España, México, Estados Unidos, Reino Unido, Alemania, Francia, Italia y Brasil: Semana Santa, días trasladados, los puentes de mayo y una Navidad en sábado.",
  },
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "public holidays 2027",
    "festivos 2027",
    "bank holidays 2027",
    "holiday calendar 2027 international teams",
    "calendario festivos 2027",
  ],
  category: { en: "Resources", es: "Recursos" },
  related: [
    "business-days-in-2027",
    "estimate-delivery-dates-with-business-days",
    "bank-business-days-payments",
  ],
  body: {
    en: `
<p>If your team, clients or suppliers are spread across several countries, the risky days in 2027 are not the obvious ones like New Year's Day. They are the holidays that only apply on one side of a project: Easter Monday in Europe but not in the US, Whit Monday in Germany and France, Thanksgiving in the US, or the substitute days the UK adds when Christmas falls on a weekend.</p>

<p>This guide lists the 2027 dates that most often move deadlines, followed by the full national calendar for eight countries. The tables are generated from the same data the <a href="/en#calculator">calculator</a> uses, so they always match its results.</p>

<h2>The 2027 calendar at a glance</h2>
<ul>
  <li><strong>1 January is a Friday</strong>, so most countries start the year with a long weekend and the first full working week begins on 4 January.</li>
  <li><strong>Easter is early:</strong> Good Friday is 26 March and Easter Monday 29 March. Both fall in March, not April.</li>
  <li><strong>1 May and 25 December are Saturdays.</strong> Countries that do not move holidays (Spain, Germany, France, Italy, Mexico, Brazil) lose them as days off; the UK, the US and Australia observe Christmas on a weekday instead.</li>
  <li><strong>Islamic holidays:</strong> Eid al-Fitr is expected around 9 March and Eid al-Adha around 15–16 May. Exact dates depend on the lunar calendar and are confirmed shortly before.</li>
</ul>

<h2>Dates that most often move deadlines</h2>
<div class="table-wrap"><table>
<caption>Key 2027 holidays by period</caption>
<thead><tr><th scope="col">Date</th><th scope="col">Holiday</th><th scope="col">Closed (national calendar)</th></tr></thead>
<tbody>
<tr><td class="nowrap">Fri 26 Mar</td><td>Good Friday</td><td>UK, Germany, Spain, Brazil, Canada, Australia, India</td></tr>
<tr><td class="nowrap">Mon 29 Mar</td><td>Easter Monday</td><td>UK, Germany, France, Italy, Australia</td></tr>
<tr><td class="nowrap">Mon 3 May</td><td>Early May bank holiday</td><td>UK</td></tr>
<tr><td class="nowrap">Thu 6 May</td><td>Ascension Day</td><td>Germany, France</td></tr>
<tr><td class="nowrap">Mon 17 May</td><td>Whit Monday</td><td>Germany, France</td></tr>
<tr><td class="nowrap">Mon 31 May</td><td>Memorial Day / Spring bank holiday</td><td>US, UK</td></tr>
<tr><td class="nowrap">Fri 18 Jun</td><td>Juneteenth (observed)</td><td>US</td></tr>
<tr><td class="nowrap">Mon 5 Jul</td><td>Independence Day (observed)</td><td>US</td></tr>
<tr><td class="nowrap">Mon 6 Sep</td><td>Labor Day</td><td>US, Canada</td></tr>
<tr><td class="nowrap">Mon 4 Oct</td><td>St Francis of Assisi</td><td>Italy (national holiday again from 2026)</td></tr>
<tr><td class="nowrap">Mon 1 Nov</td><td>All Saints' Day</td><td>Spain, France, Italy</td></tr>
<tr><td class="nowrap">Thu 25 Nov</td><td>Thanksgiving</td><td>US</td></tr>
<tr><td class="nowrap">Mon 6 – Wed 8 Dec</td><td>Constitution Day and Immaculate Conception</td><td>Spain (6 and 8); Italy (8)</td></tr>
<tr><td class="nowrap">Fri 24 Dec</td><td>Christmas (observed)</td><td>US</td></tr>
<tr><td class="nowrap">Mon 27 – Tue 28 Dec</td><td>Christmas and Boxing Day (substitute)</td><td>UK, Australia</td></tr>
<tr><td class="nowrap">Fri 31 Dec</td><td>New Year's Day 2028 (observed)</td><td>US</td></tr>
</tbody>
</table></div>
<p class="table-note">National holidays only. The UK list contains the bank holidays the calculator applies to the whole country; the August bank holiday and the Scottish and Northern Irish holidays are not included, and Scotland has no Easter Monday. Germany and Spain add regional holidays on top.</p>

<h2>Three periods to plan around</h2>
<h3>Easter week (22 March – 2 April)</h3>
<p>Easter Monday closes most of Europe but not the US, Mexico or Canada. A task handed from a US team to a German team on Thursday 25 March with a "two business days" turnaround is due on Wednesday 31 March in Germany (Good Friday and Easter Monday are skipped) but on Monday 29 March in the US. In Spain, Holy Thursday (25 March) is a regional holiday almost everywhere, so add it if you work with Spanish regional calendars.</p>

<h3>May bridges (3 – 17 May)</h3>
<p>Between the UK's Early May bank holiday, Ascension Day on a Thursday and Whit Monday, May 2027 has only 19 business days in Germany and France. Ascension falling on a Thursday also means many people take Friday 7 May off, even though it is a working day.</p>

<h3>Christmas and New Year (20 December – 7 January)</h3>
<p>Christmas on a Saturday produces three different patterns: the US closes on Friday 24 and Friday 31 December; the UK and Australia close on Monday 27 and Tuesday 28; Spain, Germany, France and Italy keep every weekday that week as a working day nationally. Add 6 January (Epiphany) in Spain, Italy and parts of Germany, and the effective holiday season stretches into the second week of January.</p>

<h2>National holiday calendars for 2027</h2>
<p>Rows marked "Substitute / observed day" are the weekdays a country takes off when the holiday itself falls on a weekend. Rows marked "Falls on a weekend" do not remove a working day.</p>
${tables("en")}

<h2>How to keep an international team on schedule</h2>
<ol class="steps">
  <li><strong>Agree on whose calendar applies.</strong> For a delivery, it is usually the calendar of the party doing the work. For a payment, it is the banking calendar (see <a href="/en/blog/bank-business-days-payments">bank business days</a>).</li>
  <li><strong>Check both calendars for handoffs.</strong> When work moves between countries, calculate the deadline in each one and use the later date.</li>
  <li><strong>Publish dates, not durations.</strong> "Due on Wednesday 31 March" avoids the ambiguity of "two business days".</li>
  <li><strong>Revisit lunar-calendar dates.</strong> If you work with the Gulf region, confirm the Eid dates a couple of weeks before.</li>
</ol>

<p>For a full year view, see <a href="/en/blog/business-days-in-2027">business days in 2027 by month</a>. For any other country, open its page from the <a href="/en#calculator">calculator</a>.</p>
`,
    es: `
<p>Si tu equipo, tus clientes o tus proveedores están repartidos por varios países, los días peligrosos de 2027 no son los evidentes, como Año Nuevo. Son los festivos que solo existen a un lado del proyecto: el Lunes de Pascua en Europa pero no en Estados Unidos, el Lunes de Pentecostés en Alemania y Francia, Acción de Gracias en EE. UU. o los días sustitutos que Reino Unido añade cuando Navidad cae en fin de semana.</p>

<p>Esta guía reúne las fechas de 2027 que más plazos mueven y, después, el calendario nacional completo de ocho países. Las tablas salen de los mismos datos que usa la <a href="/es#calculator">calculadora</a>, así que siempre coinciden con sus resultados.</p>

<h2>2027 de un vistazo</h2>
<ul>
  <li><strong>El 1 de enero es viernes</strong>: casi todos los países empiezan el año con un fin de semana largo y la primera semana completa arranca el 4 de enero.</li>
  <li><strong>Semana Santa temprana:</strong> el Viernes Santo es el 26 de marzo y el Lunes de Pascua el 29. Los dos caen en marzo, no en abril.</li>
  <li><strong>El 1 de mayo y el 25 de diciembre son sábado.</strong> Los países que no trasladan festivos (España, Alemania, Francia, Italia, México, Brasil) los «pierden» como día libre; Reino Unido, Estados Unidos y Australia pasan Navidad a un día laborable.</li>
  <li><strong>Festivos islámicos:</strong> el Eid al-Fitr se espera hacia el 9 de marzo y el Eid al-Adha hacia el 15–16 de mayo. Las fechas exactas dependen del calendario lunar y se confirman pocos días antes.</li>
</ul>

<h2>Las fechas que más plazos mueven</h2>
<div class="table-wrap"><table>
<caption>Festivos clave de 2027 por periodo</caption>
<thead><tr><th scope="col">Fecha</th><th scope="col">Festivo</th><th scope="col">Cerrado (calendario nacional)</th></tr></thead>
<tbody>
<tr><td class="nowrap">vie 26 mar</td><td>Viernes Santo</td><td>Reino Unido, Alemania, España, Brasil, Canadá, Australia, India</td></tr>
<tr><td class="nowrap">lun 29 mar</td><td>Lunes de Pascua</td><td>Reino Unido, Alemania, Francia, Italia, Australia</td></tr>
<tr><td class="nowrap">lun 3 may</td><td>Early May bank holiday</td><td>Reino Unido</td></tr>
<tr><td class="nowrap">jue 6 may</td><td>Ascensión</td><td>Alemania, Francia</td></tr>
<tr><td class="nowrap">lun 17 may</td><td>Lunes de Pentecostés</td><td>Alemania, Francia</td></tr>
<tr><td class="nowrap">lun 31 may</td><td>Memorial Day / Spring bank holiday</td><td>Estados Unidos, Reino Unido</td></tr>
<tr><td class="nowrap">vie 18 jun</td><td>Juneteenth (observado)</td><td>Estados Unidos</td></tr>
<tr><td class="nowrap">lun 5 jul</td><td>Día de la Independencia (observado)</td><td>Estados Unidos</td></tr>
<tr><td class="nowrap">lun 6 sep</td><td>Labor Day</td><td>Estados Unidos, Canadá</td></tr>
<tr><td class="nowrap">lun 4 oct</td><td>San Francisco de Asís</td><td>Italia (vuelve a ser fiesta nacional desde 2026)</td></tr>
<tr><td class="nowrap">lun 1 nov</td><td>Todos los Santos</td><td>España, Francia, Italia</td></tr>
<tr><td class="nowrap">jue 25 nov</td><td>Acción de Gracias</td><td>Estados Unidos</td></tr>
<tr><td class="nowrap">lun 6 – mié 8 dic</td><td>Constitución e Inmaculada Concepción</td><td>España (6 y 8); Italia (8)</td></tr>
<tr><td class="nowrap">vie 24 dic</td><td>Navidad (observada)</td><td>Estados Unidos</td></tr>
<tr><td class="nowrap">lun 27 – mar 28 dic</td><td>Navidad y San Esteban (sustitutos)</td><td>Reino Unido, Australia</td></tr>
<tr><td class="nowrap">vie 31 dic</td><td>Año Nuevo 2028 (observado)</td><td>Estados Unidos</td></tr>
</tbody>
</table></div>
<p class="table-note">Solo festivos nacionales. La lista de Reino Unido recoge los bank holidays que la calculadora aplica a todo el país; no incluye el festivo de agosto ni los propios de Escocia e Irlanda del Norte, y en Escocia el Lunes de Pascua no es festivo. Alemania y España añaden festivos regionales.</p>

<h2>Tres periodos que conviene planificar</h2>
<h3>Semana Santa (22 de marzo – 2 de abril)</h3>
<p>El Lunes de Pascua cierra casi toda Europa, pero no Estados Unidos, México ni Canadá. Una tarea que un equipo estadounidense entrega a uno alemán el jueves 25 de marzo con un plazo de «dos días laborables» vence el miércoles 31 de marzo en Alemania (se saltan el Viernes Santo y el Lunes de Pascua), pero el lunes 29 en EE. UU. En España, el Jueves Santo (25 de marzo) es festivo autonómico en casi todas las comunidades: añádelo si trabajas con calendarios regionales.</p>

<h3>Los puentes de mayo (3 – 17 de mayo)</h3>
<p>Entre el Early May bank holiday británico, la Ascensión en jueves y el Lunes de Pentecostés, mayo de 2027 tiene solo 19 días laborables en Alemania y Francia. Con la Ascensión en jueves, además, mucha gente se toma libre el viernes 7, aunque sea laborable.</p>

<h3>Navidad y Año Nuevo (20 de diciembre – 7 de enero)</h3>
<p>Navidad en sábado da lugar a tres patrones distintos: Estados Unidos cierra los viernes 24 y 31 de diciembre; Reino Unido y Australia cierran el lunes 27 y el martes 28; España, Alemania, Francia e Italia mantienen laborables, a nivel nacional, todos los días de esa semana. Suma el 6 de enero (Reyes) en España, Italia y parte de Alemania y la temporada festiva se alarga hasta la segunda semana de enero.</p>

<p>En España, además, el lunes 6 y el miércoles 8 de diciembre son festivos nacionales: el martes 7 queda «puente» y muchas empresas lo cierran.</p>

<h2>Calendarios de festivos nacionales de 2027</h2>
<p>Las filas marcadas como «Día trasladado u observado» son los días laborables que un país toma libres cuando el festivo cae en fin de semana. Las marcadas como «Cae en fin de semana» no restan ningún día laborable.</p>
${tables("es")}

<h2>Cómo mantener a un equipo internacional en plazo</h2>
<ol class="steps">
  <li><strong>Acordad qué calendario manda.</strong> En una entrega suele ser el de quien hace el trabajo; en un pago, el calendario bancario (lo explicamos en <a href="/es/blog/bank-business-days-payments">días hábiles bancarios</a>).</li>
  <li><strong>Revisa los dos calendarios en cada traspaso.</strong> Cuando el trabajo pasa de un país a otro, calcula el plazo en ambos y quédate con la fecha más tardía.</li>
  <li><strong>Comunica fechas, no duraciones.</strong> «Entrega el miércoles 31 de marzo» evita la ambigüedad de «dos días laborables».</li>
  <li><strong>Confirma las fechas lunares.</strong> Si trabajas con el Golfo, verifica las fechas del Eid un par de semanas antes.</li>
</ol>

<p>Para la visión del año completo, consulta los <a href="/es/blog/business-days-in-2027">días laborables de 2027 por mes</a>. Para cualquier otro país, abre su página desde la <a href="/es#calculator">calculadora</a>.</p>
`,
  },
};
