import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/local-marketing-arlington-va/`;
const TITLE = "Social media marketing in Arlington, VA for owner-run businesses";
const DESCRIPTION = `Arlington VA social media management for owner-run businesses in Clarendon, Ballston, Rosslyn, Pentagon City and Shirlington. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, with optional Meta ads management.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing Arlington VA",
    "Arlington Virginia social media agency",
    "Clarendon social media marketing",
    "Ballston Instagram marketing",
    "Northern Virginia social media agency",
    "Meta ads Arlington VA",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const ARL_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations, Arlington VA social media marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: `$${OFFER.monthlyPrice}/mo`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "City", name: "Arlington, VA" },
    { "@type": "City", name: "Clarendon, Arlington VA" },
    { "@type": "City", name: "Ballston, Arlington VA" },
    { "@type": "City", name: "Rosslyn, Arlington VA" },
    { "@type": "City", name: "Pentagon City, Arlington VA" },
    { "@type": "City", name: "Shirlington, Arlington VA" },
    { "@type": "City", name: "Courthouse, Arlington VA" },
  ],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        h1="Arlington social media for owner-run businesses,"
        h1Accent="from Clarendon to Pentagon City."
        subhead="Posts written for your neighborhood and your customers, done for you every month."
        heroSource="arlington-local"
        sections={[
          {
            heading: "What the plan covers.",
            bullets: [
              {
                title: `${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}`,
                body: "Your products, services, offers and people, written and designed for you with your Arlington customers in mind.",
              },
              {
                title: "You approve everything",
                body: "You see the calendar each month before anything is posted.",
              },
            ],
          },
          {
            heading: "Add Meta ads when you want more local reach.",
            bullets: [
              {
                title: "Ads aimed at your part of Arlington",
                body: "Reach people near your shop, whether that's the Clarendon night crowd or Rosslyn's lunch rush.",
              },
              {
                title: "Optional add-on",
                body: "You pay Meta for the ads directly and choose the budget.",
              },
            ],
          },
        ]}
        faqs={[
          {
            q: "Are you local?",
            a: "Yes. We work with owner-run businesses across the DC area, including Arlington.",
          },
          {
            q: "What does it cost?",
            a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management adds $${OFFER.metaAdsPrice} a month.`,
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Arlington VA social media marketing"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-arlington-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARL_SERVICE_JSONLD) }}
      />
    </>
  );
}
