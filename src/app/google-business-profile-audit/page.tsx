import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/google-business-profile-audit/`;
const TITLE =
  "Free Google Business Profile audit — find the fixes hurting your local rank";
const DESCRIPTION =
  "Free Google Business Profile audit for local businesses. We score your profile against the ranking factors Google actually weights — categories, services, posts, Q&A, reviews — and send a one-page fix list in 5 minutes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Google Business Profile audit free",
    "Google Business Profile optimization",
    "GBP audit",
    "Google Business Profile ranking factors",
    "how to rank higher on Google Maps",
    "Google My Business audit",
    "local SEO audit tool",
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
    <LeadLanding
      eyebrow="Free · 5-minute Google Business Profile audit"
      h1="Find the"
      h1Accent="Google Business Profile fixes"
      subhead="Most local businesses leave 30–50% of their Google and Maps ranking potential on the table — missing categories, wrong services, zero Google Posts, dead Q&A, and a review strategy that stopped two years ago. We'll tell you exactly what's wrong in 5 minutes."
      heroSource="gbp-audit"
      sections={[
        {
          heading: "The 7 checks our audit runs on your profile.",
          intro:
            "Each one maps to a ranking signal Google weights in the local pack and Maps. Most owners are failing at least four of them without knowing it.",
          bullets: [
            {
              title: "Primary and secondary categories",
              body: "Your primary category is the single biggest lever in Maps rank. We check if yours is right — and whether you're missing secondary categories that could unlock a dozen more queries.",
            },
            {
              title: "Services and attributes",
              body: "Google uses every service and attribute you add to match you to searches. We flag the ones you've skipped — and the ones you've added that are actively hurting you.",
            },
            {
              title: "Google Posts cadence",
              body: "Profiles with weekly Posts outrank profiles without. We check your last 60 days and tell you exactly how far behind the benchmark you are.",
            },
            {
              title: "Reviews and review replies",
              body: "Count, recency, keyword presence, and reply rate. Owners who reply to 80%+ of reviews rank higher — and get cited more often by AI tools too.",
            },
            {
              title: "Q&A hygiene",
              body: "Half the local businesses we audit have unanswered questions on their profile that have been sitting there for over a year. Google uses them. So do customers.",
            },
            {
              title: "Photos, logos and video",
              body: "We check whether your photos are current, keyword-tagged (in filename and alt), and whether you've uploaded the two things that disproportionately boost rank: video and interior shots.",
            },
            {
              title: "NAP consistency across the web",
              body: "Name, Address, Phone mismatches across directories hurt both Google and AI tools (which cross-check sources). We check the top 25 directories and flag the ones out of sync.",
            },
          ],
        },
        {
          heading: "Why owners run this audit first.",
          bullets: [
            {
              title: "It's the cheapest ranking lever you have",
              body: "No ad spend. No new content. Most GBP fixes are 10-minute edits that pay off for years.",
            },
            {
              title: "AI tools trust GBP data",
              body: "ChatGPT, Perplexity and Google AI Overviews all pull from your Google Business Profile when deciding whether to name you. A clean profile is the foundation of AI visibility.",
            },
            {
              title: "It tells you if an agency is actually earning their fee",
              body: "If you already pay someone for local SEO, this audit is the fastest way to see whether they're doing the GBP work you're paying for.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "Rather have us run the fixes too?",
        body: "Every Breek plan starts by cleaning up your Google Business Profile — then keeps it compounding with weekly Posts, review replies, and listings sync across 25+ directories.",
      }}
      faqs={[
        {
          q: "Do I need to give you access to my Google Business Profile?",
          a: "No. The audit is read-only — we pull everything public from your profile plus cross-check 25 directories. If you later want the fixes done, we'll walk you through a safe manager invite.",
        },
        {
          q: "How is this different from the free audit from (big SaaS tool)?",
          a: "Those tools check 3–4 surface signals (claimed/unclaimed, review count, profile complete %) and sell you software. We check the 7 ranking signals Google actually weights, plus how AI tools see you, and send a human-reviewed fix list.",
        },
        {
          q: "Do you check AI tools in the GBP audit?",
          a: "Yes. The report includes whether ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews name your business when asked about your category in your area — because GBP health directly feeds AI citation rate.",
        },
        {
          q: "What happens after I get the report?",
          a: "Nothing, unless you want it to. You can do the fixes yourself (the top 3 are usually sub-hour edits). If you'd rather hand it off, our Essentials plan at $600/month handles GBP upkeep plus a lot more.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Free Google Business Profile audit"
      serviceDescription={DESCRIPTION}
    />
  );
}
