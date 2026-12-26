// ============================================
// Blog Article — /[lang]/blog/[slug]
// ============================================

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, RefreshCw, Tag, User } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from "@/lib/blog";
import { prepareArticleHtml, readingMinutes } from "@/lib/article-html";
import { formatIsoDateLong } from "@/lib/date-format";
import { locales } from "@/lib/i18n";
import type { Locale } from "@/types";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { AdSlot } from "@/components/ads/ad-slot";
import { AD_SLOTS } from "@/lib/ads";

import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, homeCrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

/** Unknown slugs are a 404 without rendering (and without loading every article). */
export const dynamicParams = false;

/* ── Static params ── */
export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  const params: { lang: string; slug: string }[] = [];
  for (const lang of locales) {
    for (const slug of slugs) {
      params.push({ lang, slug });
    }
  }
  return params;
}

/* ── Metadata ── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const post = getPostBySlug(slug);
  if (!post) return {};

  const locale = lang as Locale;

  return {
    ...buildPageMetadata({
      locale,
      path: `/blog/${post.slug}`,
      title: post.title[locale],
      description: post.description[locale],
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      noindex: post.noindex,
    }),
    keywords: post.keywords,
    authors: [{ name: post.author, url: absoluteUrl(`/${locale}/about`) }],
  };
}

/* ── Page ── */
export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const post = getPostBySlug(slug);
  if (!post) notFound();

  const locale = lang as Locale;
  const isEs = locale === "es";
  const { html, headings } = prepareArticleHtml(post.body[locale]);
  const minutes = readingMinutes(html);
  const related = getRelatedPosts(post);
  const wasUpdated = post.updatedAt !== post.publishedAt;

  const articleUrl = absoluteUrl(`/${locale}/blog/${post.slug}`);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title[locale],
    description: post.description[locale],
    inLanguage: locale,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: absoluteUrl(locale === "es" ? "/images/og/og-es.png" : "/images/og/og-default.png"),
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: "Software Engineer",
      url: absoluteUrl(`/${locale}/about`),
    },
    publisher: {
      "@type": "Organization",
      name: "BizDays Global",
      logo: { "@type": "ImageObject", url: absoluteUrl("/images/logo/logo-512.png") },
    },
    mainEntityOfPage: articleUrl,
  };
  const breadcrumbs = breadcrumbJsonLd([
    homeCrumb(locale),
    { name: "Blog", path: `/${locale}/blog` },
    { name: post.title[locale], path: `/${locale}/blog/${post.slug}` },
  ]);

  return (
    <>
      <AdSenseScript />
      <JsonLd data={[articleJsonLd, breadcrumbs]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Back link */}
          <Link
            href={`/${locale}/blog`}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {locale === "es" ? "Volver al blog" : "Back to blog"}
          </Link>

          {/* Category */}
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-primary-300">
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-800/50 px-2.5 py-1 font-medium text-primary-200">
              <Tag className="h-3 w-3" />
              {post.category[locale]}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {post.title[locale]}
          </h1>

          {/* Meta row */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-primary-200">
            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:underline"
            >
              <User className="h-4 w-4" />
              {post.author}
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span>
                {isEs ? "Publicado el " : "Published "}
                <time dateTime={post.publishedAt}>{formatIsoDateLong(post.publishedAt, locale)}</time>
              </span>
            </span>
            {wasUpdated && (
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-4 w-4" />
                <span>
                  {isEs ? "Actualizado el " : "Updated "}
                  <time dateTime={post.updatedAt}>{formatIsoDateLong(post.updatedAt, locale)}</time>
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {isEs ? `${minutes} min de lectura` : `${minutes} min read`}
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        {headings.length >= 3 && (
          <nav
            aria-label={isEs ? "Índice del artículo" : "Table of contents"}
            className="mb-10 rounded-2xl border border-grey-200 bg-grey-50 px-5 py-4 sm:px-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-grey-500">
              {isEs ? "En este artículo" : "In this article"}
            </p>
            <ol className="mt-3 grid gap-1.5 text-[15px] leading-6 sm:grid-cols-2 sm:gap-x-6">
              {headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="text-grey-700 underline-offset-4 hover:text-primary-700 hover:underline"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

        {/* Author */}
        <aside className="mt-14 flex gap-4 rounded-2xl border border-grey-200 p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100 text-base font-bold text-primary-800"
          >
            SF
          </div>
          <div className="text-sm leading-6 text-grey-600">
            <p className="font-semibold text-grey-900">
              {isEs ? "Escrito por " : "Written by "}
              {post.author}
            </p>
            <p className="mt-1">
              {isEs
                ? "Ingeniero de software. Desarrolla y mantiene BizDays Global: el código de la calculadora, las páginas de país y estas guías. Los ejemplos se calculan con la misma lógica que la herramienta."
                : "Software engineer. He builds and maintains BizDays Global: the calculator code, the country pages and these guides. The examples are computed with the same logic as the tool."}
            </p>
            <Link
              href={`/${locale}/about`}
              className="mt-2 inline-flex items-center gap-1 font-medium text-primary-700 hover:underline"
            >
              {isEs ? "Fuentes de datos y metodología" : "Data sources and methodology"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>

        <AdSlot
          slot={AD_SLOTS.article}
          label={locale === "es" ? "Publicidad" : "Advertisement"}
          className="mt-12"
        />

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-grey-900">
              {isEs ? "Sigue leyendo" : "Keep reading"}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${locale}/blog/${item.slug}`}
                    className="block h-full rounded-2xl border border-grey-200 p-4 transition-colors hover:border-primary-300 hover:bg-primary-50/40"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                      {item.category[locale]}
                    </span>
                    <span className="mt-1 block font-semibold leading-snug text-grey-900">
                      {item.title[locale]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* CTA */}
        <div className="mt-12 rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50 to-white p-6 text-center sm:p-8">
          <h2 className="text-lg font-bold text-grey-900 sm:text-xl">
            {locale === "es"
              ? "¿Listo para calcular tus días laborables?"
              : "Ready to calculate your business days?"}
          </h2>
          <p className="mt-2 text-sm text-grey-500">
            {locale === "es"
              ? "170+ países. Gratis. Sin registro."
              : "170+ countries. Free. No signup."}
          </p>
          <Link
            href={`/${locale}#calculator`}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md hover:-translate-y-px"
          >
            {locale === "es" ? "Probar la calculadora" : "Try the calculator"}
          </Link>
        </div>

        {/* Back link */}
        <div className="mt-8">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-grey-400 transition-colors hover:text-grey-600"
          >
            <ArrowLeft className="h-4 w-4" />
            {locale === "es" ? "Volver al blog" : "Back to blog"}
          </Link>
        </div>
      </article>
    </>
  );
}
