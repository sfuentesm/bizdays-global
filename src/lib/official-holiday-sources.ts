import type { CountryCode, Locale } from "@/types";

export interface OfficialHolidaySource {
  authority: string;
  url: string;
  scope: string;
  /** Last date the link and its content were checked (YYYY-MM-DD) */
  reviewedAt: string;
}

interface SourceDefinition {
  authority: string;
  url: string;
  scope: Record<Locale, string>;
  reviewedAt: string;
}

const sources: Record<string, SourceDefinition[]> = {
  US: [
    {
      authority: "U.S. Office of Personnel Management (OPM)",
      url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/",
      scope: {
        en: "The 11 federal holidays and the observed day when one falls on a Saturday (preceding Friday) or Sunday (following Monday).",
        es: "Los 11 festivos federales y el día en que se observan cuando caen en sábado (viernes anterior) o domingo (lunes siguiente).",
      },
      reviewedAt: "2026-12-07",
    },
    {
      authority: "Federal Reserve Board — Holidays Observed (K.8)",
      url: "https://www.federalreserve.gov/aboutthefed/k8.htm",
      scope: {
        en: "Days when Federal Reserve Banks are closed, which drive ACH and Fedwire settlement dates.",
        es: "Días en que cierran los bancos de la Reserva Federal, que determinan las fechas de liquidación de ACH y Fedwire.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  GB: [
    {
      authority: "GOV.UK — UK bank holidays",
      url: "https://www.gov.uk/bank-holidays",
      scope: {
        en: "Bank holidays for England and Wales, Scotland and Northern Ireland, including substitute days.",
        es: "Festivos bancarios de Inglaterra y Gales, Escocia e Irlanda del Norte, con los días sustitutivos.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  ES: [
    {
      authority: "Boletín Oficial del Estado — Estatuto de los Trabajadores",
      url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430",
      scope: {
        en: "Legal basis for public holidays (article 37.2: up to 14 a year, two of them local) and working time.",
        es: "Base legal de las fiestas laborales (artículo 37.2: hasta 14 al año, dos de ellas locales) y de la jornada.",
      },
      reviewedAt: "2026-11-09",
    },
    {
      authority: "BOE — Fiestas laborales 2026 (BOE-A-2025-21667)",
      url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-21667",
      scope: {
        en: "Official 2026 list of national and regional holidays, including the regions that move 1 November and 6 December to Monday. The 2027 list was published in the BOE on 13 October 2026.",
        es: "Lista oficial de fiestas nacionales y autonómicas de 2026, con las comunidades que trasladan al lunes el 1 de noviembre y el 6 de diciembre. La de 2027 se publicó en el BOE el 13 de octubre de 2026.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  MX: [
    {
      authority: "Cámara de Diputados — Ley Federal del Trabajo",
      url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf",
      scope: {
        en: "Mandatory rest days (article 74), weekly rest (article 69) and pay for working on a rest day (article 75).",
        es: "Días de descanso obligatorio (artículo 74), descanso semanal (artículo 69) y pago por trabajar en día de descanso (artículo 75).",
      },
      reviewedAt: "2026-11-09",
    },
  ],
  FR: [
    {
      authority: "Service-Public.gouv.fr",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2405",
      scope: {
        en: "The 11 legal holidays, the 1 May rule, Alsace-Moselle holidays and what happens when a holiday falls on a day off.",
        es: "Los 11 festivos legales, la regla del 1 de mayo, los festivos de Alsacia-Mosela y qué ocurre si un festivo cae en día no laborable.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  DE: [
    {
      authority: "Gesetze im Internet — Arbeitszeitgesetz § 9",
      url: "https://www.gesetze-im-internet.de/arbzg/__9.html",
      scope: {
        en: "Ban on work on Sundays and public holidays; the holidays themselves are set by each federal state.",
        es: "Prohibición de trabajar en domingos y festivos; los festivos los fija cada estado federado.",
      },
      reviewedAt: "2026-11-09",
    },
  ],
  IT: [
    {
      authority: "Normattiva — Legge 27 maggio 1949, n. 260",
      url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1949-05-27;260",
      scope: {
        en: "National list of public holidays.",
        es: "Lista nacional de festivos.",
      },
      reviewedAt: "2026-11-09",
    },
    {
      authority: "Normattiva — Legge 8 ottobre 2025, n. 151",
      url: "https://www.normattiva.it/eli/id/2025/10/10/25G00153/ORIGINAL",
      scope: {
        en: "Restores 4 October (Saint Francis of Assisi) as a national holiday from 2026.",
        es: "Recupera el 4 de octubre (San Francisco de Asís) como festivo nacional desde 2026.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  BR: [
    {
      authority: "Planalto — Lei nº 662/1949",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l0662.htm",
      scope: {
        en: "Federal law listing the national holidays.",
        es: "Ley federal con la lista de festivos nacionales.",
      },
      reviewedAt: "2026-11-09",
    },
    {
      authority: "Planalto — Lei nº 14.759/2023",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm",
      scope: {
        en: "Makes 20 November (National Day of Zumbi and Black Awareness) a national holiday.",
        es: "Declara festivo nacional el 20 de noviembre (Día Nacional de Zumbi y de la Conciencia Negra).",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  CA: [
    {
      authority: "Government of Canada — Federal labour standards",
      url: "https://www.canada.ca/en/services/jobs/workplace/federal-labour-standards/vacations-holidays.html",
      scope: {
        en: "The 10 general holidays for employees of federally regulated employers under the Canada Labour Code.",
        es: "Los 10 festivos generales para empleados de empresas reguladas a nivel federal según el Código del Trabajo de Canadá.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  AU: [
    {
      authority: "Fair Work Ombudsman — Public holidays",
      url: "https://www.fairwork.gov.au/employment-conditions/public-holidays",
      scope: {
        en: "National public holidays under the National Employment Standards and links to each state's list.",
        es: "Festivos nacionales según las National Employment Standards y enlaces a la lista de cada estado.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
  IN: [
    {
      authority: "Reserve Bank of India — Holiday matrix",
      url: "https://www.rbi.org.in/Scripts/HolidayMatrixDisplay.aspx",
      scope: {
        en: "Bank holidays by RBI regional office; banks are also closed on the second and fourth Saturdays.",
        es: "Festivos bancarios por oficina regional del RBI; los bancos cierran además el segundo y el cuarto sábado.",
      },
      reviewedAt: "2026-12-07",
    },
  ],
};

export function getOfficialHolidaySources(
  countryCode: CountryCode,
  locale: Locale
): OfficialHolidaySource[] {
  return (sources[countryCode.toUpperCase()] ?? []).map((source) => ({
    authority: source.authority,
    url: source.url,
    scope: source.scope[locale],
    reviewedAt: source.reviewedAt,
  }));
}

/** Country codes that have reviewed official sources. */
export function getCountriesWithOfficialSources(): string[] {
  return Object.keys(sources);
}
