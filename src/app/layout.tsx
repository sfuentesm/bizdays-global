import type { Metadata } from "next";
import { headers } from "next/headers";
import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bizdaysglobal.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BizDays Global — Business Days Calculator",
    template: "%s | BizDays Global",
  },
  description:
    "Calculate business days, delivery dates and public holidays for 170+ countries.",
  applicationName: "BizDays Global",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const locale = requestHeaders.get("x-bizdays-locale") === "es" ? "es" : "en";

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
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
