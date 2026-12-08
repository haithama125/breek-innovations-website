import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/home-services-marketing/`;
const TITLE =
  "Home services marketing agency — HVAC, plumbing, electrical, roofing local SEO";
const DESCRIPTION =
  "Home services marketing for independent HVAC, plumbing, electrical, roofing and contracting businesses. Google Business Profile, Maps rank, Local Services Ads, AI visibility, and a dashboard that shows cost per booked job. Built for service-area businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "home services marketing agency",
    "HVAC marketing agency",
    "plumbing local SEO",
    "electrician marketing",
    "roofing marketing agency",
    "service area business SEO",
    "Local Services Ads management",
    "contractor marketing agency",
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
      h1="Home services marketing that"
      h1Accent="books jobs, not just leads."
      subhead="HVAC, plumbing, electrical, roofing, remodeling — service-area businesses have different search behavior than storefronts. Emergency vs. planned, same-day vs. quote-later, priced-online vs. estimate-only. We run the full system, tuned for your job economics."
      heroSource="home-services"
      sections={[
        {
          heading: "The five channels every home services business needs.",
          bullets: [
            {
              title: "Google Business Profile + Maps",
              body: "Service-area businesses rank differently than storefronts. We set the service area by ZIP, tune service list to the exact repair/install categories Google weights, and keep the Posts cadence that owner-run shops consistently skip.",
            },
            {
              title: "Local Services Ads (Google Guaranteed)",
              body: "For most trades, LSA is cheaper per booked job than traditional Google Ads. We run both, measure both, and shift budget to whichever is winning that month. On Powerhouse, LSA management is included.",
            },
            {
              title: "AI tools (growing fast for \"best X near me\")",
              body: "ChatGPT and Perplexity are being asked \"best HVAC company near me\" tens of thousands of times a day. Winning requires GBP hygiene, review patterns, and AI-ready site content — not ad spend.",
            },
            {
              title: "Review flow across Google, Yelp, Nextdoor, Angi",
              body: "Home services customers check 3+ platforms before calling. We set up the review-ask flow after job completion so new, platform-diverse reviews come in every week.",
            },
            {
              title: "Website content built for \"near me\" and emergency search",
              body: "Service pages written for both emergency intent (\"24 hour emergency plumber near me\") and planned intent (\"HVAC replacement cost estimate\"). Most home services sites do neither well.",
            },
          ],
        },
        {
          heading: "Trade-specific details we actually get right.",
          bullets: [
            {
              title: "HVAC",
              body: "Seasonal search spikes (first heatwave, first freeze) require ad bidding that moves in hours, not weeks. We watch weather forecasts and auto-adjust spend windows accordingly.",
            },
            {
              title: "Plumbing",
              body: "Emergency jobs are 60% of volume but 30% of search. Winning emergency requires LSA + GBP, not organic. Planned jobs (water heater, repipe) are where organic + AI tools pay off.",
            },
            {
              title: "Electrical",
              body: "Residential vs commercial have different customer flows and different GBP setups. We handle both in one dashboard with clear per-segment cost per lead.",
            },
            {
              title: "Roofing",
              body: "Storm-driven demand spikes require Google Ads automation. Insurance-claim keywords are a separate GBP service list we set up once and lean on for years.",
            },
            {
              title: "Remodeling / general contracting",
              body: "Long sales cycle (6–12 weeks). Content marketing and portfolio presentation on-site matter more than ad spend. GEO (AI citation) is disproportionately valuable here.",
            },
          ],
        },
        {
          heading: "The dashboard a service-area business actually uses.",
          bullets: [
            {
              title: "Cost per booked job (not per lead)",
              body: "A lead that didn't book is a line item, not a win. We integrate with ServiceTitan, Housecall Pro, Jobber or similar so bookings flow back and ad spend maps to revenue.",
            },
            {
              title: "Average job value by channel",
              body: "LSA leads vs organic vs Meta all have different job sizes. The dashboard shows which channel brings the $8,000 jobs vs the $200 service calls so you can budget by margin.",
            },
            {
              title: "Technician / crew utilization",
              body: "If your trucks are at 85% booked, more leads just means more unhappy customers. The dashboard flags utilization before you waste ad spend.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how your service business ranks today.",
        body: "Free report covering Google, Maps, LSA readiness and AI visibility. Tuned for service-area businesses. 5 minutes.",
      }}
      faqs={[
        {
          q: "Do you handle Google Local Services Ads (LSA / Google Guaranteed)?",
          a: "Yes. On Powerhouse we manage LSA end-to-end. On Growth we set it up and advise, you maintain. On Essentials we skip LSA and focus on organic — happy to recommend an LSA-only partner if that's all you need.",
        },
        {
          q: "I use ServiceTitan / Housecall Pro / Jobber — do you integrate?",
          a: "Yes on all three. Bookings and job values flow into the dashboard so cost-per-booked-job is based on actual job data, not form submissions.",
        },
        {
          q: "How fast will I see leads?",
          a: "LSA produces leads in days once Google Guaranteed background check completes (2–3 weeks). Meta ads produce leads in the first week. Organic + Maps lifts in 30–60 days. GEO lags at 60–90.",
        },
        {
          q: "I'm multi-location / multi-trade — can you handle all of it?",
          a: "Yes. The dashboard supports per-location and per-trade breakdowns. Pricing is per location after the first. For 10+ locations we'll scope a custom plan.",
        },
        {
          q: "What about seasonality? My business doubles in summer.",
          a: "We budget by month and set spend windows that track your actual demand curve, not a flat monthly spend. The dashboard shows when to push and when to pull back.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Home services marketing agency"
      serviceDescription={DESCRIPTION}
    />
  );
}
