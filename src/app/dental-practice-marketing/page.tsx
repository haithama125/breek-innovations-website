import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/dental-practice-marketing/`;
const TITLE =
  "Dental practice marketing agency — Google, Maps and AI visibility that fills chairs";
const DESCRIPTION =
  "Dental practice marketing for independent practices. We handle Google Business Profile, Maps rank, AI search visibility (ChatGPT, Perplexity, Google AI Overviews), review growth, and ads — with a dashboard that shows which channels brought new patients. One service, three tiers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "dental practice marketing agency",
    "dental SEO",
    "dentist Google Business Profile optimization",
    "dental marketing dashboard",
    "new patient marketing dental",
    "cosmetic dentistry SEO",
    "orthodontist local SEO",
    "pediatric dentist marketing",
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
      h1="Dental marketing that"
      h1Accent="brings new patients, not just impressions."
      subhead="A dental practice with 80 new patients a month doesn't need more ads — it needs the right ones. We run the Google, Maps, AI and paid system that puts you in front of patients ready to book, and a dashboard that shows the exact cost per new patient."
      heroSource="dental-marketing"
      sections={[
        {
          heading: "Where new patients actually come from.",
          intro:
            "The dentist-marketing industry sells one answer: more Google ads. That's wrong for most practices. Here's the real breakdown of where owner-run practices get their new patients in 2026.",
          bullets: [
            {
              title: "Google + Maps (45–55%)",
              body: "GBP optimization, Maps rank, review growth, and the dental-specific service list Google actually weights. The single biggest lever for most practices.",
            },
            {
              title: "AI tools and \"best dentist near me\" (growing fast)",
              body: "Patients increasingly ask ChatGPT, Perplexity or Google's AI Overviews. These tools weight credentials, review patterns and website clarity differently than Google. We tune for all three.",
            },
            {
              title: "Referrals (still big)",
              body: "GBP is also a referral destination — when a patient refers you, the friend Googles you before calling. A clean profile closes the referral loop.",
            },
            {
              title: "Insurance plan queries",
              body: "Half of new-patient Googles include an insurance plan name. If your GBP, site, and directory listings don't surface the plans you accept, you're invisible to that whole cohort.",
            },
          ],
        },
        {
          heading: "The dental-specific setup we run in month one.",
          bullets: [
            {
              title: "Service list tuned for insurance + procedure",
              body: "We map your service list to the exact phrases insurance networks and procedure-level searches use. \"Pediatric dentistry\" vs \"children's dentist\" vs \"family dentist\" — all three matter, all three get coded correctly.",
            },
            {
              title: "Review ask automation",
              body: "We trigger review asks after specific procedure types (cleanings, cosmetic cases, first-visit experiences) — not blanket. Response rates double, and the reviews read more like referrals.",
            },
            {
              title: "AI-ready expertise content",
              body: "Your About and Services pages get rewritten in the format AI tools cite from: credentials cited by source, procedures described plainly, FAQs structured as questions. GEO for dental is one of the highest-ROI content pivots we do.",
            },
            {
              title: "Before-and-after photo governance",
              body: "HIPAA-safe handling, correct alt text and ADA compliance, and tagging for the procedure categories that drive the highest-value new patients. Most practices either skip B&A entirely or do it wrong.",
            },
          ],
        },
        {
          heading: "The dashboard dentists actually use.",
          bullets: [
            {
              title: "Cost per new patient",
              body: "Every ad dollar, every review reply, every post — tied to the new patient it produced. If your Meta ads are cheaper per patient than your Google ads, we shift. No guessing.",
            },
            {
              title: "Chair utilization by provider",
              body: "Growth plans and up include integration with Dentrix, Eaglesoft or Open Dental so the dashboard can show which marketing channel feeds which provider's schedule.",
            },
            {
              title: "Insurance-plan mix",
              body: "If 60% of inbound calls ask about a plan you don't take, you need a credentialing conversation — not another ad. The dashboard surfaces the mismatch.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "Run the audit first — then decide if we're the fit.",
        body: "Free, scored AI visibility report tailored for dental practices. See where you stand on Google, Maps and the AI tools patients are asking — in 5 minutes.",
      }}
      faqs={[
        {
          q: "Do you work with dental DSOs or just independent practices?",
          a: "Both. Multi-location practices (2–10 offices) are a sweet spot. For DSOs with 20+ locations we'll scope a custom plan — the base pricing is per-location.",
        },
        {
          q: "How do you handle HIPAA when running ads and photos?",
          a: "Signed BAA, HIPAA-safe form submissions (we never pass PHI to Meta or Google), and a before-and-after photo workflow with documented patient consent. We've done this across multiple practices — not our first rodeo.",
        },
        {
          q: "I already have an agency that only does Google Ads. Why switch?",
          a: "If ads are their only play, you're leaving the organic, GEO, review and dashboard sides on the table — which is where most dental growth actually comes from. We'll audit your current setup for free and tell you if we'd meaningfully improve it.",
        },
        {
          q: "How soon will I see new patients?",
          a: "Paid campaigns produce leads in the first week. Organic + Maps rank changes at 30–60 days. GEO (AI citation rate) tends to lag by 60–90 days. The dashboard tracks all three from day one so you're not flying blind.",
        },
        {
          q: "Do you handle website design?",
          a: "On our Website + Marketing bundle, yes. If your existing site converts well we'll leave it alone and just tune the content. If it's hurting you, we'll tell you — and offer the rebuild only if you want it.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Dental practice marketing agency"
      serviceDescription={DESCRIPTION}
    />
  );
}
