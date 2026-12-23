import type { MetadataRoute } from "next";
import { INSIGHTS, INSIGHTS_PATH, insightUrl } from "@/lib/insights";
import { REPORT_PATH, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Every public page on the site. A page that is not listed here is either
// gone (see the redirects in next.config.mjs) or not meant to be indexed.

/** City and industry pages. Each one is a folder under src/app. */
const LANDING_PAGES = [
  "social-media-marketing-dmv",
  "social-media-marketing-washington-dc",
  "local-marketing-arlington-va",
  "local-marketing-bethesda-md",
  "restaurant-marketing-washington-dc",
  "dental-practice-marketing",
  "medical-spa-marketing",
  "home-services-marketing",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const corePages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${REPORT_PATH}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  const landingPages: MetadataRoute.Sitemap = LANDING_PAGES.map((slug) => ({
    url: `${SITE_URL}/${slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const insightsIndex: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}${INSIGHTS_PATH}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
  ];

  const insightPosts: MetadataRoute.Sitemap = INSIGHTS.map((post) => ({
    url: insightUrl(post.slug),
    lastModified: new Date(post.dateModified ?? post.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const supportPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/pricing/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/faq/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return [
    ...corePages,
    ...landingPages,
    ...insightsIndex,
    ...insightPosts,
    ...supportPages,
  ];
}
