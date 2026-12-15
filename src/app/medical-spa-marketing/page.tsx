import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/medical-spa-marketing/`;
const TITLE = "Medical spa social media marketing that books the chair";
const DESCRIPTION = `Social media for independent med spas. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms} that explain your treatments and build trust, with optional Meta ads management.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "medical spa social media marketing",
    "med spa Instagram marketing",
    "med spa Facebook ads",
    "aesthetics clinic social media",
    "med spa social media management",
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
      eyebrow="For independent med spas"
      h1="Med spa social media that"
      h1Accent="actually books the chair."
      subhead={`Clients scroll your Instagram before they book. We keep it clear, current and trustworthy with ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, plus Meta ads when you want more consults.`}
      heroSource="medspa-marketing"
      sections={[
        {
          heading: "What the plan covers.",
          bullets: [
            {
              title: `${OFFER.postsPerMonth} posts a month`,
              body: "Treatment explainers, provider spotlights, seasonal offers and client questions answered, written and designed for you.",
            },
            {
              title: "You approve everything",
              body: "Every month you review the calendar first, so claims and wording match how you want your practice described.",
            },
            {
              title: `Posted on ${OFFER.platforms}`,
              body: "Scheduled consistently so new clients see an active, professional page.",
            },
          ],
        },
        {
          heading: "Add Meta ads when you want more consults.",
          bullets: [
            {
              title: "Local ads for your best treatments",
              body: "Promote a treatment or an offer to people near your spa, within Meta's rules for health and beauty ads.",
            },
            {
              title: "Optional add-on",
              body: `Meta ads management is +$${OFFER.metaAdsPrice}/mo. Your ad spend is paid to Meta separately, at a budget you choose.`,
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how your med spa shows up online today.",
        body: "Free report, in your inbox in 5 minutes.",
      }}
      faqs={[
        {
          q: "Do you post before-and-after photos?",
          a: "Only ones you provide and have client consent for, and only where the platform allows them.",
        },
        {
          q: "What does it cost?",
          a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month, plus your ad spend.`,
        },
        {
          q: "Who writes the treatment descriptions?",
          a: "We draft them from what you give us, and you approve them before anything is posted.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Medical spa social media marketing"
      serviceDescription={DESCRIPTION}
    />
  );
}
