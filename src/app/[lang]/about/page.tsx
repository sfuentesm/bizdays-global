import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { es as esLocale } from "date-fns/locale/es";
import { enGB } from "date-fns/locale/en-GB";
import { ArrowRight } from "lucide-react";

import { isValidLocale } from "@/lib/i18n";
import type { Locale } from "@/types";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { calculateEndDate, getCustomWeekendCountries } from "@/lib/business-days";
import { getCountryPath, getLocalizedCountryName } from "@/lib/countries";
import { getCountriesWithOfficialSources } from "@/lib/official-holiday-sources";
import { HOLIDAY_DATA_SOURCE, formatSourceDate } from "@/lib/data-source";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bizdaysglobal.com";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const locale = lang as Locale;
  const title =
    locale === "es"
      ? "Sobre el proyecto y las fuentes de datos"
      : "About the project and its data sources";
  const description =
    locale === "es"
      ? "Quién desarrolla BizDays Global, de dónde salen los festivos (date-holidays y fuentes oficiales), cómo se calcula cada fecha y qué limitaciones tiene."
      : "Who builds BizDays Global, where the holiday data comes from (date-holidays and official sources), how each date is calculated, and its limitations.";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/about`,
      languages: {
        en: `${SITE_URL}/en/about`,
        es: `${SITE_URL}/es/about`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/about`,
    },
  };
}

