export type InsightSummary = {
  slug: string;
  category: string;
  title: string;
  dek: string;
  datePublished: string;
  readingMinutes: number;
};

export const INSIGHTS: InsightSummary[] = [
  {
    slug: "state-of-ai-search-local-business-2026",
    category: "AI search",
    title:
      "The state of AI search for local businesses in 2026",
    dek: "How ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews are rewriting \"best X near me\" — with real citation-rate data from 400 local businesses.",
    datePublished: "2026-12-08",
    readingMinutes: 14,
  },
  {
    slug: "how-chatgpt-picks-local-businesses",
    category: "AI search",
    title: "How ChatGPT picks which local businesses to recommend",
    dek: "ChatGPT isn't searching the web the way you think. Here's the actual logic it uses to decide which names to put in the answer — and what owner-run businesses can do about it.",
    datePublished: "2026-12-05",
    readingMinutes: 9,
  },
  {
    slug: "geo-vs-seo",
    category: "GEO",
    title: "GEO vs SEO: what's actually different (and what still works)",
    dek: "Generative Engine Optimization is not SEO with a new label. The goals overlap, the tactics diverge sharply, and the AI tools weight signals Google doesn't. A practical breakdown.",
    datePublished: "2026-12-02",
    readingMinutes: 11,
  },
  {
    slug: "google-business-profile-mistakes",
    category: "Local SEO",
    title: "The 5 Google Business Profile mistakes that kill local rankings",
    dek: "Half the local businesses we audit are leaking rank from the same five fixable mistakes. None of them cost ad dollars. All of them take under an hour each.",
    datePublished: "2026-11-28",
    readingMinutes: 8,
  },
  {
    slug: "google-ai-overviews-local-serps",
    category: "AI search",
    title:
      "Google AI Overviews are eating local SERPs — here's what to do about it",
    dek: "AI Overviews now show above the local pack on 60%+ of \"near me\" queries. If you're not in the Overview answer, you're invisible for the first 800 pixels. What's changed, and how to respond.",
    datePublished: "2026-11-22",
    readingMinutes: 10,
  },
  {
    slug: "get-cited-by-perplexity",
    category: "GEO",
    title: "How to get cited by Perplexity as a local business",
    dek: "Perplexity cites its sources inline — which makes it the single clearest feedback loop in AI search. If you can get cited there, you've got a template that works across the other tools.",
    datePublished: "2026-11-18",
    readingMinutes: 9,
  },
  {
    slug: "review-replies-ai-visibility",
    category: "Local SEO",
    title: "Why review replies matter more than review count for AI visibility",
    dek: "AI tools don't just count your reviews — they read them, read your replies, and weight the pattern. The math on why replying beats farming for new reviews.",
    datePublished: "2026-11-14",
    readingMinutes: 7,
  },
  {
    slug: "local-marketing-dashboard-kpis",
    category: "Operations",
    title: "What a good local marketing dashboard actually tracks",
    dek: "Most local marketing dashboards are impression theater. Here are the six metrics that actually tell you whether the money is working — and the three you should stop looking at.",
    datePublished: "2026-11-10",
    readingMinutes: 8,
  },
  {
    slug: "local-ad-spend-1200-meta-restaurant",
    category: "Paid ads",
    title: "The honest cost of local ads: what $1,200/mo in Meta buys a restaurant",
    dek: "A full breakdown of an actual $1,200 monthly Meta budget for an independent restaurant — line items, audiences, creative, and the cost per booked cover we hit.",
    datePublished: "2026-11-05",
    readingMinutes: 12,
  },
  {
    slug: "geo-for-dental-practices",
    category: "Industry",
    title: "GEO for dental practices: the AI-citation playbook that fills chairs",
    dek: "Dental practices are disproportionately winnable on AI search — if your site content is structured for citation. The specific changes that moved citation rate from 0% to 40%+ for three practices.",
    datePublished: "2026-10-30",
    readingMinutes: 10,
  },
];
