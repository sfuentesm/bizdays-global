// ============================================
// BizDays Global — Data blocks for blog articles
// HTML fragments computed with the same functions as the calculator,
// so the figures in the articles always match the tool.
// ============================================

import type { Locale } from "@/types";
import {
  calculateEndDate,
  getCustomWeekendCountries,
  getHolidaysForYear,
  getMonthlyBusinessDays,
} from "@/lib/business-days";
import { getCountryPath, getLocalizedCountryName } from "@/lib/countries";
import {
  formatShortDate,
  formatWeekend,
  monthName,
  parseIsoDate,
} from "@/lib/date-format";
import { HOLIDAY_DATA_SOURCE } from "@/lib/data-source";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Link to a country calculator page with the localized country name. */
export function countryLink(code: string, locale: Locale, label?: string): string {
  const text = label ?? getLocalizedCountryName(code, locale);
  return `<a href="${getCountryPath(locale, code)}">${escapeHtml(text)}</a>`;
}

/** Inline list of country links: "Spain, Mexico and France". */
export function countryLinks(codes: string[], locale: Locale): string {
  const links = codes.map((code) => countryLink(code, locale));
  if (links.length < 2) return links.join("");
  const last = links.pop();
  return `${links.join(", ")} ${locale === "es" ? "y" : "and"} ${last}`;
}

function sourceNote(locale: Locale, extra?: string): string {
  const base =
    locale === "es"
      ? `Calculado con la misma lógica que la calculadora (festivos nacionales de ${HOLIDAY_DATA_SOURCE.library} ${HOLIDAY_DATA_SOURCE.version}). No incluye festivos regionales ni locales.`
      : `Computed with the same logic as the calculator (national holidays from ${HOLIDAY_DATA_SOURCE.library} ${HOLIDAY_DATA_SOURCE.version}). Regional and local holidays are not included.`;
  return `<p class="table-note">${base}${extra ? ` ${extra}` : ""}</p>`;
}

/**
 * Business days per month for several countries (months as rows,
 * countries as columns) with a yearly total.
 */
export function monthlyBusinessDaysTable(
  codes: string[],
  year: number,
  locale: Locale
): string {
  const data = codes.map((code) => getMonthlyBusinessDays(code, year));
  const head = codes
    .map((code) => `<th scope="col" class="num">${countryLink(code, locale)}</th>`)
    .join("");
  const rows = Array.from({ length: 12 }, (_, month) => {
    const cells = data.map((months) => `<td class="num">${months[month].businessDays}</td>`).join("");
    return `<tr><th scope="row">${escapeHtml(monthName(month, locale))}</th>${cells}</tr>`;
  }).join("");
  const totals = data
    .map((months) => `<td class="num">${months.reduce((sum, m) => sum + m.businessDays, 0)}</td>`)
    .join("");

  return `<div class="table-wrap"><table>
<caption>${locale === "es" ? `Días laborables por mes en ${year}` : `Business days per month in ${year}`}</caption>
<thead><tr><th scope="col">${locale === "es" ? "Mes" : "Month"}</th>${head}</tr></thead>
<tbody>${rows}</tbody>
<tfoot><tr><th scope="row">${locale === "es" ? "Total" : "Total"}</th>${totals}</tr></tfoot>
</table></div>${sourceNote(locale)}`;
}

/** Yearly totals for a list of countries, with their weekend. */
export function yearlyTotalsTable(codes: string[], year: number, locale: Locale): string {
  const rows = codes
    .map((code) => {
      const months = getMonthlyBusinessDays(code, year);
      const total = months.reduce((sum, m) => sum + m.businessDays, 0);
      const holidays = months.reduce((sum, m) => sum + m.weekdayHolidays, 0);
      return `<tr><th scope="row">${countryLink(code, locale)}</th><td>${escapeHtml(
        formatWeekend(code, locale)
      )}</td><td class="num">${holidays}</td><td class="num"><strong>${total}</strong></td></tr>`;
    })
    .join("");

  const head =
    locale === "es"
      ? `<th scope="col">País</th><th scope="col">Fin de semana</th><th scope="col" class="num">Festivos en día laborable</th><th scope="col" class="num">Días laborables</th>`
      : `<th scope="col">Country</th><th scope="col">Weekend</th><th scope="col" class="num">Holidays on working days</th><th scope="col" class="num">Business days</th>`;

  return `<div class="table-wrap"><table>
<caption>${locale === "es" ? `Días laborables en ${year} por país` : `Business days in ${year} by country`}</caption>
<thead><tr>${head}</tr></thead>
<tbody>${rows}</tbody>
</table></div>${sourceNote(locale)}`;
}

