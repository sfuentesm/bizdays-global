import { describe, it, expect } from "vitest";
import { calculateEndDate, getMonthlyBusinessDays } from "../business-days";

/**
 * Regression: date-holidays evaluates Date objects in the country's own time
 * zone by default, which shifted holidays by one day for countries west of the
 * runtime (e.g. US holidays read from a Madrid or UTC server). The calculator
 * works with calendar dates, so holidays must match on the local date.
 */
describe("holiday detection is independent of the runtime time zone", () => {
  it("skips Thanksgiving on its actual date (US, 26 Nov 2026)", () => {
    const result = calculateEndDate({
      startDate: new Date(2026, 10, 23), // Mon 23 Nov 2026
      businessDays: 3,
      countryCode: "US",
      includeSaturdays: false,
    });
    // Tue 24, Wed 25, Thu 26 = Thanksgiving (skip) → Fri 27
    expect(result.endDate.getDate()).toBe(27);
    expect(result.skippedHolidays.map((h) => h.date.getDate())).toEqual([26]);
  });

  it("skips the observed Independence Day (US, Fri 3 Jul 2026)", () => {
    const result = calculateEndDate({
      startDate: new Date(2026, 6, 2), // Thu 2 Jul 2026
      businessDays: 1,
      countryCode: "US",
      includeSaturdays: false,
    });
    // Fri 3 Jul is the observed holiday, Sat 4 / Sun 5 weekend → Mon 6 Jul
    expect(result.endDate.getMonth()).toBe(6);
    expect(result.endDate.getDate()).toBe(6);
  });

  it("monthly totals count every day of multi-day holidays like the calculator", () => {
    // Saudi Arabia, March 2027: Eid al-Fitr spans several days.
    const march = getMonthlyBusinessDays("SA", 2027)[2];
    let calendarCount = 0;
    for (let d = 1; d <= 31; d++) {
      const r = calculateEndDate({
        startDate: new Date(2027, 2, d - 1),
        businessDays: 1,
        countryCode: "SA",
        includeSaturdays: false,
      });
      if (r.endDate.getMonth() === 2 && r.endDate.getDate() === d) calendarCount++;
    }
    expect(march.businessDays).toBe(calendarCount);
    expect(march.weekdayHolidays).toBeGreaterThan(1);
  });
});
