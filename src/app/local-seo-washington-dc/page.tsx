import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/local-seo-washington-dc/`;
const TITLE =
  "Local SEO agency in Washington, DC — Google, Maps and AI visibility";
const DESCRIPTION =
  "Washington DC local SEO agency for owner-run businesses. Google Business Profile management, Maps rank, AI search visibility (ChatGPT, Perplexity, Google AI Overviews), and a dashboard that shows which channels pay for themselves — built for DC's neighborhood economies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "local SEO agency Washington DC",
    "Washington DC SEO",
    "DC Google Business Profile management",
    "DC local marketing agency",
    "Washington DC Google Maps marketing",
    "DMV local SEO",
    "Capitol Hill marketing agency",
    "Dupont Circle local SEO",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const DC_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations — Washington DC local SEO",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: "$600–$2,000/mo",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Washington, D.C." },
    { "@type": "City", name: "Capitol Hill, Washington DC" },
    { "@type": "City", name: "Dupont Circle, Washington DC" },
    { "@type": "City", name: "Georgetown, Washington DC" },
    { "@type": "City", name: "Shaw, Washington DC" },
    { "@type": "City", name: "H Street Corridor, Washington DC" },
    { "@type": "City", name: "Logan Circle, Washington DC" },
    { "@type": "City", name: "Adams Morgan, Washington DC" },
  ],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        eyebrow="For DC owner-run businesses"
        h1="Washington DC local SEO"
        h1Accent="that ranks across the city, not just one block."
        subhead="DC local search is a neighborhood game — the keyword that wins in Capitol Hill loses in Georgetown. We build the Google Business Profile, Maps and AI visibility that holds up across every ZIP code where your customers actually search."
        heroSource="dc-local-seo"
        sections={[
          {
            heading: "Built for DC's neighborhood economies.",
            intro:
              "Owner-run restaurants, med spas, salons, dental practices, home services and professional firms across every DC ward — not VA commuters, not Maryland suburbs. (Those have their own pages.)",
            bullets: [
              {
                title: "GBP optimized by neighborhood",
                body: "A Dupont dental office and a Shaw dental office don't rank for the same terms. We tune categories, services and Posts cadence to the neighborhood you actually serve.",
              },
              {
                title: "AI visibility across the five tools",
                body: "When someone asks ChatGPT \"best hair salon near U Street?\" we want your name in the answer. Perplexity, Claude, Gemini and Google AI Overviews too.",
              },
              {
                title: "Review growth that compounds",
                body: "DC customers read reviews — 83% of them per BrightLocal. We run the review-ask flow so new customers see a stream of recent, replied-to reviews, not a wall of two-year-olds.",
              },
              {
                title: "Listings synced across 25+ directories",
                body: "Yelp, Nextdoor, BBB, Apple Maps, Bing Places, and the industry-specific directories Google actually weights. One name, one address, one phone — everywhere.",
              },
            ],
          },
          {
            heading: "Why DC owners pick Breek over the big agencies.",
            bullets: [
              {
                title: "One service, not a quote-every-time game",
                body: "Essentials $600/mo. Growth $1,200/mo. Powerhouse $2,000/mo. Pick the tier that matches how much growth you're ready for. No ambiguous retainers.",
              },
              {
                title: "You see what's working in one dashboard",
                body: "Calls, map views, directions, bookings and revenue — tied to the campaign, post or search that caused them. No more \"trust the agency\" reports at the end of the month.",
              },
              {
                title: "GEO is included, not sold as an upsell",
                body: "Every plan covers AI search visibility. We're not going to charge you extra to make sure ChatGPT names you — it's table stakes now.",
              },
              {
                title: "3-month minimum, then month-to-month",
                body: "No one-year contracts. If the dashboard doesn't show it's working, you leave. Nothing we build locks you in — you own your GBP, your ads, your dashboard, your site.",
              },
            ],
          },
          {
            heading: "The DC-specific things we fix in month one.",
            bullets: [
              {
                title: "The wrong primary category",
                body: "Most DC medical practices should be listed as \"Family practice physician\" not \"Medical clinic.\" Most DC restaurants should pick a cuisine category, not just \"Restaurant.\" This single change can move you 10+ positions.",
              },
              {
                title: "Missing service-area wards",
                body: "If you're on H Street but take walk-ins from Shaw, Capitol Hill and NoMa, your service area should say so. Google uses service areas as a ranking signal — a lot of profiles leave it empty.",
              },
              {
                title: "Review replies with neighborhood keywords",
                body: "A review reply that says \"thanks, glad you enjoyed the brunch in Adams Morgan\" is a free local-keyword signal to Google. Most owners just type \"thank you!\"",
              },
            ],
          },
        ]}
        midCta={{
          heading: "See how your DC business ranks today.",
          body: "Enter your name above. In five minutes you'll have a scored report of your Google, Maps and AI visibility — plus the three fixes we'd make first.",
        }}
        faqs={[
          {
            q: "I'm in DC but my customers come from NoVA — can you still help?",
            a: "Yes. We'll set up your service area to include Arlington, Alexandria and Fairfax County so you rank for \"near me\" searches from commuters too. The same system covers both.",
          },
          {
            q: "Do you work with DC professional services (law, accounting, consulting)?",
            a: "Yes. Professional services have specific GEO quirks — citation patterns differ, review strategy is tighter, and the AI tools weight credentials more heavily. We handle those.",
          },
          {
            q: "How does this compare to what the big DC marketing agencies charge?",
            a: "Most DC agencies quote $2,500–$6,000/mo for retainers and don't include GEO. Our Powerhouse plan at $2,000/mo covers everything plus the dashboard. For most owner-run businesses, Growth at $1,200 is the fit.",
          },
          {
            q: "Can you handle both DC and a Maryland location?",
            a: "Yes. Multi-location owners get a single dashboard with per-location breakdowns. Pricing is per location after the first — ask us for a quick quote if you have 2+ spots.",
          },
          {
            q: "Where's Breek based?",
            a: "Virginia. We work across the entire DMV region, with clients in all three jurisdictions. See our DMV-wide service page for more.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Washington DC local SEO agency"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-dc-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DC_SERVICE_JSONLD) }}
      />
    </>
  );
}
