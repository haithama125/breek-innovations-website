import type { Metadata } from "next";
import Script from "next/script";
import { AudienceLanding } from "@/components/AudienceLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/social-media-marketing-dmv/`;
const TITLE =
  "Social media marketing agency for DC, Maryland & Virginia businesses";
const DESCRIPTION = `DMV social media management for owner-run businesses. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, planned and approved by you, with optional Meta ads management when you're ready.`;

const DMV_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations, DMV social media marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: `$${OFFER.monthlyPrice}/mo`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Washington, D.C." },
    { "@type": "State", name: "Maryland" },
    { "@type": "State", name: "Virginia" },
    { "@type": "City", name: "Arlington" },
    { "@type": "City", name: "Alexandria" },
    { "@type": "City", name: "Bethesda" },
    { "@type": "City", name: "Silver Spring" },
    { "@type": "City", name: "Fairfax" },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing DMV",
    "social media marketing Washington DC",
    "social media agency Northern Virginia",
    "Maryland social media management",
    "Instagram marketing agency DMV",
    "Facebook marketing small business DC",
    "Meta ads management DMV",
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
    <>
      <AudienceLanding
        eyebrow="For DMV owner-run businesses"
        h1="DC, Maryland & Virginia social media that brings"
        h1Accent="customers, not just views."
        subhead={`${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, made for your business and posted on schedule. Add Meta ads management whenever you want more reach.`}
        heroSource="social"
        builtForHeading="Built for DMV owners who'd rather run the business than run the feed."
        bullets={[
          {
            title: "Posts made for you",
            body: `We plan, write and design ${OFFER.postsPerMonth} posts a month for ${OFFER.platforms}, using your photos, menu, services and offers.`,
          },
          {
            title: "You approve, we post",
            body: "You get a monthly content calendar to look over. Once you approve it, we schedule and post everything on time.",
          },
          {
            title: "Meta ads when you're ready",
            body: `Optional add-on (+$${OFFER.metaAdsPrice}/mo): we set up and manage Facebook and Instagram ads. Ad spend is paid to Meta separately.`,
          },
        ]}
        faqs={[
          {
            q: "Do you write the content or do I have to send ideas?",
            a: "We write it. Send us photos and anything new (a dish, a service, a promo) and we turn it into posts. You approve the calendar before anything goes out.",
          },
          {
            q: "Which platforms do you post to?",
            a: `${OFFER.platforms}. The same plan covers both.`,
          },
          {
            q: "What does the plan cost?",
            a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month on top, plus your ad spend.`,
          },
          {
            q: "Do I need the ads add-on?",
            a: "No. Many businesses start with posts only and add ads once the page looks active and consistent.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Social media marketing for DMV local businesses"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-dmv-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DMV_SERVICE_JSONLD) }}
      />
    </>
  );
}
