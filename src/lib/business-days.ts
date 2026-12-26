// ============================================
// BizDays Global — Business Days Calculator
// Pure logic, no UI dependencies
// ============================================

import { addDays, format, differenceInCalendarDays } from "date-fns";
import Holidays from "date-holidays";
import type { CalculatorInput, CalculatorResult, Locale, SkippedHoliday } from "@/types";

/** Day indexes as returned by Date#getDay(): 0 = Sunday … 6 = Saturday. */
const SUNDAY = 0;
const FRIDAY = 5;
const SATURDAY = 6;

const DEFAULT_WEEKEND: readonly number[] = [SATURDAY, SUNDAY];

/**
 * Countries whose official weekly rest days differ from Saturday–Sunday.
 * Only countries available in date-holidays are listed. Sub-national
 * exceptions (e.g. some Malaysian states) are not modelled.
 */
const WEEKEND_BY_COUNTRY: Record<string, readonly number[]> = {
  // Friday–Saturday
  BD: [FRIDAY, SATURDAY], // Bangladesh
  BH: [FRIDAY, SATURDAY], // Bahrain
  DZ: [FRIDAY, SATURDAY], // Algeria
  EG: [FRIDAY, SATURDAY], // Egypt
  IL: [FRIDAY, SATURDAY], // Israel
  LY: [FRIDAY, SATURDAY], // Libya
  SA: [FRIDAY, SATURDAY], // Saudi Arabia
  SD: [FRIDAY, SATURDAY], // Sudan
  // Friday only (Iranian Labour Law, art. 62)
  IR: [FRIDAY],
  // Friday and Sunday
  BN: [FRIDAY, SUNDAY], // Brunei
};

/**
 * Weekly rest days for a country (0 = Sunday … 6 = Saturday).
 */
export function getWeekendDays(countryCode: string): readonly number[] {
  return WEEKEND_BY_COUNTRY[countryCode.toUpperCase()] ?? DEFAULT_WEEKEND;
}

/**
 * Effective weekend once the "Saturday is a working day" option is applied.
 */
function getEffectiveWeekend(countryCode: string, includeSaturdays: boolean): Set<number> {
  const weekend = new Set(getWeekendDays(countryCode));
  if (includeSaturdays) weekend.delete(SATURDAY);
  return weekend;
}

const holidaysInstances = new Map<string, Holidays>();

/** One date-holidays instance per country and locale (they are read-only after setup). */
function createHolidays(countryCode: string, locale?: Locale): Holidays {
  const key = `${countryCode.toUpperCase()}|${locale ?? ""}`;
  const cached = holidaysInstances.get(key);
  if (cached) return cached;
  const holidays = locale
    ? new Holidays(countryCode.toUpperCase(), { languages: [locale] })
    : new Holidays(countryCode.toUpperCase());
  // By default date-holidays evaluates dates in the country's own time zone,
  // so local midnight in Madrid or UTC would be read as the previous day in
  // e.g. New York. We work with calendar dates, so treat every date as local
  // (documented behaviour of setTimezone(undefined)).
  holidays.setTimezone(undefined as unknown as string);
  holidaysInstances.set(key, holidays);
  return holidays;
}

/** Memoize a pure computation by key (results are treated as read-only). */
function memoize<T>(cache: Map<string, T>, key: string, compute: () => T): T {
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const value = compute();
  cache.set(key, value);
  return value;
}

const holidaysForYearCache = new Map<string, PublicHoliday[]>();
const monthlyCache = new Map<string, MonthlyBusinessDays[]>();

/**
 * Check if a given date is a public holiday for the specified country.
 * Returns the holiday name if it is, or null otherwise.
 */
function getHolidayName(date: Date, holidays: Holidays): string | null {
  const result = holidays.isHoliday(date);
  if (!result) return null;

  // date-holidays returns an array of holiday objects
  const publicHolidays = Array.isArray(result)
    ? result.filter((h) => h.type === "public")
    : [];

  return publicHolidays.length > 0 ? publicHolidays[0].name : null;
}

/**
 * Determine if a date should be skipped (non-working day).
 */
function isNonWorkingDay(
  date: Date,
  holidays: Holidays,
  weekend: Set<number>
): { skip: boolean; holidayName: string | null } {
  if (weekend.has(date.getDay())) {
    return { skip: true, holidayName: null };
  }

  const holidayName = getHolidayName(date, holidays);
  if (holidayName) {
    return { skip: true, holidayName };
  }

  return { skip: false, holidayName: null };
}

/**
 * Calculate the end date after adding/subtracting business days.
 *
 * @param input - Calculator input parameters
 * @returns Calculator result with end date and details
 */
export function calculateEndDate(input: CalculatorInput): CalculatorResult {
  const { startDate, businessDays, countryCode, includeSaturdays, locale } = input;

  const holidays = createHolidays(countryCode, locale);
  const weekend = getEffectiveWeekend(countryCode, includeSaturdays);

  const direction = businessDays >= 0 ? 1 : -1;
  let remainingDays = Math.abs(businessDays);
  let currentDate = new Date(startDate);
  let skippedWeekends = 0;
  const skippedHolidays: SkippedHoliday[] = [];

  while (remainingDays > 0) {
    currentDate = addDays(currentDate, direction);

    const { skip, holidayName } = isNonWorkingDay(currentDate, holidays, weekend);

    if (skip) {
      if (holidayName) {
        // Avoid duplicating holiday names for the same date
        const alreadyTracked = skippedHolidays.some(
          (h) => format(h.date, "yyyy-MM-dd") === format(currentDate, "yyyy-MM-dd")
        );
        if (!alreadyTracked) {
          skippedHolidays.push({
            date: new Date(currentDate),
            name: holidayName,
          });
        }
      } else {
        skippedWeekends++;
      }
      continue; // Don't count this day
    }

    remainingDays--;
  }

  const totalCalendarDays = Math.abs(
    differenceInCalendarDays(currentDate, startDate)
  );

  const summary = buildSummary(skippedWeekends, skippedHolidays);

  return {
    endDate: currentDate,
    totalCalendarDays,
    skippedWeekends,
    skippedHolidays,
    summary,
  };
}

