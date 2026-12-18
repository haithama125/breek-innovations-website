/** @type {import('next').NextConfig} */

// Old addresses from before the site became social media only. Every entry is
// a permanent redirect, so saved links and search results still land
// somewhere useful.
//
// trailingSlash is on, so Next first sends "/geo" to "/geo/" and only then
// looks at this list. Sources are written with the closing slash, the way
// addresses look on this site (Next would also accept them without it).
// Destinations must keep their closing slash, or every visit takes an extra
// hop.

// Same value as REPORT_PATH in src/lib/site.ts. This file cannot import
// TypeScript, so the path is repeated here. Change both together.
const REPORT_PATH = "/free-social-media-report/";
const INSIGHTS_PATH = "/insights/";

const MOVED = [
  // Renamed pages.
  ["/local-seo-washington-dc/", "/social-media-marketing-washington-dc/"],
  ["/free-ai-visibility-report/", REPORT_PATH],

  // Removed pages.
  ["/geo/", "/"],
  ["/google-business-profile-audit/", REPORT_PATH],
  ["/mobile-app-development/", "/"],
  ["/restaurant-apps/", "/"],
  ["/app-marketing-bundle/", "/"],
  ["/website-marketing-bundle/", "/"],

  // Removed articles.
  ...[
    "geo-for-dental-practices",
    "geo-vs-seo",
    "get-cited-by-perplexity",
    "google-ai-overviews-local-serps",
    "google-business-profile-mistakes",
    "how-chatgpt-picks-local-businesses",
    "review-replies-ai-visibility",
    "state-of-ai-search-local-business-2026",
  ].map((slug) => [`${INSIGHTS_PATH}${slug}/`, INSIGHTS_PATH]),
];

const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return MOVED.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
