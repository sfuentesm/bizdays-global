// ============================================
// BizDays Global — Holiday data provenance
// Shown on the About page and in country pages.
// Update when upgrading date-holidays (a test checks the version).
// ============================================

export const HOLIDAY_DATA_SOURCE = {
  library: "date-holidays",
  version: "3.40.1",
  /** npm publication date of that version */
  releasedAt: "2026-12-05",
  /** Date the site switched to that version */
  adoptedAt: "2026-12-07",
  repositoryUrl: "https://github.com/commenthol/date-holidays",
  npmUrl: "https://www.npmjs.com/package/date-holidays",
  /** As declared in the package: ISC for code, CC BY-SA for holiday data */
  license: "ISC + CC BY-SA",
} as const;

export function formatSourceDate(isoDate: string, locale: "en" | "es"): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(
    locale === "es" ? "es-ES" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
  );
}
