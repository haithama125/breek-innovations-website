import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/medical-spa-marketing/`;
const TITLE =
  "Medical spa marketing agency — Google, Maps, AI and Instagram, all tied to bookings";
const DESCRIPTION =
  "Medical spa marketing for independent operators. Google Business Profile, Maps rank, AI search visibility, Instagram + Reels, and a dashboard that ties every booking back to the channel that caused it. Built for med spa economics.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "medical spa marketing agency",
    "med spa SEO",
    "med spa Instagram marketing",
    "med spa Google Business Profile",
    "aesthetics clinic marketing",
    "Botox clinic SEO",
    "laser clinic marketing",
    "wellness spa marketing",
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
      h1="Med spa marketing that"
      h1Accent="actually books the chair."
      subhead="Med spa customers don't book from an ad impression — they book after they've checked Google reviews, watched a Reel, Googled you, and asked ChatGPT if you're legit. We cover all four surfaces, and the dashboard shows which one tipped them."
      heroSource="medspa-marketing"
      sections={[
        {
          heading: "The four surfaces a med spa customer touches before booking.",
          bullets: [
            {
              title: "Instagram / TikTok (discovery)",
              body: "~55% of new med spa customers first hear about a provider on Instagram or TikTok. Growth plans include 12 posts + 2 Reels a month — Powerhouse scales to 20 + 4, with scheduled on-site shoots for high-margin treatments.",
            },
            {
              title: "Google Search + Maps (verification)",
              body: "Even after social discovery, 85%+ Google the spa before booking. GBP, Maps rank, reviews and site content are the trust layer. Weak ones kill the social-funnel conversion.",
            },
            {
              title: "AI tools (second-opinion phase)",
              body: "\"Is [spa name] reputable?\" and \"best Botox near me\" are top ChatGPT and Perplexity queries in aesthetics. If the AI can't speak confidently about you, you lose this segment.",
            },
            {
              title: "Reviews on Google, RealSelf and Yelp (final decision)",
              body: "Med spa review patterns differ by platform. RealSelf is credential-weighted. Google is volume-weighted. Yelp is recency-weighted. We run all three — most agencies run one.",
            },
          ],
        },
        {
          heading: "The treatments that reward tight marketing coverage.",
          bullets: [
            {
              title: "Injectables (Botox, filler)",
              body: "Highest search volume, most competitive. Winning requires a specific review strategy, before/after photo governance, and AI-ready content that names the toxin brands and techniques (\"Masseter Botox\" vs \"TMJ Botox\" vs \"jawline slimming\" are three different searches).",
            },
            {
              title: "Laser (hair removal, resurfacing, body contouring)",
              body: "Brand-name queries matter — CoolSculpting, Morpheus8, BBL, Fraxel. GBP services and site content should list devices by name. Google and AI tools use these as entity signals.",
            },
            {
              title: "Wellness (IV therapy, hormone, peptides)",
              body: "Fastest-growing segment, most GEO-sensitive (customers research deeply before booking). We tune site content to AI-citable formats — this segment punishes marketing-fluff writing.",
            },
          ],
        },
        {
          heading: "The dashboard tuned for med spa economics.",
          bullets: [
            {
              title: "Booking value by treatment",
              body: "A $150 Botox touch-up and a $3,500 CoolSculpting package are not the same lead. The dashboard weights conversions by treatment value so you don't chase volume at the expense of margin.",
            },
            {
              title: "Repeat-booking rate by channel",
              body: "Instagram-sourced customers rebook at different rates than Google-sourced ones. The dashboard shows the LTV by channel so ad budget shifts in the right direction.",
            },
            {
              title: "Consult-to-book ratio",
              body: "If your consults convert at 40% and industry average is 65%, the marketing isn't the problem — the consult is. We flag this so you spend training budget, not ad budget.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See where you stand across all four surfaces.",
        body: "Free scored report of your Google, Maps, AI visibility and Instagram reach — tailored for a med spa. In your inbox in 5 minutes.",
      }}
      faqs={[
        {
          q: "Do you handle HIPAA / patient privacy on ads and form submissions?",
          a: "Yes. BAA on file, HIPAA-safe form submissions (we strip PHI before anything hits Meta's or Google's pixel), and before/after photo workflows with documented consent. This is table stakes for medical.",
        },
        {
          q: "I use Boulevard / Zenoti / Mindbody — do you integrate?",
          a: "Yes on all three. Bookings and treatment data flow into the dashboard so cost-per-booking is tied to the actual booking platform, not a landing page form.",
        },
        {
          q: "Can you handle multi-location med spas?",
          a: "Yes. Per-location pricing after the first. The dashboard surfaces per-location performance so you can tell which spa is pulling and which is leaking.",
        },
        {
          q: "What about compliance with Meta's medical advertising rules?",
          a: "We stay inside the lines — no before/after shots in paid, no body-part targeting, approved claim language only. We've had zero ad account suspensions on med spa accounts under this process.",
        },
        {
          q: "How do I know the Reels you make will convert, not just get views?",
          a: "Every Reel is tagged with a goal and a tracking link. The dashboard shows which Reels produced bookings and which only got reach. Content gets better every month because we can see what works.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Medical spa marketing agency"
      serviceDescription={DESCRIPTION}
    />
  );
}
