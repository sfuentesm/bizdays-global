// ============================================
// [lang] Root Layout — renders <html lang> from the URL segment
// (no request headers), so every page can be prerendered and served
// from the CDN cache instead of rendering on each request.
// ============================================

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "../globals.css";

import { isValidLocale, getDictionary, locales } from "@/lib/i18n";
import { generateBaseMetadata, SITE_URL } from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import type { Locale } from "@/types";

/** Regenerate prerendered pages at most once a day ("current year", next holiday). */
export const revalidate = 86400;

interface LangLayoutProps {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  return {
    ...generateBaseMetadata(lang),
    applicationName: "BizDays Global",
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "32x32" }],
      apple: "/apple-touch-icon.png",
    },
  };
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <html lang={locale}>
      <head>
        {/* Google AdSense verification */}
        <meta name="google-adsense-account" content="ca-pub-6215000381628193" />
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#2563eb" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "BizDays Global",
                url: SITE_URL,
                inLanguage: ["en", "es"],
              },
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "BizDays Global",
                url: SITE_URL,
                logo: `${SITE_URL}/images/logo/logo-512.png`,
                founder: { "@type": "Person", name: "Sergio Fuentes" },
              },
            ]),
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Header lang={locale} nav={dict.nav} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict.common.footer} lang={locale} />
      </body>
    </html>
  );
}
