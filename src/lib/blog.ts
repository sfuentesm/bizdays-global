// ============================================
// BizDays Global — Blog index
// Each article lives in src/content/blog/<slug>.ts
// ============================================

import type { BlogPost } from "@/types/blog";
import { post as businessDaysIn2027 } from "@/content/blog/business-days-in-2027";
import { post as publicHolidays2027 } from "@/content/blog/public-holidays-2027-guide-international-teams";
import { post as fridaySaturdayWeekend } from "@/content/blog/friday-saturday-weekend-countries";
import { post as bankBusinessDays } from "@/content/blog/bank-business-days-payments";
import { post as spainLegalDeadlines } from "@/content/blog/spain-business-days-legal-deadlines";
import { post as howToCalculateBetween } from "@/content/blog/how-to-calculate-business-days-between-two-dates";
import { post as excelAndSheets } from "@/content/blog/business-days-in-excel-and-google-sheets";
import { post as calculatorGuide } from "@/content/blog/business-days-calculator-guide";
import { post as net30 } from "@/content/blog/net-30-business-days-vs-calendar-days";
import { post as deliveryDates } from "@/content/blog/estimate-delivery-dates-with-business-days";

/** Editorial order, used as the tie-breaker when dates are equal. */
export const blogPosts: BlogPost[] = [
  businessDaysIn2027,
  publicHolidays2027,
  howToCalculateBetween,
  excelAndSheets,
  fridaySaturdayWeekend,
  bankBusinessDays,
  net30,
  spainLegalDeadlines,
  deliveryDates,
  calculatorGuide,
];

/** All posts, most recently updated first. */
export function getAllPosts(): BlogPost[] {
  return blogPosts
    .map((post, index) => ({ post, index }))
    .sort(
      (a, b) =>
        b.post.updatedAt.localeCompare(a.post.updatedAt) ||
        b.post.publishedAt.localeCompare(a.post.publishedAt) ||
        a.index - b.index
    )
    .map(({ post }) => post);
}

/** Get a single post by slug */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** Get all slugs for static generation */
export function getAllPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

/** Related posts declared by an article, in order, skipping unknown slugs. */
export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return (post.related ?? [])
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is BlogPost => Boolean(p) && p!.slug !== post.slug);
}
