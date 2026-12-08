import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/local-marketing-bethesda-md/`;
const TITLE =
  "Local marketing agency in Bethesda, MD — Google, Maps & AI visibility";
const DESCRIPTION =
  "Bethesda MD local marketing for owner-run businesses — Bethesda Row, Woodmont Triangle, Downtown Bethesda. Google Business Profile, Maps rank, AI search visibility, and an operations dashboard that proves which channels brought customers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "local marketing agency Bethesda MD",
    "Bethesda Maryland SEO",
    "Bethesda Google Business Profile",
    "Bethesda Row marketing",
    "Woodmont Triangle marketing",
    "Montgomery County MD marketing",
    "Chevy Chase marketing agency",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const BETH_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations — Bethesda MD local marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: "$600–$2,000/mo",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "City", name: "Bethesda, MD" },
    { "@type": "City", name: "Bethesda Row, MD" },
    { "@type": "City", name: "Woodmont Triangle, Bethesda MD" },
    { "@type": "City", name: "Chevy Chase, MD" },
    { "@type": "City", name: "North Bethesda, MD" },
    { "@type": "City", name: "Kensington, MD" },
    { "@type": "AdministrativeArea", name: "Montgomery County, MD" },
  ],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        eyebrow="For Bethesda MD owner-run businesses"
        h1="Bethesda local marketing"
        h1Accent="built for a high-intent customer base."
        subhead="Bethesda customers research. They read reviews, compare three options on Google, and ask ChatGPT for a second opinion before they book. The businesses that win here show up credibly on all three surfaces — not just one."
        heroSource="bethesda-local"
        sections={[
          {
            heading: "Where Bethesda local search is different.",
            bullets: [
              {
                title: "Review quality beats review count",
                body: "Bethesda customers read the top 3 reviews, not the first 30. A pattern of specific, replied-to, recent reviews outperforms a wall of \"great service!\" from three years ago.",
              },
              {
                title: "Website content is heavily weighted by AI",
                body: "Bethesda demographics skew toward high ChatGPT/Perplexity usage. Your site content needs to be structured so the AI tools can pull from it confidently — plain text, clear services, cited expertise.",
              },
              {
                title: "Montgomery County-specific listings matter",
                body: "MoCo has its own local directories, chamber links and school/neighborhood association sites that Google treats as authoritative. Most agencies ignore them.",
              },
              {
                title: "Red Line traffic shapes search times",
                body: "Bethesda Metro commuter patterns mean lunch and evening search spikes have different shapes than DC proper. Google Posts and ad pacing should match.",
              },
            ],
          },
          {
            heading: "What's in the first-month plan for Bethesda owners.",
            bullets: [
              {
                title: "Primary + secondary categories tuned for MoCo",
                body: "We pick the categories that rank in Montgomery County specifically — they're not always the same as the ones that rank in DC or Virginia.",
              },
              {
                title: "GBP Posts written for high-intent readers",
                body: "Posts aren't just \"we're open!\" — they're short, credible, service-specific. Bethesda customers skip the noise. Your posts shouldn't be noise.",
              },
              {
                title: "AI citation groundwork",
                body: "Your site gets an About page, a Services page and (where relevant) a founder/expertise bio rewritten in the format AI tools cite from. This is the single biggest GEO lift for professional services in Bethesda.",
              },
              {
                title: "Review ask automation",
                body: "Every paid customer gets a single, well-timed review ask — not three. Response rates in Bethesda drop sharply with repeat asks.",
              },
            ],
          },
        ]}
        midCta={{
          heading: "See your Bethesda visibility today.",
          body: "Enter your business above. In 5 minutes you'll have a one-page report of your Google, Maps and AI visibility — plus the first three fixes we'd make.",
        }}
        faqs={[
          {
            q: "I have one location in Bethesda and one in DC. Can you handle both?",
            a: "Yes. Multi-location owners get a single dashboard with per-location breakdowns. The DC playbook and the Bethesda playbook are different, and we run both.",
          },
          {
            q: "I'm in a professional services practice (law, dental, medical). Does the same approach work?",
            a: "Yes, with industry-specific tuning. Bethesda professional services need credential-forward content and a specific review strategy because the customer base verifies more heavily. We've handled it.",
          },
          {
            q: "Do you work with Chevy Chase and North Bethesda too?",
            a: "Yes. The service-area setup covers the full Red Line corridor and Chevy Chase on both the MD and DC sides — plus Kensington and the Pike District.",
          },
          {
            q: "What's the fastest signal I'll see this is working?",
            a: "GBP rank changes in 30–60 days. Review flow starts in week 2. The dashboard is live from day one, so you'll see call volume and map views shift before organic rank catches up.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Bethesda MD local marketing agency"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-bethesda-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BETH_SERVICE_JSONLD) }}
      />
    </>
  );
}
