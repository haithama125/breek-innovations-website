import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/home-services-marketing/`;
const TITLE =
  "Home services social media marketing for HVAC, plumbing, electrical and roofing";
const DESCRIPTION = `Social media for independent home services businesses. ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms} that keep your name in front of homeowners, with optional Meta ads management.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "home services social media marketing",
    "HVAC social media",
    "plumber Facebook ads",
    "contractor Instagram marketing",
    "roofing social media management",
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
      eyebrow="For independent home services businesses"
      h1="Home services social media that keeps your name"
      h1Accent="in front of homeowners."
      subhead={`When something breaks, people call the name they remember. We keep yours visible with ${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, plus Meta ads when you want the phone to ring more.`}
      heroSource="home-services"
      sections={[
        {
          heading: "What the plan covers.",
          bullets: [
            {
              title: `${OFFER.postsPerMonth} posts a month`,
              body: "Finished jobs, seasonal reminders, quick tips, your crew and your reviews, written and designed for you.",
            },
            {
              title: "You approve everything",
              body: "You see the calendar each month before it goes live.",
            },
            {
              title: `Posted on ${OFFER.platforms}`,
              body: "Scheduled consistently, including in your busiest season when you have no time to post.",
            },
          ],
        },
        {
          heading: "Add Meta ads when you want more calls.",
          bullets: [
            {
              title: "Ads for your service area",
              body: "Promote tune-ups, inspections or seasonal offers to homeowners in the areas you serve.",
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
          q: "I don't have time to take photos. Is that a problem?",
          a: "No. A few phone photos from finished jobs go a long way, and we fill the rest of the calendar with tips and seasonal posts.",
        },
        {
          q: "What does it cost?",
          a: `$${OFFER.monthlyPrice} a month for ${OFFER.postsPerMonth} posts${OFFER.minimumTerm ? `, ${OFFER.minimumTerm}` : ""}. Meta ads management is +$${OFFER.metaAdsPrice} a month, plus your ad spend.`,
        },
        {
          q: "My business is seasonal. Can the plan follow that?",
          a: "Yes. We plan posts and ads around your busy and slow months.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Home services social media marketing"
      serviceDescription={DESCRIPTION}
    />
  );
}
