// The articles under /insights/. One entry per article folder in
// src/app/insights/. The index page, the sitemap and each article's metadata
// all read from this list, so an article that is not listed here is not linked
// from anywhere.

import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

export type InsightSummary = {
  /** Folder name under src/app/insights/. */
  slug: string;
  /** Short topic label shown above the title. */
  category: string;
  title: string;
  /** One or two sentences under the title. Also the meta description. */
  dek: string;
  /** ISO date, YYYY-MM-DD. */
  datePublished: string;
  /** ISO date of the last real edit, if the article changed after it went up. */
  dateModified?: string;
  /** Word count of the article body divided by 220, rounded up. */
  readingMinutes: number;
  /** What the article covers. Shown as short tags on the index card. */
  covers: string[];
};

/** Newest first. */
export const INSIGHTS: InsightSummary[] = [
  {
    slug: "local-marketing-dashboard-kpis",
    category: "Reporting",
    title: "The social media numbers a local business should actually watch",
    dek: "Views, reach, saves and shares, profile visits, messages, bookings. What each one tells you, how to read them together, and why follower count on its own is the wrong number to chase.",
    datePublished: "2026-11-10",
    dateModified: "2026-12-17",
    readingMinutes: 5,
    covers: [
      "Views and reach",
      "Saves and shares",
      "Profile visits",
      "Messages",
      "Bookings",
    ],
  },
  {
    slug: "local-ad-spend-1200-meta-restaurant",
    category: "Paid social",
    title: "What $1,200 a month in Instagram and Facebook ads buys a restaurant",
    dek: "A line-by-line look at one month of ads for an independent restaurant: how the budget was split, who saw the ads, what went wrong at first, and what each booking cost.",
    datePublished: "2026-11-05",
    dateModified: "2026-12-17",
    readingMinutes: 4,
    covers: [
      "How the budget was split",
      "Cost per booking",
      "What we changed",
      "Benchmarks",
    ],
  },
];

export const INSIGHTS_PATH = "/insights/";

export function insightPath(slug: string): string {
  return `${INSIGHTS_PATH}${slug}/`;
}

export function insightUrl(slug: string): string {
  return `${SITE_URL}${insightPath(slug)}`;
}

/** The entry for an article. Throws at build time if the slug is not listed. */
export function getInsight(slug: string): InsightSummary {
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`No insight with slug "${slug}" in src/lib/insights.ts`);
  return post;
}

/**
 * "November 5, 2026". Dates are stored as plain days, so they are formatted in
 * UTC. Otherwise a visitor west of Greenwich would see the day before.
 */
export function formatInsightDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Page metadata for an article. The site name is added by the root layout. */
export function insightMetadata(post: InsightSummary, keywords: string[]): Metadata {
  const url = insightUrl(post.slug);
  return {
    title: post.title,
    description: post.dek,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.dek,
      url,
      siteName: SITE_NAME,
      type: "article",
      locale: "en_US",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: post.title }],
    },
  };
}
