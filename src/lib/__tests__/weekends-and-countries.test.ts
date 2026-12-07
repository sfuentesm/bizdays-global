// ============================================
// BizDays Global — Weekend rules, localization & country slugs
// ============================================

import { describe, it, expect } from "vitest";
import {
  calculateEndDate,
  buildSummary,
  getWeekendDays,
  getHolidaysForYear,
  getMonthlyBusinessDays,
} from "@/lib/business-days";
import {
  getAllCountrySlugs,
  getCountryBySlug,
  getLocalizedCountryName,
} from "@/lib/countries";

describe("country weekend rules", () => {
  it("uses Saturday–Sunday by default", () => {
    expect([...getWeekendDays("US")].sort()).toEqual([0, 6]);
  });

  it("uses Friday–Saturday for Saudi Arabia", () => {
    expect([...getWeekendDays("SA")].sort()).toEqual([5, 6]);
  });

  it("skips Friday and Saturday in Saudi Arabia (Thu → Sun)", () => {
    const result = calculateEndDate({
      startDate: new Date(2026, 2, 5), // Thursday Mar 5, 2026
      businessDays: 1,
      countryCode: "SA",
      includeSaturdays: false,
    });
    expect(result.endDate.getDay()).toBe(0); // Sunday
    expect(result.endDate.getDate()).toBe(8);
    expect(result.skippedWeekends).toBe(2);
  });

  it("treats Saturday as working in a Friday–Saturday country when enabled", () => {
    const result = calculateEndDate({
      startDate: new Date(2026, 2, 5), // Thursday
      businessDays: 1,
      countryCode: "SA",
      includeSaturdays: true,
    });
    expect(result.endDate.getDay()).toBe(6); // Saturday
    expect(result.skippedWeekends).toBe(1);
  });

  it("counts Sunday as a working day in Israel", () => {
    const result = calculateEndDate({
      startDate: new Date(2026, 5, 11), // Thursday Jun 11, 2026
      businessDays: 1,
      countryCode: "IL",
      includeSaturdays: false,
    });
    expect(result.endDate.getDay()).toBe(0);
  });
});

describe("localized holiday names", () => {
  it("returns Spanish holiday names in English when requested", () => {
    const names = getHolidaysForYear("ES", 2026, "en").map((h) => h.name);
    expect(names).toContain("New Year’s Day");
  });

  it("marks observed (substitute) days", () => {
    const holidays = getHolidaysForYear("US", 2026, "en");
    const observed = holidays.find((h) => h.date === "2026-07-03");
    expect(observed?.substitute).toBe(true);
    const july4 = holidays.find((h) => h.date === "2026-07-04");
    expect(july4?.onWeekend).toBe(true);
  });

  it("uses explicit plurals when provided", () => {
    const summary = buildSummary(2, [], {
      summarySkipped: "Se omitieron",
      summaryWeekendDays: "día de fin de semana",
      summaryWeekendDaysPlural: "días de fin de semana",
      summaryHolidays: "festivo",
      summaryHolidaysPlural: "festivos",
      summaryNone: "",
      summaryAnd: "y",
    });
    expect(summary).toBe("Se omitieron 2 días de fin de semana.");
  });
});

describe("monthly business days", () => {
  it("matches a manual count for the US in 2026", () => {
    const months = getMonthlyBusinessDays("US", 2026);
    // January 2026: 22 weekdays, minus New Year's Day and MLK Day
    expect(months[0].businessDays).toBe(20);
    expect(months[0].weekdayHolidays).toBe(2);
    // Whole year: 261 weekdays minus 11 weekday public holidays
    const total = months.reduce((sum, m) => sum + m.businessDays, 0);
    expect(total).toBe(250);
  });
});

describe("country slugs and names", () => {
  it("gives every country a unique, non-empty slug", () => {
    const slugs = getAllCountrySlugs().map((c) => c.slug);
    expect(slugs.every((s) => /[a-z0-9]/.test(s))).toBe(true);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps existing slugs and adds English slugs for non-Latin names", () => {
    expect(getCountryBySlug("espana")?.code).toBe("ES");
    expect(getCountryBySlug("deutschland")?.code).toBe("DE");
    expect(getCountryBySlug("japan")?.code).toBe("JP");
    expect(getCountryBySlug("saudi-arabia")?.code).toBe("SA");
  });

  it("localizes country names", () => {
    expect(getLocalizedCountryName("DE", "en")).toBe("Germany");
    expect(getLocalizedCountryName("DE", "es")).toBe("Alemania");
  });
});

describe("holiday data provenance", () => {
  it("matches the installed date-holidays version", async () => {
    const { readFileSync } = await import("node:fs");
    const { HOLIDAY_DATA_SOURCE } = await import("@/lib/data-source");
    const pkg = JSON.parse(
      readFileSync("node_modules/date-holidays/package.json", "utf-8")
    ) as { version: string };
    expect(HOLIDAY_DATA_SOURCE.version).toBe(pkg.version);
  });
});

describe("indexable country pages", () => {
  it("have an editorial profile and official sources", async () => {
    const { INDEXABLE_COUNTRY_CODES } = await import("@/lib/countries");
    const { getCountryProfile } = await import("@/lib/country-profiles");
    const { getOfficialHolidaySources } = await import("@/lib/official-holiday-sources");
    for (const code of INDEXABLE_COUNTRY_CODES) {
      expect(getCountryProfile(code), code).toBeDefined();
      expect(getOfficialHolidaySources(code, "en").length, code).toBeGreaterThan(0);
    }
  });
});
