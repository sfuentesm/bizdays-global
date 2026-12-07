// ============================================
// BizDays Global — Localized date helpers
// ============================================

import { format } from "date-fns";
import { enGB } from "date-fns/locale/en-GB";
import { es } from "date-fns/locale/es";
import type { Locale } from "@/types";
import { getWeekendDays } from "@/lib/business-days";

export const DATE_FNS_LOCALES = { en: enGB, es } as const;

const WEEKDAY_NAMES: Record<Locale, string[]> = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
};

export function weekdayName(day: number, locale: Locale): string {
  return WEEKDAY_NAMES[locale][day];
}

/** "Saturday and Sunday" / "viernes y sábado" — ordered starting on Monday. */
export function formatWeekend(countryCode: string, locale: Locale): string {
  const days = [...getWeekendDays(countryCode)].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  return days.map((d) => weekdayName(d, locale)).join(locale === "es" ? " y " : " and ");
}

/** Parse "YYYY-MM-DD" as a local date. */
export function parseIsoDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00`);
}

/** "Thu 1 Jan 2026" / "jue 1 ene 2026" */
export function formatShortDate(date: Date, locale: Locale, withYear = true): string {
  return format(date, withYear ? "EEE d MMM yyyy" : "EEE d MMM", {
    locale: DATE_FNS_LOCALES[locale],
  });
}

/** "Thursday 1 January 2026" / "jueves 1 de enero de 2026" */
export function formatLongDate(date: Date, locale: Locale): string {
  return format(
    date,
    locale === "es" ? "EEEE d 'de' MMMM 'de' yyyy" : "EEEE d MMMM yyyy",
    { locale: DATE_FNS_LOCALES[locale] }
  );
}

export function monthName(month: number, locale: Locale): string {
  return format(new Date(2026, month, 1), "LLLL", { locale: DATE_FNS_LOCALES[locale] });
}

/** "7 December 2026" / "7 de diciembre de 2026" from "YYYY-MM-DD". */
export function formatIsoDateLong(isoDate: string, locale: Locale): string {
  return format(
    parseIsoDate(isoDate),
    locale === "es" ? "d 'de' MMMM 'de' yyyy" : "d MMMM yyyy",
    { locale: DATE_FNS_LOCALES[locale] }
  );
}
