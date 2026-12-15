import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/restaurant-marketing-washington-dc/`;
const TITLE =
  "Restaurant social media marketing in Washington, DC: fill tables, not feeds";
const DESCRIPTION = `Social media for independent DC restaurants. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms} built around your dishes, specials and events, with optional Meta ads to push slow nights.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "restaurant social media marketing DC",
    "Washington DC restaurant Instagram marketing",
    "DC restaurant Facebook ads",
    "restaurant social media management DC",
    "DMV restaurant marketing",
    "independent restaurant marketing DC",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const DC_REST_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations, Washington DC restaurant social media",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: `$${OFFER.monthlyPrice}/mo`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "AdministrativeArea", name: "Washington, D.C." }],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        eyebrow="For independent DC restaurants"
        h1="DC restaurant social media that"
        h1Accent="fills tables, not feeds."
        subhead={`Diners check your Instagram before they pick a place. We keep it fresh with ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, and add Meta ads when you want to fill a slow night.`}
        heroSource="dc-restaurant"
        sections={[
          {
            heading: "What the plan covers.",
            bullets: [
              {
                title: `${OFFER.postsPerMonth} posts a month`,
                body: "Dishes, drinks, specials, happy hour, events and the people behind the counter, written and designed for you.",
              },
              {
                title: "A calendar you approve",
                body: "Each month you see the plan first. Nothing goes up until you say it looks right.",
              },
              {
                title: `Posted on ${OFFER.platforms}`,
                body: "Scheduled on time so your page always looks open and active, even in your busiest weeks.",
              },
            ],
          },
          {
            heading: "Add Meta ads when you want more covers.",
            bullets: [
              {
                title: "Slow-night pushes",
                body: "Run a short local ad for a quiet Tuesday, a new menu or a weekend brunch, aimed at people nearby.",
              },
              {
                title: "Set up and managed for you",
                body: `Meta ads management is an optional +$${OFFER.metaAdsPrice}/mo add-on. Your ad spend is paid to Meta separately, at a budget you choose.`,
              },
            ],
          },
        ]}
        midCta={{
          heading: "See how your restaurant shows up online today.",
          body: "Free report, in your inbox in 5 minutes.",
        }}
        faqs={[
          {
            q: "Do you take the photos?",
            a: "We work from your photos and anything your guests tag you in. If you need fresh shots, tell us and we'll plan them into the calendar.",
          },
          {
            q: "What does it cost?",
            a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month, plus your ad spend.`,
          },
          {
            q: "Can you post a last-minute special?",
            a: "Yes. Send it over and we'll fit it into the week's posts.",
          },
          {
            q: "Do I have to run ads?",
            a: "No. The posting plan works on its own. Ads are there when you want extra reach.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Washington DC restaurant social media marketing"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-dc-restaurant-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(DC_REST_SERVICE_JSONLD),
        }}
      />
    </>
  );
}