/** National public holidays of one country and year. */
export function holidayTable(code: string, year: number, locale: Locale): string {
  const holidays = getHolidaysForYear(code, year, locale);
  const rows = holidays
    .map((h) => {
      const note = h.substitute
        ? locale === "es"
          ? "Día trasladado u observado"
          : "Substitute / observed day"
        : h.onWeekend
          ? locale === "es"
            ? "Cae en fin de semana"
            : "Falls on a weekend"
          : "";
      return `<tr><td class="nowrap">${escapeHtml(
        formatShortDate(parseIsoDate(h.date), locale)
      )}</td><td>${escapeHtml(h.name)}</td><td class="muted">${note}</td></tr>`;
    })
    .join("");

  const head =
    locale === "es"
      ? `<th scope="col">Fecha</th><th scope="col">Festivo</th><th scope="col">Nota</th>`
      : `<th scope="col">Date</th><th scope="col">Holiday</th><th scope="col">Note</th>`;

  return `<div class="table-wrap"><table>
<caption>${
    locale === "es"
      ? `Festivos nacionales de ${escapeHtml(getLocalizedCountryName(code, locale))} en ${year}`
      : `National public holidays in ${escapeHtml(getLocalizedCountryName(code, locale))}, ${year}`
  }</caption>
<thead><tr>${head}</tr></thead>
<tbody>${rows}</tbody>
</table></div>${sourceNote(locale)}`;
}

/** Countries whose weekend is not Saturday–Sunday, as applied by the calculator. */
export function customWeekendTable(locale: Locale): string {
  const rows = getCustomWeekendCountries()
    .map(({ code }) => ({ code, name: getLocalizedCountryName(code, locale) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale))
    .map(
      ({ code }) =>
        `<tr><th scope="row">${countryLink(code, locale)}</th><td>${escapeHtml(
          formatWeekend(code, locale)
        )}</td></tr>`
    )
    .join("");

  const head =
    locale === "es"
      ? `<th scope="col">País</th><th scope="col">Días de descanso semanal</th>`
      : `<th scope="col">Country</th><th scope="col">Weekly rest days</th>`;

  return `<div class="table-wrap"><table>
<caption>${
    locale === "es"
      ? "Países con fin de semana distinto de sábado y domingo en BizDays Global"
      : "Countries with a weekend other than Saturday–Sunday in BizDays Global"
  }</caption>
<thead><tr>${head}</tr></thead>
<tbody>${rows}</tbody>
</table></div>`;
}

export interface WorkedExample {
  country: string;
  /** "YYYY-MM-DD" */
  start: string;
  days: number;
  /** Optional short label shown in the first column instead of the country */
  label?: string;
}

/** End date of a calculation, as the calculator would return it. */
export function exampleEndDate(country: string, start: string, days: number): Date {
  return calculateEndDate({
    startDate: parseIsoDate(start),
    businessDays: days,
    countryCode: country,
    includeSaturdays: false,
  }).endDate;
}

/** Table of calculator results: start date ± N business days per country. */
export function workedExamplesTable(
  examples: WorkedExample[],
  locale: Locale,
  caption?: string
): string {
  const rows = examples
    .map((ex) => {
      const result = calculateEndDate({
        startDate: parseIsoDate(ex.start),
        businessDays: ex.days,
        countryCode: ex.country,
        includeSaturdays: false,
        locale,
      });
      const skipped = result.skippedHolidays.length
        ? result.skippedHolidays
            .map((h) => `${escapeHtml(formatShortDate(h.date, locale, false))} (${escapeHtml(h.name)})`)
            .join("; ")
        : "—";
      const days = ex.days > 0 ? `+${ex.days}` : `${ex.days}`;
      return `<tr><th scope="row">${ex.label ? escapeHtml(ex.label) : countryLink(ex.country, locale)}</th><td class="nowrap">${escapeHtml(
        formatShortDate(parseIsoDate(ex.start), locale)
      )}</td><td class="num">${days}</td><td class="nowrap"><strong>${escapeHtml(
        formatShortDate(result.endDate, locale)
      )}</strong></td><td class="num">${result.skippedWeekends}</td><td class="muted">${skipped}</td></tr>`;
    })
    .join("");

  const head =
    locale === "es"
      ? `<th scope="col">País</th><th scope="col">Inicio</th><th scope="col" class="num">Días</th><th scope="col">Resultado</th><th scope="col" class="num">Días de fin de semana</th><th scope="col">Festivos saltados</th>`
      : `<th scope="col">Country</th><th scope="col">Start</th><th scope="col" class="num">Days</th><th scope="col">Result</th><th scope="col" class="num">Weekend days</th><th scope="col">Holidays skipped</th>`;

  return `<div class="table-wrap"><table>
${caption ? `<caption>${escapeHtml(caption)}</caption>` : ""}
<thead><tr>${head}</tr></thead>
<tbody>${rows}</tbody>
</table></div>${sourceNote(
    locale,
    locale === "es"
      ? "La fecha de inicio no se cuenta: el primer día contado es el siguiente día laborable."
      : "The start date is not counted: counting begins on the next business day."
  )}`;
}

/** Total business days in a year, as shown in the monthly tables. */
export function totalBusinessDays(country: string, year: number): number {
  return getMonthlyBusinessDays(country, year).reduce((sum, m) => sum + m.businessDays, 0);
}
