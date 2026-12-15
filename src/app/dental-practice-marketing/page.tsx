import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/dental-practice-marketing/`;
const TITLE =
  "Dental practice social media marketing that welcomes new patients";
const DESCRIPTION = `Social media for independent dental practices. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms} that introduce your team and make new patients comfortable, with optional Meta ads management.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "dental practice social media marketing",
    "dentist Instagram marketing",
    "dental Facebook ads",
    "dental social media management",
    "new patient marketing dental",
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
      eyebrow="For independent dental practices"
      h1="Dental social media that makes new patients"
      h1Accent="feel at home before they walk in."
      subhead={`New patients want to see who they'll meet. We show them with ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, and add Meta ads when you want more bookings.`}
      heroSource="dental-marketing"
      sections={[
        {
          heading: "What the plan covers.",
          bullets: [
            {
              title: `${OFFER.postsPerMonth} posts a month`,
              body: "Team introductions, office tours, simple care tips, reviews worth sharing and what to expect at a first visit.",
            },
            {
              title: "You approve everything",
              body: "You see each month's calendar before it goes live, so it always sounds like your practice.",
            },
            {
              title: `Posted on ${OFFER.platforms}`,
              body: "Scheduled consistently so the practice looks active to anyone checking you out.",
            },
          ],
        },
        {
          heading: "Add Meta ads when you want more new patients.",
          bullets: [
            {
              title: "Local ads near your office",
              body: "Promote new-patient visits, whitening or family appointments to people in your area.",
            },
            {
              title: "Optional add-on",
              body: `Meta ads management is +$${OFFER.metaAdsPrice}/mo. Your ad spend is paid to Meta separately, at a budget you choose.`,
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how your practice shows up online today.",
        body: "Free report, in your inbox in 5 minutes.",
      }}
      faqs={[
        {
          q: "Do you use patient photos?",
          a: "Only photos you provide with patient consent. Most of our dental posts feature the team and the office.",
        },
        {
          q: "What does it cost?",
          a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month, plus your ad spend.`,
        },
        {
          q: "Can you work with multiple offices?",
          a: "Yes. Tell us how many locations you have and we'll plan posts for each.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Dental practice social media marketing"
      serviceDescription={DESCRIPTION}
    />
  );
}
