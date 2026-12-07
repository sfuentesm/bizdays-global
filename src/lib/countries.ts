// ============================================
// BizDays Global — Country Helpers
// Maps ISO codes to readable names using date-holidays
// ============================================

import Holidays from "date-holidays";
import type { Country, CountryCode, Locale } from "@/types";

// Indexing strategy:
// Keep a small, high-quality subset of country pages indexable (the ones with
// country-specific editorial content). The rest remain accessible to users but
// are marked noindex.
export const INDEXABLE_COUNTRY_CODES = [
  "US", "GB", "ES", "MX", "FR", "DE", "IT", "BR", "CA", "AU", "IN",
] as const;
const INDEXABLE_COUNTRY_CODE_SET = new Set<string>(INDEXABLE_COUNTRY_CODES);

export function isIndexableCountryCode(code: string): boolean {
  return INDEXABLE_COUNTRY_CODE_SET.has(code.toUpperCase());
}

/** Cached list of supported countries (native names from date-holidays) */
let cachedCountries: Country[] | null = null;
const cachedLocalized: Partial<Record<Locale, Country[]>> = {};

function stripDiacritics(input: string): string {
  // Converts e.g. "España" -> "Espana", "Côte d’Ivoire" -> "Cote d’Ivoire"
  // NFKD helps decompose more characters than NFD.
  return input.normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

function legacyCountryNameToSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

const displayNames: Partial<Record<Locale, Intl.DisplayNames>> = {};

/**
 * Localized country name from the ISO code (e.g. "DE" → "Germany" / "Alemania").
 * Falls back to the native name provided by date-holidays.
 */
export function getLocalizedCountryName(code: CountryCode, locale: Locale): string {
  try {
    displayNames[locale] ??= new Intl.DisplayNames([locale], {
      type: "region",
      fallback: "none",
    });
    const name = displayNames[locale]!.of(code.toUpperCase());
    if (name && name !== code.toUpperCase()) return name;
  } catch {
    // Intl not available or unknown code — use the fallback below.
  }
  return getCountryName(code);
}

/**
 * Get the slug-friendly version of a country name.
 * e.g., "United States of America" → "united-states-of-america"
 */
export function countryNameToSlug(name: string): string {
  const asciiName = stripDiacritics(name);
  return asciiName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/**
 * Stable URL slug for a country. Existing slugs are derived from the native
 * name in date-holidays; names in non-Latin scripts (which would produce an
 * empty slug) use the English name instead.
 */
function buildCountrySlug(code: string, nativeName: string): string {
  const slug = countryNameToSlug(nativeName).replace(/^-+|-+$/g, "");
  if (/[a-z0-9]/.test(slug)) return countryNameToSlug(nativeName);
  return countryNameToSlug(getLocalizedCountryName(code, "en"));
}

/**
 * Get all countries supported by date-holidays (native names).
 * Results are cached after the first call.
 */
export function getSupportedCountries(): Country[] {
  if (cachedCountries) return cachedCountries;

  const hd = new Holidays();
  const countries = hd.getCountries();

  cachedCountries = Object.entries(countries)
    .map(([code, name]) => {
      // Sanitise names: strip leading apostrophes / special chars from date-holidays data
      const cleanName = (name as string).replace(/^['‘’\\]+/, "");
      return {
        code: code.toUpperCase(),
        name: cleanName,
        slug: buildCountrySlug(code, cleanName),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return cachedCountries;
}

/**
 * Countries with names in the requested language, sorted for that language.
 * Use this for anything shown to users (selector, headings, links).
 */
export function getCountriesForLocale(locale: Locale): Country[] {
  const cached = cachedLocalized[locale];
  if (cached) return cached;

  const localized = getSupportedCountries()
    .map((c) => ({ ...c, name: getLocalizedCountryName(c.code, locale) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  cachedLocalized[locale] = localized;
  return localized;
}

/**
 * Get a country name by its ISO code (native name from date-holidays).
 */
export function getCountryName(code: CountryCode): string {
  const country = getSupportedCountries().find(
    (c) => c.code.toUpperCase() === code.toUpperCase()
  );
  return country?.name ?? code;
}

/**
 * Check if a country code is supported.
 */
export function isValidCountryCode(code: string): boolean {
  const countries = getSupportedCountries();
  return countries.some((c) => c.code.toUpperCase() === code.toUpperCase());
}

/** URL slug for a country code. */
export function getCountrySlug(code: CountryCode): string {
  const country = getSupportedCountries().find(
    (c) => c.code.toUpperCase() === code.toUpperCase()
  );
  return country?.slug ?? code.toLowerCase();
}

/** Path of a country calculator page. */
export function getCountryPath(locale: Locale, code: CountryCode): string {
  return `/${locale}/calculator/business-days/${getCountrySlug(code)}`;
}

/**
 * Find a country by its slug.
 */
export function getCountryBySlug(slug: string): Country | undefined {
  return getSupportedCountries().find((c) => c.slug === slug);
}

/**
 * Legacy slug lookup (pre-diacritic normalization).
 * Useful to redirect old slugs to the new canonical slug.
 */
export function getCountryByLegacySlug(slug: string): Country | undefined {
  const countries = getSupportedCountries();
  return countries.find((c) => legacyCountryNameToSlug(c.name) === slug);
}

/**
 * Generate all country slugs for static generation.
 */
export function getAllCountrySlugs(): Array<{ slug: string; code: string; name: string }> {
  return getSupportedCountries().map((c) => ({
    slug: c.slug ?? countryNameToSlug(c.name),
    code: c.code,
    name: c.name,
  }));
}
