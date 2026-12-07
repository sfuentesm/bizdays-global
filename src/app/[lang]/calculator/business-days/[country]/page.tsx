// ============================================
// Country-specific Calculator Page
// /[lang]/calculator/business-days/[country]
// ============================================

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { format } from "date-fns";

import { isValidLocale, getDictionary, locales } from "@/lib/i18n";
import {
  breadcrumbJsonLd,
  generateCountryMetadata,
  homeCrumb,
  webApplicationJsonLd,
} from "@/lib/seo";
import {
  getCountriesForLocale,
  getCountryBySlug,
  getCountryByLegacySlug,
  getAllCountrySlugs,
  getCountryPath,
  getLocalizedCountryName,
  isIndexableCountryCode,
} from "@/lib/countries";
import {
  calculateEndDate,
  getHolidaysForYear,
  getMonthlyBusinessDays,
  getWeekendDays,
} from "@/lib/business-days";
import { getPostBySlug } from "@/lib/blog";
import type { BlogPost } from "@/types/blog";
import { getCountryProfile } from "@/lib/country-profiles";
import { getOfficialHolidaySources } from "@/lib/official-holiday-sources";
import { formatWeekend } from "@/lib/date-format";
import { CalculatorForm } from "@/components/calculator/calculator-form";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { AdSlot } from "@/components/ads/ad-slot";
import { AD_SLOTS } from "@/lib/ads";
import { JsonLd } from "@/components/seo/json-ld";
import {
  CountryKeyFacts,
  CountryProfileSections,
  DataAndMethod,
  HolidayTable,
  MonthlyBusinessDaysTable,
  OfficialSourcesList,
  WeekendHolidays,
  WorkedExample,
} from "@/components/country/country-sections";
import type { Locale } from "@/types";

interface CountryPageProps {
  params: Promise<{ lang: string; country: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((lang) =>
    getAllCountrySlugs().map((c) => ({ lang, country: c.slug }))
  );
}

export async function generateMetadata({ params }: CountryPageProps) {
  const { lang, country: countrySlug } = await params;
  if (!isValidLocale(lang)) return {};

  const countryData = getCountryBySlug(countrySlug);
  if (!countryData) return {};

  return generateCountryMetadata(
    lang,
    getLocalizedCountryName(countryData.code, lang),
    countrySlug,
    !isIndexableCountryCode(countryData.code)
  );
}

function hasCustomWeekend(code: string): boolean {
  const weekend = getWeekendDays(code);
  return !(weekend.length === 2 && weekend.includes(0) && weekend.includes(6));
}

/** Blog guides linked from a country page, most specific first. */
function getRelatedGuides(code: string): BlogPost[] {
  const slugs = [
    code === "ES" ? "spain-business-days-legal-deadlines" : null,
    hasCustomWeekend(code) ? "friday-saturday-weekend-countries" : null,
    "business-days-in-2027",
    "how-to-calculate-business-days-between-two-dates",
    "business-days-in-excel-and-google-sheets",
  ].filter((slug): slug is string => Boolean(slug));
  return slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => Boolean(post))
    .slice(0, 4);
}

