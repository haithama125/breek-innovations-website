import type { MetadataRoute } from "next";
import { INSIGHTS } from "@/lib/insights";

export const dynamic = "force-static";

const SITE_URL = "https://breek-innovations.com";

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
      url: `${SITE_URL}/free-ai-visibility-report/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/google-business-profile-audit/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = [
    "restaurant-apps",
    "mobile-app-development",
    "social-media-marketing-dmv",
    "geo",
    "app-marketing-bundle",
    "website-marketing-bundle",
    "local-seo-washington-dc",
    "local-marketing-arlington-va",
    "local-marketing-bethesda-md",
    "restaurant-marketing-washington-dc",
    "dental-practice-marketing",
    "medical-spa-marketing",
    "home-services-marketing",
  ].map((slug) => ({
    url: `${SITE_URL}/${slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const insightsIndex: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/insights/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
  ];

  const insightPosts: MetadataRoute.Sitemap = INSIGHTS.map((post) => ({
    url: `${SITE_URL}/insights/${post.slug}/`,
    lastModified: new Date(post.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const supportPages: MetadataRoute.Sitemap = [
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
    ...servicePages,
    ...insightsIndex,
    ...insightPosts,
    ...supportPages,
  ];
}
