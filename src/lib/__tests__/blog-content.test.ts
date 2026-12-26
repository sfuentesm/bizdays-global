import { describe, it, expect } from "vitest";
import { format } from "date-fns";
import { blogPosts, getAllPostSlugs } from "../blog";
import { calculateEndDate, getMonthlyBusinessDays } from "../business-days";
import { getSupportedCountries } from "../countries";
import { prepareArticleHtml } from "../article-html";
import { COUNTRY_GUIDES } from "../country-guides";

/** Result of start + n business days as "YYYY-MM-DD". */
function add(country: string, start: string, days: number): string {
  const result = calculateEndDate({
    startDate: new Date(`${start}T00:00:00`),
    businessDays: days,
    countryCode: country,
    includeSaturdays: false,
  });
  return format(result.endDate, "yyyy-MM-dd");
}

const month = (country: string, year: number, m: number) =>
  getMonthlyBusinessDays(country, year)[m - 1].businessDays;

/**
 * The article prose quotes these results. If the holiday data changes,
 * this test fails so the text can be reviewed.
 */
describe("figures quoted in blog articles", () => {
  it.each([
    ["ES", "2026-12-02", 10, "2026-12-17"], // Spain legal deadlines
    ["US", "2026-11-02", 17, "2026-11-27"], // between two dates
    ["US", "2026-11-23", 3, "2026-11-27"], // Excel WORKDAY
    ["ES", "2026-12-01", 30, "2027-01-18"], // Excel DIA.LAB / Net 30
    ["SA", "2027-02-25", 1, "2027-02-28"], // Friday–Saturday weekend
    ["DE", "2027-03-25", 2, "2027-03-31"], // 2027 holidays guide
    ["US", "2027-03-25", 2, "2027-03-29"],
    ["ES", "2027-01-04", -1, "2026-12-31"], // bank business days
    ["ES", "2027-10-29", 1, "2027-11-02"],
    ["GB", "2026-12-14", 3, "2026-12-17"], // delivery dates
    ["GB", "2026-12-14", 5, "2026-12-21"],
    ["ES", "2026-12-14", 3, "2026-12-17"],
    ["ES", "2026-12-14", 5, "2026-12-21"],
    ["ES", "2026-12-24", 5, "2027-01-04"],
  ])("%s %s %+d → %s", (country, start, days, expected) => {
    expect(add(country, start, days)).toBe(expected);
  });

  it("monthly figures", () => {
    expect(month("ES", 2026, 12)).toBe(21);
    expect(month("US", 2026, 11)).toBe(19); // 18 between 2–27 Nov + Mon 30 Nov
    expect(month("ES", 2027, 3)).toBe(22);
    expect(month("GB", 2027, 3)).toBe(21);
    expect(month("GB", 2027, 4)).toBe(22);
    expect(month("DE", 2027, 5)).toBe(19);
    expect(month("FR", 2027, 5)).toBe(19);
    expect(month("US", 2027, 12)).toBe(21);
    expect(month("SA", 2027, 3)).toBe(20);
  });
});

describe("blog content integrity", () => {
  const slugs = new Set(getAllPostSlugs());
  const countrySlugs = new Set(getSupportedCountries().map((c) => c.slug));

  it("country pages only link to existing guides", () => {
    for (const slug of Object.keys(COUNTRY_GUIDES)) expect(slugs.has(slug), slug).toBe(true);
  });

  it("has unique slugs and valid related posts", () => {
    expect(slugs.size).toBe(blogPosts.length);
    for (const post of blogPosts) {
      for (const related of post.related ?? []) {
        expect(slugs.has(related), `${post.slug} → ${related}`).toBe(true);
      }
    }
  });

  it.each(blogPosts.map((p) => [p.slug, p] as const))("%s: both locales are complete", (_slug, post) => {
    for (const locale of ["en", "es"] as const) {
      const body = post.body[locale];
      expect(body).not.toMatch(/undefined|NaN|\[object/);
      expect(prepareArticleHtml(body).headings.length).toBeGreaterThanOrEqual(3);
      expect(post.title[locale].length).toBeGreaterThan(10);
      expect(post.description[locale].length).toBeLessThanOrEqual(260);
    }
    expect(post.author).toBe("Sergio Fuentes");
  });

  it.each(blogPosts.map((p) => [p.slug, p] as const))("%s: internal links resolve", (_slug, post) => {
    for (const locale of ["en", "es"] as const) {
      const hrefs = [...post.body[locale].matchAll(/href="(\/[^"#]*)/g)].map((m) => m[1]);
      for (const href of hrefs) {
        expect(href.startsWith(`/${locale}`), `${post.slug} (${locale}): ${href}`).toBe(true);
        const blog = href.match(/^\/(?:en|es)\/blog\/([^/]+)$/);
        if (blog) expect(slugs.has(blog[1]), href).toBe(true);
        const country = href.match(/^\/(?:en|es)\/calculator\/business-days\/([^/]+)$/);
        if (country) expect(countrySlugs.has(country[1]), href).toBe(true);
      }
    }
  });
});
