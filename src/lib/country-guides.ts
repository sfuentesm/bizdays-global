// ============================================
// Blog guides linked from country pages.
// Titles live here (not imported from the blog module) so country pages
// do not load every article and its computed tables.
// blog-content.test.ts checks that these slugs exist.
// ============================================

import type { Locale } from "@/types";

export const COUNTRY_GUIDES: Record<string, Record<Locale, string>> = {
  "spain-business-days-legal-deadlines": {
    en: "Business days in Spain: legal and administrative deadlines",
    es: "Días hábiles en España: plazos administrativos y judiciales",
  },
  "friday-saturday-weekend-countries": {
    en: "Countries with a Friday–Saturday weekend",
    es: "Países con fin de semana de viernes y sábado",
  },
  "business-days-in-2027": {
    en: "Business days in 2027 by month and country",
    es: "Días laborables en 2027 por mes y país",
  },
  "how-to-calculate-business-days-between-two-dates": {
    en: "How to calculate business days between two dates",
    es: "Cómo calcular días laborables entre dos fechas",
  },
  "business-days-in-excel-and-google-sheets": {
    en: "Business days in Excel and Google Sheets",
    es: "Días laborables en Excel y Google Sheets",
  },
};

