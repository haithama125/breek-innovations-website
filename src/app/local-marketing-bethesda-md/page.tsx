import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/local-marketing-bethesda-md/`;
const TITLE = "Social media marketing in Bethesda, MD for owner-run businesses";
const DESCRIPTION = `Bethesda MD social media management for owner-run businesses on Bethesda Row, in Woodmont Triangle and Downtown Bethesda. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, with optional Meta ads management.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing Bethesda MD",
    "Bethesda Maryland social media agency",
    "Bethesda Row marketing",
    "Montgomery County MD social media",
    "Meta ads Bethesda MD",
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
  name: "Breek Innovations, Bethesda MD social media marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: `$${OFFER.monthlyPrice}/mo`,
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
        h1="Bethesda social media"
        h1Accent="for a high-intent customer base."
        subhead={`Bethesda customers look you up before they visit. We make sure they find a polished, active page with ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, plus Meta ads when you want more reach.`}
        heroSource="bethesda-local"
        sections={[
          {
            heading: "What the plan covers.",
            bullets: [
              {
                title: `${OFFER.postsPerMonth} posts a month`,
                body: "Your services, products, team and reviews, written and designed for you with a polished, local feel.",
              },
              {
                title: "You approve everything",
                body: "You see the calendar each month before anything is posted.",
              },
              {
                title: `Posted on ${OFFER.platforms}`,
                body: "Scheduled consistently so your page is current whenever someone checks you out.",
              },
            ],
          },
          {
            heading: "Add Meta ads when you want more local reach.",
            bullets: [
              {
                title: "Ads aimed at Bethesda and nearby",
                body: "Reach people in Bethesda, Chevy Chase and North Bethesda with your offers and new services.",
              },
              {
                title: "Optional add-on",
                body: `Meta ads management is +$${OFFER.metaAdsPrice}/mo. Your ad spend is paid to Meta separately, at a budget you choose.`,
              },
            ],
          },
        ]}
        midCta={{
          heading: "See how your business shows up online today.",
          body: "Free report, in your inbox in 5 minutes.",
        }}
        faqs={[
          {
            q: "Do you work with businesses outside Bethesda?",
            a: "Yes. We work across DC, Maryland and Virginia.",
          },
          {
            q: "What does it cost?",
            a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month, plus your ad spend.`,
          },
          {
            q: "Do I need the ads add-on?",
            a: "No. You can start with posts only and add ads later.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Bethesda MD social media marketing"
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
