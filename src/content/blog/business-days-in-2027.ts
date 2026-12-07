import type { BlogPost } from "@/types/blog";
import {
  countryLink,
  monthlyBusinessDaysTable,
  totalBusinessDays,
  yearlyTotalsTable,
} from "@/lib/blog-data";

const YEAR = 2027;
const ALL = ["US", "GB", "ES", "MX", "FR", "DE", "IT", "BR", "CA", "AU", "IN", "SA", "AE", "IL"];
const EUROPE = ["ES", "FR", "DE", "IT", "GB"];
const AMERICAS_APAC = ["US", "CA", "MX", "BR", "AU", "IN"];

const t = (code: string) => totalBusinessDays(code, YEAR);

export const post: BlogPost = {
  slug: "business-days-in-2027",
  title: {
    en: "Business Days in 2027: Monthly Totals by Country",
    es: "Días laborables en 2027: cuántos hay por mes y por país",
  },
  description: {
    en: "How many business days are there in 2027? Monthly and yearly totals for the US, UK, Spain, Mexico, Germany, France and more, computed with national holidays and each country's weekend.",
    es: "¿Cuántos días laborables tiene 2027? Totales por mes y por año para España, México, Estados Unidos, Reino Unido, Alemania, Francia y más, con festivos nacionales y el fin de semana de cada país.",
  },
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "business days in 2027",
    "working days 2027",
    "días laborables 2027",
    "días hábiles 2027",
    "business days per month 2027",
  ],
  category: { en: "Resources", es: "Recursos" },
  related: [
    "public-holidays-2027-guide-international-teams",
    "how-to-calculate-business-days-between-two-dates",
    "business-days-in-excel-and-google-sheets",
  ],
  body: {
    en: `
<p>2027 has 365 days and starts on a Friday, which gives it <strong>261 weekdays</strong> (Monday to Friday). How many of those are business days depends on the country: in this comparison the total ranges from <strong>${t("US")} in the United States</strong> to <strong>${t("IN")} in India</strong>. The difference comes from two things only: how many public holidays land on a working day, and which days make up the weekend.</p>

<p>All the figures below are computed with the same rules as the <a href="/en#calculator">BizDays Global calculator</a>: national public holidays, observed or substitute days where the country has them, and each country's own weekend.</p>

<h2>Business days in 2027 by country</h2>
${yearlyTotalsTable(ALL, YEAR, "en")}

<p>Three patterns explain most of the spread:</p>
<ul>
  <li><strong>Observed days.</strong> The United States and the United Kingdom move a holiday that falls on a weekend to a nearby weekday. In 2027 that matters a lot: Juneteenth and Christmas fall on a Saturday, Independence Day on a Sunday, and New Year's Day 2028 on a Saturday, so the US loses Friday 18 June, Monday 5 July, Friday 24 December and Friday 31 December. That is why it ends up with the lowest total.</li>
  <li><strong>Holidays that simply disappear.</strong> Spain, Germany, France, Italy or Mexico do not move national holidays that land on a weekend. In 2027, 1 May and 25 December are Saturdays, and 15 August is a Sunday, so those countries keep more working days.</li>
  <li><strong>Different weekends.</strong> Saudi Arabia rests on Friday and Saturday, so its count is not comparable day by day with Europe even when the yearly totals look similar. More on that in <a href="/en/blog/friday-saturday-weekend-countries">our guide to Friday–Saturday weekends</a>.</li>
</ul>

<h2>Business days per month: Europe</h2>
${monthlyBusinessDaysTable(EUROPE, YEAR, "en")}

<p>March and April deserve attention. Easter Sunday 2027 is on 28 March, so Good Friday (26 March) and Easter Monday (29 March) both fall in March. In the UK and Germany that removes two working days from March, while April keeps a full count of 22. In May, Ascension Day (6 May) and Whit Monday (17 May) cut Germany and France down to 19 business days.</p>

<h2>Business days per month: Americas, Australia and India</h2>
${monthlyBusinessDaysTable(AMERICAS_APAC, YEAR, "en")}

<p>December is where these countries differ most. Christmas Day is a Saturday: the US observes it on Friday 24 December and also observes New Year's Day 2028 on Friday 31 December, leaving 21 working days; Australia adds substitute days on 27 and 28 December; Canada, Mexico, Brazil and India lose no weekday at all.</p>

<h2>What the totals do not include</h2>
<div class="callout warning">
  <p class="callout-title">Check regional and company calendars</p>
  <p>These are <strong>national</strong> calendars. Regional holidays (a Spanish autonomous community, a German state, a US state, a Canadian province or an Australian state) can remove one or more extra days, and so can company shutdowns or sector agreements.</p>
</div>
<ul>
  <li><strong>Spain:</strong> when a national holiday falls on a Sunday, each autonomous community may move it to the Monday. In 2027 that can affect 15 August. See the <a href="/en/calculator/business-days/espana">Spain page</a> for details.</li>
  <li><strong>Germany:</strong> only nine holidays are nationwide; each state adds its own, such as Epiphany, Corpus Christi or All Saints' Day.</li>
  <li><strong>Saudi Arabia and the UAE:</strong> the dates of Eid al-Fitr and Eid al-Adha depend on the lunar calendar and are confirmed shortly before. Treat them as estimates until the official announcement.</li>
</ul>

<h2>How to use these numbers</h2>
<ol class="steps">
  <li><strong>Capacity planning.</strong> Multiply business days by daily hours to get available hours per month. With 21–22 business days in most months, a quarter usually has between 60 and 66 working days.</li>
  <li><strong>Pro-rated salaries and fees.</strong> If a monthly fee is pro-rated by working days, use the month's business days for the country where the work is done, not a generic 21.</li>
  <li><strong>SLAs and delivery commitments.</strong> For a specific date, use the calculator rather than averages: the result depends on which holidays fall inside your window.</li>
  <li><strong>Spreadsheets.</strong> If you need these numbers in Excel or Google Sheets, <a href="/en/blog/business-days-in-excel-and-google-sheets">NETWORKDAYS with a holiday list</a> reproduces them for each month.</li>
</ol>

<h2>Country pages</h2>
<p>Each country page shows the full holiday list for the current and next year, the business days per month and the official sources: ${ALL.slice(0, 11).map((code) => countryLink(code, "en")).join(", ")}.</p>
`,
    es: `
<p>2027 tiene 365 días y empieza en viernes, así que suma <strong>261 días de lunes a viernes</strong>. Cuántos de ellos son laborables depende del país: en esta comparativa el total va desde <strong>${t("US")} en Estados Unidos</strong> hasta <strong>${t("IN")} en la India</strong>. La diferencia sale de solo dos factores: cuántos festivos caen en día laborable y qué días forman el fin de semana.</p>

<p>Todas las cifras se han calculado con las mismas reglas que la <a href="/es#calculator">calculadora de BizDays Global</a>: festivos nacionales, días trasladados u observados en los países que los aplican y el fin de semana propio de cada país.</p>

<h2>Días laborables en 2027 por país</h2>
${yearlyTotalsTable(ALL, YEAR, "es")}

<p>Tres patrones explican casi toda la diferencia:</p>
<ul>
  <li><strong>Festivos trasladados.</strong> Estados Unidos y Reino Unido pasan a un día laborable cercano los festivos que caen en fin de semana. En 2027 se nota mucho: Juneteenth y Navidad caen en sábado, el Día de la Independencia en domingo y el Año Nuevo de 2028 en sábado, así que EE. UU. pierde el viernes 18 de junio, el lunes 5 de julio, el viernes 24 de diciembre y el viernes 31 de diciembre. Por eso tiene el total más bajo.</li>
  <li><strong>Festivos que se «pierden».</strong> España, Alemania, Francia, Italia o México no trasladan los festivos nacionales que caen en fin de semana. En 2027, el 1 de mayo y el 25 de diciembre son sábado y el 15 de agosto es domingo, de modo que esos países conservan más días laborables.</li>
  <li><strong>Fines de semana distintos.</strong> Arabia Saudí descansa viernes y sábado, así que su recuento no se puede comparar día a día con Europa aunque el total anual se parezca. Lo explicamos en la <a href="/es/blog/friday-saturday-weekend-countries">guía sobre fines de semana de viernes y sábado</a>.</li>
</ul>

<h2>Días laborables por mes: Europa</h2>
${monthlyBusinessDaysTable(EUROPE, YEAR, "es")}

<p>Marzo y abril merecen atención. El domingo de Pascua de 2027 es el 28 de marzo, así que el Viernes Santo (26 de marzo) y el Lunes de Pascua (29 de marzo) caen los dos en marzo. En Reino Unido y Alemania eso resta dos días laborables a marzo, mientras que abril se queda con 22. En mayo, la Ascensión (6 de mayo) y el Lunes de Pentecostés (17 de mayo) dejan a Alemania y Francia en 19 días laborables.</p>

<p>En España, el Jueves Santo (25 de marzo) no es festivo nacional, pero lo es en casi todas las comunidades autónomas: si trabajas con un calendario autonómico, resta un día más a marzo.</p>

<h2>Días laborables por mes: América, Australia e India</h2>
${monthlyBusinessDaysTable(AMERICAS_APAC, YEAR, "es")}

<p>Diciembre es el mes en que más se diferencian. Navidad cae en sábado: Estados Unidos la observa el viernes 24 y además observa el Año Nuevo de 2028 el viernes 31; Australia añade días sustitutos el 27 y el 28; Canadá, México, Brasil e India no pierden ningún día laborable.</p>

<h2>Qué no incluyen estos totales</h2>
<div class="callout warning">
  <p class="callout-title">Revisa el calendario regional y el de tu empresa</p>
  <p>Son calendarios <strong>nacionales</strong>. Los festivos autonómicos o regionales (una comunidad autónoma, un estado alemán o estadounidense, una provincia canadiense) pueden restar uno o más días, igual que los cierres de empresa o los convenios colectivos.</p>
</div>
<ul>
  <li><strong>España:</strong> cada año hay 14 fiestas laborales, de las que dos son locales. Cuando un festivo nacional cae en domingo, las comunidades autónomas pueden trasladarlo al lunes; en 2027 puede ocurrir con el 15 de agosto. Tienes el detalle en la <a href="/es/calculator/business-days/espana">página de España</a>.</li>
  <li><strong>México:</strong> la tabla recoge los días de descanso obligatorio de la Ley Federal del Trabajo; los festivos cívicos no obligatorios no se descuentan.</li>
  <li><strong>Arabia Saudí y Emiratos:</strong> las fechas del Eid al-Fitr y del Eid al-Adha dependen del calendario lunar y se confirman pocos días antes. Tómalas como estimación hasta el anuncio oficial.</li>
</ul>

<h2>Cómo usar estas cifras</h2>
<ol class="steps">
  <li><strong>Planificación de capacidad.</strong> Multiplica los días laborables por las horas diarias para obtener las horas disponibles de cada mes. Con 21–22 días laborables en la mayoría de los meses, un trimestre suele tener entre 60 y 66.</li>
  <li><strong>Prorrateos.</strong> Si una cuota mensual se prorratea por días trabajados, usa los días laborables del mes en el país donde se presta el servicio, no un 21 genérico.</li>
  <li><strong>SLA y compromisos de entrega.</strong> Para una fecha concreta, usa la calculadora en lugar de promedios: el resultado depende de los festivos que caigan dentro de tu plazo.</li>
  <li><strong>Hojas de cálculo.</strong> Si necesitas estas cifras en Excel o Google Sheets, <a href="/es/blog/business-days-in-excel-and-google-sheets">DIAS.LAB con una lista de festivos</a> las reproduce mes a mes.</li>
</ol>

<h2>Páginas por país</h2>
<p>Cada página de país muestra los festivos del año en curso y del siguiente, los días laborables por mes y las fuentes oficiales: ${ALL.slice(0, 11).map((code) => countryLink(code, "es")).join(", ")}.</p>
`,
  },
};