/**
 * Build a human-readable summary of skipped days.
 * Accepts optional i18n strings for localization.
 */
interface SummaryStrings {
  summarySkipped: string;
  summaryWeekendDays: string;
  summaryHolidays: string;
  summaryNone: string;
  summaryAnd: string;
  /** Optional explicit plurals (default: singular + "s") */
  summaryWeekendDaysPlural?: string;
  summaryHolidaysPlural?: string;
}

export function buildSummary(
  skippedWeekends: number,
  skippedHolidays: SkippedHoliday[],
  strings?: SummaryStrings
): string {
  const s = strings ?? {
    summarySkipped: "Skipped",
    summaryWeekendDays: "weekend day",
    summaryHolidays: "holiday",
    summaryNone: "No weekends or holidays were skipped.",
    summaryAnd: "and",
  };

  const weekendLabel = (n: number) =>
    n === 1 ? s.summaryWeekendDays : s.summaryWeekendDaysPlural ?? `${s.summaryWeekendDays}s`;
  const holidayLabel = (n: number) =>
    n === 1 ? s.summaryHolidays : s.summaryHolidaysPlural ?? `${s.summaryHolidays}s`;

  const parts: string[] = [];

  if (skippedWeekends > 0) {
    parts.push(`${skippedWeekends} ${weekendLabel(skippedWeekends)}`);
  }

  if (skippedHolidays.length > 0) {
    const holidayNames = skippedHolidays.map((h) => h.name).join(", ");
    parts.push(
      `${skippedHolidays.length} ${holidayLabel(skippedHolidays.length)} (${holidayNames})`
    );
  }

  if (parts.length === 0) {
    return s.summaryNone;
  }

  return `${s.summarySkipped} ${parts.join(` ${s.summaryAnd} `)}.`;
}

export interface PublicHoliday {
  /** "YYYY-MM-DD" */
  date: string;
  name: string;
  /** True when date-holidays marks the day as an observed/substitute day */
  substitute: boolean;
  /** True when the date falls on the country's weekly rest day */
  onWeekend: boolean;
}

/**
 * Get all public holidays for a country in a given year.
 * Names are returned in the requested locale when a translation exists.
 */
export function getHolidaysForYear(
  countryCode: string,
  year: number,
  locale?: Locale
): PublicHoliday[] {
  return memoize(holidaysForYearCache, `${countryCode.toUpperCase()}|${year}|${locale ?? ""}`, () =>
    computeHolidaysForYear(countryCode, year, locale)
  );
}

function computeHolidaysForYear(
  countryCode: string,
  year: number,
  locale?: Locale
): PublicHoliday[] {
  const holidays = createHolidays(countryCode, locale);
  const weekend = new Set(getWeekendDays(countryCode));

  return holidays
    .getHolidays(year)
    .filter((h) => h.type === "public")
    .map((h) => {
      const date = h.date.split(" ")[0]; // "YYYY-MM-DD"
      const day = new Date(`${date}T00:00:00`).getDay();
      return {
        date,
        name: h.name,
        substitute: Boolean(h.substitute),
        onWeekend: weekend.has(day),
      };
    });
}

export interface MonthlyBusinessDays {
  /** 0-based month index */
  month: number;
  businessDays: number;
  /** Public holidays that fall on a working weekday in that month */
  weekdayHolidays: number;
}

/**
 * Count business days per month: weekdays outside the country's weekend,
 * minus public holidays (including observed/substitute days and every day of
 * multi-day holidays) that fall on a working day. Uses the same holiday check
 * as the calculator.
 */
export function getMonthlyBusinessDays(
  countryCode: string,
  year: number
): MonthlyBusinessDays[] {
  return memoize(monthlyCache, `${countryCode.toUpperCase()}|${year}`, () =>
    computeMonthlyBusinessDays(countryCode, year)
  );
}

function computeMonthlyBusinessDays(countryCode: string, year: number): MonthlyBusinessDays[] {
  const weekend = new Set(getWeekendDays(countryCode));
  // Same holiday check as the calculator, so multi-day holidays
  // (e.g. Eid spanning several days) are counted consistently.
  const holidays = createHolidays(countryCode);

  const months: MonthlyBusinessDays[] = Array.from({ length: 12 }, (_, month) => ({
    month,
    businessDays: 0,
    weekdayHolidays: 0,
  }));

  for (let d = new Date(year, 0, 1); d.getFullYear() === year; d = addDays(d, 1)) {
    if (weekend.has(d.getDay())) continue;
    const entry = months[d.getMonth()];
    if (getHolidayName(d, holidays)) {
      entry.weekdayHolidays++;
    } else {
      entry.businessDays++;
    }
  }

  return months;
}

/** Countries whose weekend differs from Saturday–Sunday, with their rest days. */
export function getCustomWeekendCountries(): Array<{ code: string; weekend: readonly number[] }> {
  return Object.entries(WEEKEND_BY_COUNTRY).map(([code, weekend]) => ({ code, weekend }));
}
