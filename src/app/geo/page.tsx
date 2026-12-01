import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/geo/`;
const TITLE = "Generative Engine Optimization (GEO) for local businesses";
const DESCRIPTION =
  "Get your business named when people ask ChatGPT, Perplexity, Google AI Overviews, Claude and Gemini for a local recommendation. Tracked monthly, baked into every Breek plan.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "generative engine optimization",
    "GEO",
    "AI search optimization",
    "ChatGPT SEO",
    "Perplexity optimization",
    "Google AI Overviews optimization",
    "answer engine optimization",
    "AEO",
    "AI visibility for small business",
    "local AI search",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

export default function Page() {
  return (
    <AudienceLanding
      eyebrow="For AI-first owners"
      h1="Get named when people"
      h1Accent="ask the AI."
      subhead="ChatGPT, Perplexity, Google AI Overviews, Claude and Gemini are answering in paragraphs, not blue links. Either you're the name in that paragraph or you're invisible. We fix it, then we track it."
      heroSource="geo"
      builtForHeading="Built for owners who know AI search is already here."
      bullets={[
        {
          title: "Every engine, every month",
          body: "We ask ChatGPT, Perplexity, Google AI, Claude and Gemini the real questions your customers ask. Score tracked monthly — see your AI visibility move or stay flat.",
        },
        {
          title: "Sources the AI actually reads",
          body: "Your site, Google Business, Yelp, directories and press — all cleaned up to say the same thing. Structured data, clear entities, no mixed signals.",
        },
        {
          title: "Content built to be cited",
          body: "AI-ready local articles each month: short, direct, structured. Written to be stitched into an AI answer, not scrolled past on a blog.",
        },
      ]}
      faqs={[
        {
          q: "What's the difference between SEO and GEO?",
          a: "SEO ranks you in Google's blue links. GEO gets you cited by AI engines when they answer in a paragraph. The tactics overlap (structured data, authoritative content, clear entities) but the goal is being the answer, not a link under one.",
        },
        {
          q: "Why should I care about GEO now instead of waiting?",
          a: "More and more people ask AI first before they Google. If you're not named in the AI answer, they don't see you at all — even if you're #1 on Google. The businesses fixing this now will own their category in 2027.",
        },
        {
          q: "Is GEO a separate service or included?",
          a: "Included in every plan. Essentials is a monthly AI visibility check. Growth adds site fixes + 2 AI-ready articles a month. Powerhouse is a full program: 4 articles a month, competitor tracking, citations. No GEO add-on fee.",
        },
        {
          q: "Can you guarantee I'll be named in every AI answer?",
          a: "No one honest can. We can guarantee a clean source base, strong content, and a monthly tracker showing exactly where you stand. Most clients get named in at least half the tracked questions by month 3.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Generative Engine Optimization (GEO)"
      serviceDescription={DESCRIPTION}
    />
  );
}
