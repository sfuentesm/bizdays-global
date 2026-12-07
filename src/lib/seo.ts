// ============================================
// BizDays Global — SEO Helpers
// Metadata generation & JSON-LD
// ============================================

import type { Metadata } from "next";
import type { Locale } from "@/types";
import { getDictionary } from "@/lib/i18n";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bizdaysglobal.com";

export const SITE_NAME = "BizDays Global";

/** Last substantive update of the site-wide pages (home, about). */
export const SITE_CONTENT_UPDATED = "2026-12-07";

const OG_IMAGES: Record<Locale, string> = {
  en: "/images/og/og-default.png",
  es: "/images/og/og-es.png",
};

/** Absolute URL for a path such as "/en/blog". */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/**
 * hreflang alternates for a page that exists in both locales.
 * `pathWithoutLocale` starts with "/" or is "" for the home page.
 * x-default points to the English version.
 */
export function localeAlternates(pathWithoutLocale: string) {
  return {
    en: absoluteUrl(`/en${pathWithoutLocale}`),
    es: absoluteUrl(`/es${pathWithoutLocale}`),
    "x-default": absoluteUrl(`/en${pathWithoutLocale}`),
  };
}

interface PageMetadataInput {
  locale: Locale;
  /** Path without the locale prefix: "" (home), "/about", "/blog/slug"… */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is instead of appending "| BizDays Global" */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noindex?: boolean;
}

/**
 * Complete, consistent metadata for a page: canonical, hreflang (+x-default),
 * Open Graph and Twitter all describe the same page.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noindex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(`/${locale}${path}`);
  const image = absoluteUrl(OG_IMAGES[locale]);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: localeAlternates(path),
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: locale === "es" ? "es_ES" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_ES",
      title: socialTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }],
      ...(type === "article"
        ? { publishedTime, modifiedTime, authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    robots: noindex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

/**
 * Base metadata for the [lang] layout and the home page.
 */
export function generateBaseMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    ...buildPageMetadata({
      locale,
      path: "",
      title: dict.meta.title,
      description: dict.meta.description,
    }),
    title: {
      default: dict.meta.title,
      template: `%s | ${SITE_NAME}`,
    },
    authors: [{ name: "Sergio Fuentes", url: absoluteUrl(`/${locale}/about`) }],
    creator: "Sergio Fuentes",
    metadataBase: new URL(SITE_URL),
  };
}

/**
 * Country page metadata.
 */
export function generateCountryMetadata(
  locale: Locale,
  countryName: string,
  countrySlug: string,
  noindex: boolean
): Metadata {
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: `/calculator/business-days/${countrySlug}`,
    title: dict.meta.titleTemplate.replace(/{country}/g, countryName),
    description: dict.meta.descriptionTemplate.replace(/{country}/g, countryName),
    noindex,
  });
}

// ── JSON-LD ─────────────────────────────────

export interface BreadcrumbItem {
  name: string;
  /** Path including locale, e.g. "/en/blog" */
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webApplicationJsonLd({
  locale,
  path,
  name,
  description,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

/** Localized name of the home page for breadcrumbs. */
export function homeCrumb(locale: Locale): BreadcrumbItem {
  return { name: locale === "es" ? "Inicio" : "Home", path: `/${locale}` };
}
