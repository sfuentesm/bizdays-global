import type { BlogPost } from "@/types/blog";

const BOE = {
  lpac: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565",
  lec: "https://www.boe.es/buscar/act.php?id=BOE-A-2000-323",
  lopj: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-12666",
  lrjs: "https://www.boe.es/buscar/act.php?id=BOE-A-2011-15936",
  lgt: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186",
};

const ext = (href: string, text: string) =>
  `<a href="${href}" rel="noopener noreferrer" target="_blank">${text}</a>`;

export const post: BlogPost = {
  slug: "spain-business-days-legal-deadlines",
  title: {
    en: "Business Days in Spain: How Legal and Administrative Deadlines Are Counted",
    es: "Días hábiles en España: cómo se cuentan los plazos administrativos y judiciales",
  },
  description: {
    en: "How Spanish law counts deadlines in business days: Saturdays, national and regional holidays, the month of August and the Christmas period in court, deadlines in months, and worked examples.",
    es: "Cómo se computan los plazos en días hábiles en España: sábados, festivos nacionales y autonómicos, agosto y Navidad en los juzgados, plazos en meses y ejemplos resueltos paso a paso.",
  },
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  author: "Sergio Fuentes",
  keywords: [
    "días hábiles España",
    "cómputo de plazos administrativos",
    "plazos procesales agosto inhábil",
    "artículo 30 ley 39/2015",
    "business days Spain legal deadlines",
  ],
  category: { en: "Legal", es: "Legal" },
  related: [
    "how-to-calculate-business-days-between-two-dates",
    "public-holidays-2027-guide-international-teams",
    "business-days-in-2027",
  ],
  body: {
    en: `
<p>In Spain, "business days" (<em>días hábiles</em>) has a precise legal meaning, and it is not the same in every context. An administrative deadline, a court deadline and a tax payment are counted with different rules: Saturdays are excluded everywhere, but August, the Christmas period and regional holidays are treated differently. This guide summarises the general rules and shows how to apply them with worked examples.</p>

<div class="callout warning">
  <p class="callout-title">Not legal advice</p>
  <p>This is a general explanation of the rules as published in the Official State Gazette (BOE). Specific procedures can have their own rules. For a real deadline, check the applicable regulation or ask a lawyer, and do not leave filings for the last day.</p>
</div>

<h2>Administrative deadlines (Law 39/2015)</h2>
<p>Article 30 of ${ext(BOE.lpac, "Law 39/2015 on the Common Administrative Procedure")} sets the rules for procedures with public administrations:</p>
<ul>
  <li><strong>Deadlines in days are business days</strong> unless a law expressly says calendar days. Saturdays, Sundays and public holidays are excluded.</li>
  <li><strong>Counting starts the day after</strong> the notification or publication.</li>
  <li><strong>Deadlines in months or years</strong> run from date to date: they end on the same day of the final month. If that day does not exist (for example 30 February), the deadline ends on the last day of the month.</li>
  <li><strong>If the last day is not a business day</strong>, the deadline moves to the next business day.</li>
  <li><strong>Regional and local holidays count.</strong> If a day is a business day where you live but a holiday where the administrative body is based, or vice versa, it is treated as a non-business day.</li>
</ul>
<p>Every year the BOE publishes the list of public holidays and, separately, the calendar of non-business days for counting deadlines in the General State Administration, and each autonomous community publishes its own.</p>

<h3>Example: 10 business days</h3>
<p>You are notified on <strong>Wednesday 2 December 2026</strong> and have 10 business days to respond.</p>
<ol class="steps">
  <li>Counting starts on Thursday 3 December (day 1) and Friday 4 (day 2).</li>
  <li>Saturday 5 and Sunday 6 do not count. Constitution Day (6 December) falls on a Sunday.</li>
  <li>Monday 7 is day 3 at national level. Tuesday 8 (Immaculate Conception) is a holiday.</li>
  <li>Wednesday 9 to Friday 11 are days 4–6, and Monday 14 to Thursday 17 are days 7–10.</li>
</ol>
<p>The deadline ends on <strong>Thursday 17 December 2026</strong>. However, in 2026 several autonomous communities, including Madrid and Andalusia, moved Constitution Day to Monday 7 December. If the 7th is a holiday where you live or where the body is based, the deadline ends on <strong>Friday 18 December</strong>. The <a href="/en/calculator/business-days/espana">Spain calculator</a> gives the national result (17 December); add regional and local holidays yourself.</p>

<h3>Example: one month</h3>
<p>Notification on <strong>Friday 29 January 2027</strong>, one-month deadline. The equivalent day would be 29 February, which does not exist in 2027, so the deadline ends on 28 February. That is a Sunday, so it moves to <strong>Monday 1 March 2027</strong> (Tuesday 2 March where 1 March is a regional holiday, as it usually is in the Balearic Islands).</p>

<h3>Online filings</h3>
<p>Electronic registers accept documents every day, 24 hours a day. A document filed on a non-business day is treated as filed at the first hour of the next business day (article 31 of Law 39/2015), so filing on a Saturday does not gain you a day.</p>

<h2>Court deadlines</h2>
<p>Court proceedings follow the ${ext(BOE.lopj, "Organic Law of the Judiciary (LOPJ)")} and the procedural law of each jurisdiction, such as the ${ext(BOE.lec, "Civil Procedure Act (LEC)")}. The key differences from administrative deadlines are:</p>
<ul>
  <li><strong>August is a non-business month</strong> for court proceedings, except for matters the procedural laws treat as urgent.</li>
  <li><strong>24 December to 6 January</strong> is also non-business, both days included, since the 2022 reform of article 183 LOPJ (Organic Law 14/2022).</li>
  <li><strong>Grace period:</strong> a filing due on a given day can be submitted until 3 p.m. on the next business day (article 135 LEC).</li>
</ul>

<h3>Example: 20 business days across August</h3>
<p>Notification on <strong>Thursday 15 July 2027</strong>, 20 business days to respond.</p>
<ol class="steps">
  <li>July: Friday 16 is day 1, 19–23 July are days 2–6 and 26–30 July are days 7–11.</li>
  <li>August is skipped entirely.</li>
  <li>September: Wednesday 1 to Friday 3 are days 12–14, 6–10 September are days 15–19 and Monday 13 is day 20.</li>
</ol>
<p>The deadline ends on <strong>Monday 13 September 2027</strong>, and the grace period allows filing until 3 p.m. on Tuesday 14 September. If any of those days is a regional or local holiday where the court sits, it is skipped too.</p>

<h3>Example: across Christmas</h3>
<p>Notification on <strong>Thursday 17 December 2026</strong>, five business days. Days 1–4 are 18, 21, 22 and 23 December; 24 December to 6 January do not count; day 5 is <strong>Thursday 7 January 2027</strong>.</p>

<div class="callout">
  <p class="callout-title">Employment courts work differently</p>
  <p>Under article 43.4 of the ${ext(BOE.lrjs, "Labour Jurisdiction Act (LRJS)")}, August and 24 December to 6 January are non-business days in employment proceedings too, but not for dismissal claims and certain other actions. The 20-business-day limit to challenge a dismissal keeps running through August (Saturdays, Sundays and holidays still do not count).</p>
</div>

<h2>Tax payment deadlines</h2>
<p>Some deadlines are fixed dates rather than a number of days. For tax debts assessed by the tax authority, article 62.2 of the ${ext(BOE.lgt, "General Tax Act")} sets the voluntary payment period: if you are notified between the 1st and the 15th of the month, you can pay until the 20th of the following month; if between the 16th and the last day, until the 5th of the second following month. In both cases, if that day is not a business day, the deadline moves to the next business day.</p>

<h2>How to use the calculator for Spanish deadlines</h2>
<ul>
  <li>The <a href="/en/calculator/business-days/espana">Spain calculator</a> excludes Saturdays, Sundays and national holidays, and does not count the notification day. That matches the basic rule of article 30.</li>
  <li>It does not include regional or local holidays: check the calendar of your autonomous community and municipality.</li>
  <li>It does not skip August or 24 December–6 January. For court deadlines that cross those periods, count the days before the break, then continue from the first business day after it, as in the examples above.</li>
</ul>
`,
    es: `
<p>En España, «días hábiles» tiene un significado jurídico preciso, y no es el mismo en todos los ámbitos. Un plazo administrativo, uno judicial y el pago de una deuda tributaria se cuentan con reglas distintas: el sábado queda fuera en todos los casos, pero agosto, la Navidad y los festivos autonómicos se tratan de forma diferente. Esta guía resume las reglas generales y las aplica con ejemplos resueltos.</p>

<div class="callout warning">
  <p class="callout-title">No es asesoramiento jurídico</p>
  <p>Es una explicación general de las normas publicadas en el BOE. Cada procedimiento puede tener reglas propias. Para un plazo real, revisa la norma aplicable o consulta con un abogado, y no apures hasta el último día.</p>
</div>

<h2>Plazos administrativos (Ley 39/2015)</h2>
<p>El artículo 30 de la ${ext(BOE.lpac, "Ley 39/2015, del Procedimiento Administrativo Común")} fija las reglas para los procedimientos con las administraciones públicas:</p>
<ul>
  <li><strong>Los plazos por días son hábiles</strong> salvo que una ley diga expresamente que son naturales. Se excluyen sábados, domingos y festivos.</li>
  <li><strong>El cómputo empieza al día siguiente</strong> de la notificación o publicación.</li>
  <li><strong>Los plazos por meses o años</strong> se cuentan de fecha a fecha: terminan el mismo día del mes de vencimiento. Si ese día no existe (por ejemplo, el 30 de febrero), el plazo acaba el último día del mes.</li>
  <li><strong>Si el último día es inhábil</strong>, el plazo se prorroga al primer día hábil siguiente.</li>
  <li><strong>Los festivos autonómicos y locales cuentan.</strong> Si un día es hábil en el municipio o comunidad donde reside el interesado e inhábil donde tiene su sede el órgano, o al revés, se considera inhábil.</li>
</ul>
<p>Cada año el BOE publica la relación de fiestas laborales y, aparte, el calendario de días inhábiles a efectos de cómputo de plazos en la Administración General del Estado; cada comunidad autónoma publica el suyo.</p>

<h3>Ejemplo: 10 días hábiles</h3>
<p>Te notifican el <strong>miércoles 2 de diciembre de 2026</strong> y tienes 10 días hábiles para responder.</p>
<ol class="steps">
  <li>El cómputo empieza el jueves 3 de diciembre (día 1) y sigue el viernes 4 (día 2).</li>
  <li>El sábado 5 y el domingo 6 no cuentan. El Día de la Constitución (6 de diciembre) cae en domingo.</li>
  <li>El lunes 7 es el día 3 a nivel nacional. El martes 8 (Inmaculada Concepción) es festivo.</li>
  <li>Del miércoles 9 al viernes 11 son los días 4 a 6, y del lunes 14 al jueves 17, los días 7 a 10.</li>
</ol>
<p>El plazo termina el <strong>jueves 17 de diciembre de 2026</strong>. Ahora bien, en 2026 varias comunidades autónomas, entre ellas Madrid y Andalucía, trasladaron el Día de la Constitución al lunes 7. Si el 7 es festivo donde resides o donde está el órgano, el plazo acaba el <strong>viernes 18 de diciembre</strong>. La <a href="/es/calculator/business-days/espana">calculadora de España</a> da el resultado nacional (17 de diciembre); los festivos autonómicos y locales tienes que añadirlos tú.</p>

<h3>Ejemplo: un mes</h3>
<p>Notificación el <strong>viernes 29 de enero de 2027</strong> con un plazo de un mes. El día equivalente sería el 29 de febrero, que en 2027 no existe, así que el plazo acaba el 28 de febrero. Es domingo, de modo que pasa al <strong>lunes 1 de marzo de 2027</strong> (al martes 2 donde el 1 de marzo sea festivo autonómico, como suele ocurrir en Baleares).</p>

<h3>Presentaciones por registro electrónico</h3>
<p>El registro electrónico admite documentos todos los días, las 24 horas. Pero lo que se presenta en un día inhábil se entiende presentado en la primera hora del primer día hábil siguiente (artículo 31 de la Ley 39/2015): presentar un sábado no te da un día más.</p>

<h2>Plazos judiciales</h2>
<p>Los procesos judiciales se rigen por la ${ext(BOE.lopj, "Ley Orgánica del Poder Judicial (LOPJ)")} y por la ley procesal de cada orden, como la ${ext(BOE.lec, "Ley de Enjuiciamiento Civil (LEC)")}. Las diferencias clave respecto a los plazos administrativos son:</p>
<ul>
  <li><strong>Agosto es inhábil</strong> para las actuaciones judiciales, salvo las que las leyes procesales declaren urgentes.</li>
  <li><strong>Del 24 de diciembre al 6 de enero</strong>, ambos incluidos, también es inhábil desde la reforma del artículo 183 de la LOPJ por la Ley Orgánica 14/2022.</li>
  <li><strong>Día de gracia:</strong> un escrito que vence un día puede presentarse hasta las 15:00 del día hábil siguiente (artículo 135 de la LEC).</li>
</ul>

<h3>Ejemplo: 20 días hábiles con agosto de por medio</h3>
<p>Notificación el <strong>jueves 15 de julio de 2027</strong> con 20 días hábiles para contestar.</p>
<ol class="steps">
  <li>Julio: el viernes 16 es el día 1, del 19 al 23 son los días 2 a 6 y del 26 al 30, los días 7 a 11.</li>
  <li>Agosto no se cuenta.</li>
  <li>Septiembre: del miércoles 1 al viernes 3 son los días 12 a 14, del 6 al 10 los días 15 a 19 y el lunes 13 es el día 20.</li>
</ol>
<p>El plazo vence el <strong>lunes 13 de septiembre de 2027</strong>, y con el día de gracia el escrito puede presentarse hasta las 15:00 del martes 14. Si alguno de esos días es festivo autonómico o local en la sede del juzgado, también se salta.</p>

<h3>Ejemplo: con la Navidad de por medio</h3>
<p>Notificación el <strong>jueves 17 de diciembre de 2026</strong> con cinco días hábiles. Los días 1 a 4 son el 18, el 21, el 22 y el 23 de diciembre; del 24 de diciembre al 6 de enero no se cuenta, y el día 5 es el <strong>jueves 7 de enero de 2027</strong>.</p>

<div class="callout">
  <p class="callout-title">En lo laboral hay excepciones</p>
  <p>Según el artículo 43.4 de la ${ext(BOE.lrjs, "Ley Reguladora de la Jurisdicción Social (LRJS)")}, agosto y los días del 24 de diciembre al 6 de enero también son inhábiles en el orden social, pero no para las demandas por despido y algunas otras acciones. El plazo de 20 días hábiles para impugnar un despido sigue corriendo en agosto (los sábados, domingos y festivos siguen sin contar).</p>
</div>

<h2>Plazos de pago de deudas tributarias</h2>
<p>Algunos plazos no son un número de días, sino una fecha fija. Para las deudas liquidadas por la Administración, el artículo 62.2 de la ${ext(BOE.lgt, "Ley General Tributaria")} establece el periodo voluntario de pago: si la notificación llega entre el día 1 y el 15 del mes, puedes pagar hasta el día 20 del mes siguiente; si llega entre el 16 y el último día, hasta el día 5 del segundo mes posterior. En ambos casos, si ese día no es hábil, el plazo pasa al hábil siguiente.</p>

<h2>Cómo usar la calculadora con plazos españoles</h2>
<ul>
  <li>La <a href="/es/calculator/business-days/espana">calculadora de España</a> excluye sábados, domingos y festivos nacionales, y no cuenta el día de la notificación. Eso coincide con la regla básica del artículo 30.</li>
  <li>No incluye festivos autonómicos ni locales: revisa el calendario de tu comunidad y de tu municipio.</li>
  <li>No se salta agosto ni el periodo del 24 de diciembre al 6 de enero. Para plazos judiciales que los atraviesan, cuenta los días anteriores al parón y continúa desde el primer día hábil posterior, como en los ejemplos.</li>
</ul>
`,
  },
};