export default async function CountryCalculatorPage({ params }: CountryPageProps) {
  const { lang, country: countrySlug } = await params;
  if (!isValidLocale(lang)) notFound();

  const locale = lang as Locale;
  const es = locale === "es";
  const dict = getDictionary(locale);
  const rawCountry = getCountryBySlug(countrySlug);

  if (!rawCountry) {
    const legacyCountry = getCountryByLegacySlug(countrySlug);
    if (legacyCountry) redirect(getCountryPath(locale, legacyCountry.code));
    notFound();
  }

  const code = rawCountry.code;
  const name = getLocalizedCountryName(code, locale);
  const indexable = isIndexableCountryCode(code);
  const profile = getCountryProfile(code);
  const sources = getOfficialHolidaySources(code, locale);
  const weekend = formatWeekend(code, locale);

  const today = new Date();
  const year = today.getFullYear();
  const years = [year, year + 1];
  const holidaysByYear = years.map((y) => ({ year: y, holidays: getHolidaysForYear(code, y, locale) }));
  const holidays = holidaysByYear[0].holidays;
  const monthly = years.map((y) => ({ year: y, months: getMonthlyBusinessDays(code, y) }));
  const businessDaysThisYear = monthly[0].months.reduce((s, m) => s + m.businessDays, 0);
  const weekdayHolidaysThisYear = monthly[0].months.reduce((s, m) => s + m.weekdayHolidays, 0);
  const todayIso = format(today, "yyyy-MM-dd");
  const nextHoliday = holidaysByYear
    .flatMap((y) => y.holidays)
    .find((h) => h.date >= todayIso && !h.onWeekend);

  const example = calculateEndDate({
    startDate: today,
    businessDays: 10,
    countryCode: code,
    includeSaturdays: false,
    locale,
  });

  const pagePath = getCountryPath(locale, code);

  // One FAQ list feeds both the visible section and the JSON-LD.
  const faq: Array<{ q: string; a: string }> = [
    {
      q: es
        ? `¿Cuántos días hábiles tiene ${year} en ${name}?`
        : `How many business days are there in ${year} in ${name}?`,
      a: es
        ? `Con los datos de la calculadora, ${year} tiene ${businessDaysThisYear} días hábiles en ${name}: los días que no son fin de semana (${weekend}) menos ${weekdayHolidaysThisYear} festivos públicos que caen en día laborable. Los festivos regionales no están descontados.`
        : `Using the calculator's data, ${year} has ${businessDaysThisYear} business days in ${name}: the days outside the weekend (${weekend}) minus ${weekdayHolidaysThisYear} public holidays that fall on a working day. Regional holidays are not deducted.`,
    },
    {
      q: es
        ? `¿Qué pasa si un festivo cae en fin de semana en ${name}?`
        : `What happens when a public holiday falls on a weekend in ${name}?`,
      a: (() => {
        const weekendNames = holidays.filter((h) => h.onWeekend && !h.substitute).map((h) => h.name);
        const substitutes = holidays.filter((h) => h.substitute).length;
        const list =
          weekendNames.length > 0
            ? es
              ? `En ${year} caen en fin de semana: ${weekendNames.join(", ")}. `
              : `In ${year}, these fall on a weekend: ${weekendNames.join(", ")}. `
            : es
              ? `En ${year} ningún festivo cae en fin de semana. `
              : `In ${year}, no holiday falls on a weekend. `;
        const rule =
          substitutes > 0
            ? es
              ? `La calculadora descuenta ${substitutes} ${substitutes === 1 ? "día sustitutivo" : "días sustitutivos"} de ese año. `
              : `The calculator deducts ${substitutes} substitute ${substitutes === 1 ? "day" : "days"} that year. `
            : es
              ? "Los datos no incluyen días sustitutivos ese año, así que no se descuenta ningún día adicional. "
              : "The data has no substitute days that year, so no extra day is deducted. ";
        const more = es
          ? "La sección «Festivos que caen en fin de semana» explica la regla del país."
          : "The “Holidays that fall on a weekend” section explains the country's rule.";
        return list + rule + more;
      })(),
    },
    {
      q: es ? "¿Se incluyen los festivos regionales?" : "Are regional holidays included?",
      a: profile
        ? es
          ? "No. La calculadora usa el calendario nacional; la sección «Festivos regionales y locales» resume los principales que habría que añadir."
          : "No. The calculator uses the national calendar; the “Regional and local holidays” section lists the main ones you may need to add."
        : es
          ? "No. La calculadora usa el calendario nacional; los festivos de regiones, provincias o municipios deben comprobarse con la autoridad local."
          : "No. The calculator uses the national calendar; holidays of regions, provinces or municipalities should be checked with the local authority.",
    },
    {
      q: es ? "¿Se pueden contar días hábiles hacia atrás?" : "Can I count business days backward?",
      a: es
        ? "Sí. Introduce un número negativo de días para contar hacia atrás desde la fecha de inicio, por ejemplo para saber cuándo hay que enviar algo para que llegue a tiempo."
        : "Yes. Enter a negative number of days to count backward from the start date, for example to find when something must be shipped to arrive on time.",
    },
  ];

  const jsonLd = [
    webApplicationJsonLd({
      locale,
      path: pagePath,
      name: es ? `Calculadora de días hábiles — ${name}` : `Business days calculator — ${name}`,
      description: dict.meta.descriptionTemplate.replace(/{country}/g, name),
    }),
    breadcrumbJsonLd([
      homeCrumb(locale),
      { name: es ? `Días hábiles en ${name}` : `Business days in ${name}`, path: pagePath },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      {indexable && <AdSenseScript />}
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-8 sm:px-6">
        <header className="space-y-3 text-center">
          <h1 className="text-2xl font-bold text-grey-900 sm:text-3xl">
            {es ? `Calculadora de días laborables — ${name}` : `Business Days Calculator — ${name}`}
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-6 text-grey-600">
            {profile
              ? profile.intro[locale]
              : es
                ? `Calcula días hábiles en ${name} con su fin de semana (${weekend}) y los ${holidays.length} festivos públicos de ${year}.`
                : `Calculate business days in ${name} using its weekend (${weekend}) and the ${holidays.length} public holidays of ${year}.`}
          </p>
        </header>

        <CalculatorForm
          countries={getCountriesForLocale(locale)}
          dict={dict.calculator}
          lang={locale}
          defaultCountryCode={code}
        />

        <CountryKeyFacts
          locale={locale}
          weekend={weekend}
          year={year}
          holidayCount={holidays.length}
          businessDays={businessDaysThisYear}
          nextHoliday={nextHoliday}
        />

        <HolidayTable locale={locale} countryName={name} year={year} holidays={holidays} />

        {indexable && (
          <AdSlot slot={AD_SLOTS.country} label={es ? "Publicidad" : "Advertisement"} />
        )}

        <WeekendHolidays
          locale={locale}
          countryName={name}
          byYear={holidaysByYear}
          rule={profile?.weekendHolidays[locale]}
        />

        <MonthlyBusinessDaysTable locale={locale} countryName={name} years={monthly} weekend={weekend} />

        {profile && <CountryProfileSections locale={locale} countryName={name} profile={profile} />}

        <WorkedExample
          locale={locale}
          countryName={name}
          start={today}
          end={example.endDate}
          businessDays={10}
          skippedWeekends={example.skippedWeekends}
          skippedHolidays={example.skippedHolidays.map((h) => h.name)}
        />

        <OfficialSourcesList locale={locale} sources={sources} />

        <section className="rounded-xl border border-grey-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-grey-900">
            {es ? "Preguntas frecuentes" : "Frequently asked questions"}
          </h2>
          <div className="mt-4 divide-y divide-grey-100">
            {faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="cursor-pointer text-sm font-medium text-grey-900 group-open:text-primary-700">
                  {item.q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-grey-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <DataAndMethod locale={locale} />

        <section className="rounded-xl border border-grey-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-grey-900">
            {es ? "Guías relacionadas" : "Related guides"}
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {getRelatedGuides(code).map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/${locale}/blog/${guide.slug}`}
                  className="font-medium text-primary-700 hover:text-primary-800"
                >
                  {guide.title[locale]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${locale}`} className="font-medium text-primary-700 hover:text-primary-800">
                {es ? "Calculadora para otros países" : "Calculator for other countries"}
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