const WEEKDAY_NAMES: Record<Locale, string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-grey-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight text-grey-900">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-8 text-grey-600">{children}</div>
    </section>
  );
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const locale = lang as Locale;
  const isEs = locale === "es";
  const dateLocale = isEs ? esLocale : enGB;
  const src = HOLIDAY_DATA_SOURCE;

  // Worked example, computed with the same function as the calculator.
  const exampleStart = new Date(2026, 11, 24);
  const example = calculateEndDate({
    startDate: exampleStart,
    businessDays: 5,
    countryCode: "ES",
    includeSaturdays: false,
    locale,
  });
  const fmt = (d: Date) => format(d, isEs ? "EEEE d 'de' MMMM 'de' yyyy" : "EEEE d MMMM yyyy", { locale: dateLocale });

  const weekendCountries = getCustomWeekendCountries()
    .map(({ code, weekend }) => ({
      code,
      name: getLocalizedCountryName(code, locale),
      days: weekend.map((d) => WEEKDAY_NAMES[locale][d]).join(isEs ? " y " : " and "),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  const reviewedCountries = getCountriesWithOfficialSources()
    .map((code) => ({ code, name: getLocalizedCountryName(code, locale) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  const linkClass = "font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-800";

  return (
    <div className="bg-white">
      <AdSenseScript />
      <section className="bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-200/80">
            {isEs ? "Acerca de" : "About"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {isEs ? "Una calculadora pensada para trabajo real" : "A calculator built for real work"}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-primary-100/80">
            {isEs
              ? "BizDays Global nació para resolver un problema muy concreto: convertir plazos como «15 días laborables» en fechas reales, sin hojas de cálculo frágiles ni calendarios manuales difíciles de mantener."
              : "BizDays Global was created to solve one specific problem: turning lead times like “15 business days” into real dates without fragile spreadsheets or hard-to-maintain manual calendars."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 sm:py-20">
        <Section title={isEs ? "Quién está detrás" : "Who is behind BizDays Global"}>
          <p>
            {isEs
              ? "BizDays Global es un proyecto independiente desarrollado y mantenido por Sergio Fuentes, ingeniero de software titulado con experiencia profesional en desarrollo de aplicaciones. Él escribe el código, las guías del blog y los textos de las páginas de país."
              : "BizDays Global is an independent project built and maintained by Sergio Fuentes, a qualified software engineer with professional experience building applications. He writes the code, the blog guides and the country page texts."}
          </p>
          <p>
            {isEs
              ? "La herramienta es gratuita y se financia con publicidad. No hay cuentas de usuario ni funciones de pago. Los datos del titular figuran en el "
              : "The tool is free and funded by advertising. There are no user accounts and no paid features. The owner's details are listed in the "}
            <Link href={`/${locale}/legal/notice`} className={linkClass}>
              {isEs ? "aviso legal" : "legal notice"}
            </Link>
            {isEs ? ", y puedes escribir desde la página de " : ", and you can get in touch through the "}
            <Link href={`/${locale}/contact`} className={linkClass}>
              {isEs ? "contacto" : "contact page"}
            </Link>
            .
          </p>
        </Section>

        <Section title={isEs ? "De dónde salen los datos" : "Where the data comes from"}>
          <p>
            {isEs ? "Los festivos proceden de " : "Public holidays come from "}
            <a href={src.repositoryUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {src.library}
            </a>
            {isEs
              ? `, una librería de código abierto que recopila calendarios de festivos de más de 200 países y territorios. La web usa la versión ${src.version}, publicada el ${formatSourceDate(src.releasedAt, locale)} e incorporada al sitio el ${formatSourceDate(src.adoptedAt, locale)}. Los datos de la librería se distribuyen con licencia CC BY-SA.`
              : `, an open-source library that compiles holiday calendars for more than 200 countries and territories. The site uses version ${src.version}, published on ${formatSourceDate(src.releasedAt, locale)} and adopted on ${formatSourceDate(src.adoptedAt, locale)}. The library's data is distributed under a CC BY-SA licence.`}
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              {isEs
                ? "Solo se usan los festivos de tipo «público» (días inhábiles a nivel nacional). Los días opcionales, los festivos bancarios y las conmemoraciones que no son día libre no se descuentan."
                : "Only holidays of the “public” type (nationwide days off) are used. Optional days, bank-only holidays and observances that are not a day off are not deducted."}
            </li>
            <li>
              {isEs
                ? "Cuando la ley traslada un festivo que cae en fin de semana (por ejemplo, en Estados Unidos o Reino Unido) y la librería recoge ese día sustitutivo, también se descuenta."
                : "When the law moves a holiday that falls on a weekend (for example in the United States or the United Kingdom) and the library includes that substitute day, it is deducted too."}
            </li>
            <li>
              {isEs
                ? "Para revisar el calendario de los países principales usamos fuentes oficiales, que se enlazan en cada página con la fecha de revisión: "
                : "For the main countries, the calendar is reviewed against official sources, linked on each page with the review date: "}
              {reviewedCountries.map((c, i) => (
                <span key={c.code}>
                  <Link href={getCountryPath(locale, c.code)} className={linkClass}>
                    {c.name}
                  </Link>
                  {i < reviewedCountries.length - 1 ? ", " : "."}
                </span>
              ))}
            </li>
          </ul>
        </Section>

        <Section title={isEs ? "Cómo se calcula una fecha" : "How a date is calculated"}>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              {isEs
                ? "El día de inicio no cuenta. Se avanza (o se retrocede, si el número es negativo) día a día desde el siguiente."
                : "The start date is not counted. The count moves forward (or backward, for a negative number) one day at a time from the next day."}
            </li>
            <li>
              {isEs
                ? "Se saltan los días de fin de semana del país elegido. Si marcas «Incluir sábados como laborables», el sábado cuenta como día hábil."
                : "Days that are part of the selected country's weekend are skipped. If you tick “Include Saturdays as working days”, Saturday counts as a business day."}
            </li>
            <li>
              {isEs
                ? "Se saltan los festivos públicos de ese país que caen en un día laborable."
                : "Public holidays of that country that fall on a working day are skipped."}
            </li>
            <li>
              {isEs
                ? "Cuando se han contado todos los días hábiles, ese día es la fecha final."
                : "When all business days have been counted, that day is the end date."}
            </li>
          </ol>
          <p className="rounded-2xl bg-primary-50 p-4 text-sm leading-7 text-grey-700">
            {isEs
              ? `Ejemplo: sumar 5 días hábiles al ${fmt(exampleStart)} en España da el ${fmt(example.endDate)}. Por el camino se saltan ${example.skippedWeekends} días de fin de semana y ${example.skippedHolidays.length} festivos (${example.skippedHolidays.map((h) => h.name).join(" y ")}).`
              : `Example: adding 5 business days to ${fmt(exampleStart)} in Spain gives ${fmt(example.endDate)}. Along the way, ${example.skippedWeekends} weekend days and ${example.skippedHolidays.length} holidays (${example.skippedHolidays.map((h) => h.name).join(" and ")}) are skipped.`}
          </p>
          <p>
            {isEs
              ? "El fin de semana es sábado y domingo salvo en los países donde la ley fija otros días de descanso:"
              : "The weekend is Saturday and Sunday except in countries where the law sets other rest days:"}
          </p>
          <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {weekendCountries.map((c) => (
              <li key={c.code}>
                <span className="font-medium text-grey-900">{c.name}</span>: {c.days}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={isEs ? "Cómo se mantiene" : "How it is maintained"}>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              {isEs
                ? "La librería de festivos se actualiza periódicamente; la versión y la fecha de esta página cambian con cada actualización."
                : "The holiday library is updated periodically; the version and date shown on this page change with every update."}
            </li>
            <li>
              {isEs
                ? "Las fuentes oficiales de los países principales se revisan a mano y cada página muestra la fecha de la última revisión."
                : "Official sources for the main countries are reviewed by hand, and each page shows the date of the last review."}
            </li>
            <li>
              {isEs
                ? "Si encuentras un error, escríbenos desde la página de contacto: lo comprobamos con la fuente oficial y, si el fallo está en la librería, se comunica al proyecto date-holidays."
                : "If you find an error, write to us through the contact page: we check it against the official source and, if the issue is in the library, report it to the date-holidays project."}
            </li>
          </ul>
        </Section>

        <Section title={isEs ? "Limitaciones" : "Limitations"}>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              {isEs
                ? "Los festivos regionales, provinciales o locales no se descuentan, salvo que la librería los marque como nacionales. Las páginas de país indican los más importantes."
                : "Regional, state or local holidays are not deducted unless the library marks them as national. Country pages mention the most important ones."}
            </li>
            <li>
              {isEs
                ? "Los calendarios sectoriales (bancos, juzgados, bolsas) pueden tener reglas propias, como el mes de agosto inhábil en los juzgados españoles."
                : "Industry calendars (banks, courts, stock exchanges) may follow their own rules, such as August being non-working for Spanish courts."}
            </li>
            <li>
              {isEs
                ? "En algunos países con festivos que dependen de calendarios lunares o de decretos anuales, como la India, la librería solo incluye una parte de los días libres."
                : "In some countries whose holidays depend on lunar calendars or yearly decrees, such as India, the library only includes some of the days off."}
            </li>
            <li>
              {isEs
                ? "El resultado es una ayuda de planificación. Para plazos legales, bancarios o contractuales, confirma la fecha con el organismo competente."
                : "The result is a planning aid. For legal, banking or contractual deadlines, confirm the date with the relevant authority."}
            </li>
          </ul>
        </Section>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/${locale}#calculator`}
            className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-700 hover:-translate-y-px"
          >
            {isEs ? "Ir a la calculadora" : "Go to the calculator"}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 rounded-full border border-grey-200 bg-white px-6 py-3 text-sm font-semibold text-grey-700 transition-colors hover:border-primary-200 hover:text-primary-700"
          >
            {isEs ? "Ver las guías del blog" : "Read the blog guides"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
