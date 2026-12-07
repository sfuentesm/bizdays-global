// ============================================
// Country page sections (server components)
// All figures are computed with the same functions
// the calculator uses (src/lib/business-days.ts).
// ============================================

import Link from "next/link";
import type { ReactNode } from "react";

import type { Locale } from "@/types";
import type { MonthlyBusinessDays, PublicHoliday } from "@/lib/business-days";
import type { CountryProfile } from "@/lib/country-profiles";
import type { OfficialHolidaySource } from "@/lib/official-holiday-sources";
import {
  formatLongDate,
  formatShortDate,
  monthName,
  parseIsoDate,
} from "@/lib/date-format";
import { HOLIDAY_DATA_SOURCE, formatSourceDate } from "@/lib/data-source";

export function SectionCard({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 rounded-xl border border-grey-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-grey-900">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-grey-600">{children}</div>
    </section>
  );
}

// ── Key facts ───────────────────────────────

export function CountryKeyFacts({
  locale,
  weekend,
  year,
  holidayCount,
  businessDays,
  nextHoliday,
}: {
  locale: Locale;
  weekend: string;
  year: number;
  holidayCount: number;
  businessDays: number;
  nextHoliday?: PublicHoliday;
}) {
  const es = locale === "es";
  const facts = [
    { label: es ? "Fin de semana" : "Weekend", value: weekend },
    { label: es ? `Festivos públicos ${year}` : `Public holidays ${year}`, value: String(holidayCount) },
    { label: es ? `Días hábiles ${year}` : `Business days ${year}`, value: String(businessDays) },
    {
      label: es ? "Próximo festivo" : "Next holiday",
      value: nextHoliday
        ? `${formatShortDate(parseIsoDate(nextHoliday.date), locale)} · ${nextHoliday.name}`
        : "—",
    },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.label} className="rounded-lg border border-grey-200 bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wide text-grey-500">{fact.label}</dt>
          <dd className="mt-1 font-semibold text-grey-900">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// ── Holiday table ───────────────────────────

export function HolidayTable({
  locale,
  countryName,
  year,
  holidays,
}: {
  locale: Locale;
  countryName: string;
  year: number;
  holidays: PublicHoliday[];
}) {
  const es = locale === "es";
  if (holidays.length === 0) return null;

  return (
    <SectionCard
      id="holidays"
      title={es ? `Festivos públicos en ${countryName} (${year})` : `Public holidays in ${countryName} (${year})`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-grey-100 text-left text-grey-500">
              <th className="py-2 pr-4 font-medium">{es ? "Fecha" : "Date"}</th>
              <th className="py-2 pr-4 font-medium">{es ? "Festivo" : "Holiday"}</th>
              <th className="py-2 font-medium">{es ? "Nota" : "Note"}</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((h) => (
              <tr key={`${h.date}-${h.name}`} className="border-b border-grey-50 align-top">
                <td className="whitespace-nowrap py-2 pr-4 text-grey-600">
                  {formatShortDate(parseIsoDate(h.date), locale, false)}
                </td>
                <td className="py-2 pr-4 text-grey-900">{h.name}</td>
                <td className="py-2 text-xs text-grey-500">
                  {h.substitute
                    ? es
                      ? "Día observado / sustitutivo"
                      : "Observed / substitute day"
                    : h.onWeekend
                      ? es
                        ? "Cae en fin de semana"
                        : "Falls on the weekend"
                      : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

// ── Holidays on weekends ────────────────────

export function WeekendHolidays({
  locale,
  countryName,
  byYear,
  rule,
}: {
  locale: Locale;
  countryName: string;
  byYear: Array<{ year: number; holidays: PublicHoliday[] }>;
  rule?: string;
}) {
  const es = locale === "es";

  return (
    <SectionCard
      id="weekend-holidays"
      title={
        es
          ? `Festivos que caen en fin de semana en ${countryName}`
          : `Holidays that fall on a weekend in ${countryName}`
      }
    >
      {rule ? <p>{rule}</p> : (
        <p>
          {es
            ? "Si la ley traslada un festivo que cae en fin de semana y date-holidays recoge ese día sustitutivo, la calculadora también lo descuenta. Si no aparece en la tabla, el festivo no se recupera en un día laborable."
            : "If the law moves a holiday that falls on a weekend and date-holidays includes that substitute day, the calculator deducts it too. If no substitute appears in the table, the holiday is not made up on a working day."}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {byYear.map(({ year, holidays }) => {
          const onWeekend = holidays.filter((h) => h.onWeekend && !h.substitute);
          const substitutes = holidays.filter((h) => h.substitute);
          return (
            <div key={year} className="rounded-lg bg-grey-50 p-4">
              <h3 className="font-semibold text-grey-900">{year}</h3>
              {onWeekend.length === 0 ? (
                <p className="mt-1">
                  {es ? "Ningún festivo cae en fin de semana." : "No holiday falls on a weekend."}
                </p>
              ) : (
                <ul className="mt-1 space-y-1">
                  {onWeekend.map((h) => (
                    <li key={h.date + h.name}>
                      <span className="text-grey-900">{h.name}</span>:{" "}
                      {formatShortDate(parseIsoDate(h.date), locale, false)}
                    </li>
                  ))}
                </ul>
              )}
              {substitutes.length > 0 && (
                <p className="mt-2 text-xs text-grey-500">
                  {es ? "Días sustitutivos descontados: " : "Substitute days deducted: "}
                  {substitutes
                    .map((h) => formatShortDate(parseIsoDate(h.date), locale, false))
                    .join(", ")}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}

// ── Business days per month ─────────────────

export function MonthlyBusinessDaysTable({
  locale,
  countryName,
  years,
  weekend,
}: {
  locale: Locale;
  countryName: string;
  years: Array<{ year: number; months: MonthlyBusinessDays[] }>;
  weekend: string;
}) {
  const es = locale === "es";
  const total = (months: MonthlyBusinessDays[]) => months.reduce((s, m) => s + m.businessDays, 0);

  return (
    <SectionCard
      id="business-days-per-month"
      title={
        es
          ? `Días hábiles por mes en ${countryName} (${years.map((y) => y.year).join(" y ")})`
          : `Business days per month in ${countryName} (${years.map((y) => y.year).join(" and ")})`
      }
    >
      <p>
        {es
          ? `Días del mes menos el fin de semana (${weekend}) y los festivos públicos que caen en día laborable. Son los mismos datos que usa la calculadora; los festivos regionales no están descontados.`
          : `Days in the month minus the weekend (${weekend}) and the public holidays that fall on a working day. These are the same data the calculator uses; regional holidays are not deducted.`}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-grey-100 text-left text-grey-500">
              <th className="py-2 pr-4 font-medium">{es ? "Mes" : "Month"}</th>
              {years.map(({ year }) => (
                <th key={year} className="py-2 pr-4 text-right font-medium">
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years[0].months.map((m) => (
              <tr key={m.month} className="border-b border-grey-50">
                <td className="py-1.5 pr-4 capitalize text-grey-700">{monthName(m.month, locale)}</td>
                {years.map(({ year, months }) => {
                  const entry = months[m.month];
                  return (
                    <td key={year} className="py-1.5 pr-4 text-right tabular-nums text-grey-900">
                      {entry.businessDays}
                      {entry.weekdayHolidays > 0 && (
                        <span className="ml-1 text-xs text-grey-400">
                          (−{entry.weekdayHolidays})
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="font-semibold">
              <td className="py-2 pr-4 text-grey-900">{es ? "Total" : "Total"}</td>
              {years.map(({ year, months }) => (
                <td key={year} className="py-2 pr-4 text-right tabular-nums text-grey-900">
                  {total(months)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-grey-500">
        {es
          ? "Entre paréntesis, festivos descontados ese mes."
          : "In brackets, holidays deducted that month."}
      </p>
    </SectionCard>
  );
}

// ── Editorial profile ───────────────────────

export function CountryProfileSections({
  locale,
  countryName,
  profile,
}: {
  locale: Locale;
  countryName: string;
  profile: CountryProfile;
}) {
  const es = locale === "es";
  return (
    <>
      <SectionCard
        id="work-week"
        title={es ? `Semana laboral y días hábiles en ${countryName}` : `Work week and business days in ${countryName}`}
      >
        <p>{profile.workWeek[locale]}</p>
        <p>{profile.notes[locale]}</p>
      </SectionCard>
      <SectionCard
        id="regional-holidays"
        title={es ? "Festivos regionales y locales" : "Regional and local holidays"}
      >
        <p>{profile.regional[locale]}</p>
      </SectionCard>
    </>
  );
}

// ── Worked example ──────────────────────────

export function WorkedExample({
  locale,
  countryName,
  start,
  end,
  businessDays,
  skippedWeekends,
  skippedHolidays,
}: {
  locale: Locale;
  countryName: string;
  start: Date;
  end: Date;
  businessDays: number;
  skippedWeekends: number;
  skippedHolidays: string[];
}) {
  const es = locale === "es";
  return (
    <SectionCard id="example" title={es ? "Ejemplo de cálculo" : "Worked example"}>
      <p>
        {es
          ? `Sumar ${businessDays} días hábiles al ${formatLongDate(start, locale)} en ${countryName} da como resultado el ${formatLongDate(end, locale)}. Por el camino se saltan ${skippedWeekends} días de fin de semana`
          : `Adding ${businessDays} business days to ${formatLongDate(start, locale)} in ${countryName} gives ${formatLongDate(end, locale)}. Along the way, ${skippedWeekends} weekend days`}
        {skippedHolidays.length > 0
          ? es
            ? ` y ${skippedHolidays.length} ${skippedHolidays.length === 1 ? "festivo" : "festivos"} (${skippedHolidays.join(", ")}).`
            : ` and ${skippedHolidays.length} ${skippedHolidays.length === 1 ? "holiday" : "holidays"} (${skippedHolidays.join(", ")}) are skipped.`
          : es
            ? " y ningún festivo."
            : " and no holidays are skipped."}
      </p>
      <p>
        {es
          ? "El día de inicio no cuenta. Para contar hacia atrás (por ejemplo, para saber cuándo enviar algo), introduce un número negativo en la calculadora."
          : "The start date is not counted. To count backward (for example, to find when to ship something), enter a negative number in the calculator."}
      </p>
    </SectionCard>
  );
}

// ── Official sources ────────────────────────

export function OfficialSourcesList({
  locale,
  sources,
}: {
  locale: Locale;
  sources: OfficialHolidaySource[];
}) {
  const es = locale === "es";
  if (sources.length === 0) return null;
  return (
    <SectionCard id="sources" title={es ? "Fuentes oficiales" : "Official sources"}>
      <ul className="space-y-3">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 underline underline-offset-4"
            >
              {source.authority}
            </a>
            <p>{source.scope}</p>
            <p className="text-xs text-grey-500">
              {es ? "Comprobada el " : "Checked on "}
              {formatSourceDate(source.reviewedAt, locale)}
            </p>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}

// ── Data, method and the single disclaimer ──

export function DataAndMethod({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const src = HOLIDAY_DATA_SOURCE;
  return (
    <section className="rounded-xl border border-primary-100 bg-primary-50/60 p-6 text-sm leading-7 text-grey-700">
      <h2 className="text-lg font-semibold text-grey-900">
        {es ? "Datos y método" : "Data and method"}
      </h2>
      <p className="mt-2">
        {es
          ? `Festivos públicos de date-holidays ${src.version} (incorporada el ${formatSourceDate(src.adoptedAt, locale)}). Página mantenida por Sergio Fuentes. Los festivos regionales, sectoriales o aprobados a última hora pueden no estar incluidos: para plazos legales, bancarios o contractuales, confirma la fecha con el organismo competente.`
          : `Public holidays from date-holidays ${src.version} (adopted on ${formatSourceDate(src.adoptedAt, locale)}). Page maintained by Sergio Fuentes. Regional, industry or last-minute holidays may be missing: for legal, banking or contractual deadlines, confirm the date with the relevant authority.`}
      </p>
      <Link
        href={`/${locale}/about`}
        className="mt-2 inline-block font-semibold text-primary-700 underline underline-offset-4"
      >
        {es ? "Cómo se calculan y mantienen los datos" : "How the data is calculated and maintained"}
      </Link>
    </section>
  );
}
