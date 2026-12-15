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
        h1="DC, Maryland & Virginia social media that brings"
        h1Accent="customers, not just views."
        subhead="Made for your business and posted on schedule, so you can stay focused on customers."
        heroSource="social"
        builtForHeading="Built for DMV owners who'd rather run the business than run the feed."
        bullets={[
          {
            title: "Local, not generic",
            body: "Posts that mention your neighborhood, local events and what your DMV customers care about.",
          },
          {
            title: "Your photos, your voice",
            body: "We build posts from your photos and the way you talk about your business, so nothing reads like a template.",
          },
        ]}
        faqs={[
          {
            q: "Do you write the content or do I have to send ideas?",
            a: "We write it. Send us photos and anything new (a dish, a service, a promo) and we turn it into posts.",
          },
          {
            q: "What do you need from me to start?",
            a: "Access to your Instagram and Facebook pages, and any photos you already have.",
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
