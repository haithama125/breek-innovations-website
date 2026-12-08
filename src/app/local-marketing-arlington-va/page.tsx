import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/local-marketing-arlington-va/`;
const TITLE =
  "Local marketing agency in Arlington, VA — Google, Maps & AI visibility";
const DESCRIPTION =
  "Arlington VA local marketing agency for owner-run businesses in Clarendon, Ballston, Rosslyn, Pentagon City and Shirlington. Google Business Profile, Maps rank, AI search visibility, and a dashboard that shows which channels pay for themselves.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "local marketing agency Arlington VA",
    "Arlington Virginia SEO",
    "Arlington Google Business Profile",
    "Clarendon marketing agency",
    "Ballston local SEO",
    "Rosslyn marketing",
    "Pentagon City local marketing",
    "Northern Virginia marketing agency",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const ARL_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations — Arlington VA local marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: "$600–$2,000/mo",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "City", name: "Arlington, VA" },
    { "@type": "City", name: "Clarendon, Arlington VA" },
    { "@type": "City", name: "Ballston, Arlington VA" },
    { "@type": "City", name: "Rosslyn, Arlington VA" },
    { "@type": "City", name: "Pentagon City, Arlington VA" },
    { "@type": "City", name: "Shirlington, Arlington VA" },
    { "@type": "City", name: "Courthouse, Arlington VA" },
  ],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        eyebrow="For Arlington VA owner-run businesses"
        h1="Arlington local marketing"
        h1Accent="built for Clarendon to Pentagon City."
        subhead="Arlington is five submarkets stacked on top of each other — Clarendon's walk-in economy, Rosslyn's lunch rush, Ballston's residential pull, Pentagon City's commuter wave. Local SEO that averages across them loses. We tune Google, Maps and AI visibility by neighborhood."
        heroSource="arlington-local"
        sections={[
          {
            heading: "The submarket playbook for Arlington.",
            bullets: [
              {
                title: "Clarendon / Courthouse",
                body: "Walk-in rich, review-driven, Metro-accessible. GBP wins here come from recency of reviews and Google Posts tied to the night-out economy.",
              },
              {
                title: "Ballston",
                body: "Residential + office hybrid. Service-area signals and lunch/weekend hours differentiation matter more here than in the pure walk-in corridors.",
              },
              {
                title: "Rosslyn",
                body: "Office-heavy lunch rush. Weekday 11:30–1:30 search spikes reward profiles with current menus, order-online attributes and quick-service categories.",
              },
              {
                title: "Pentagon City / Crystal City",
                body: "Mall economy plus HQ2 spillover. Amazon's arrival shifted \"near me\" search volume up 40%+ in the area. Profiles that haven't refreshed in 2 years are losing ground fast.",
              },
              {
                title: "Shirlington",
                body: "Smaller, denser, highly review-sensitive. A clean reply-rate and up-to-date photos move the needle more than ad spend in this submarket.",
              },
            ],
          },
          {
            heading: "Three fixes we make in the first 30 days.",
            bullets: [
              {
                title: "Service areas by ZIP, not by city name",
                body: "\"Arlington\" is 25 ZIP codes. We set service areas per ZIP so you rank for Pentagon City searches without diluting Clarendon ones.",
              },
              {
                title: "Review ask timing by day of week",
                body: "Arlington customers reply to review asks at different rates on different days. We time the ask to the behavior, not to a fixed template.",
              },
              {
                title: "AI-readable site content for the five tools",
                body: "Your site's About and Services pages get rewritten so ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews can actually quote them when asked \"best X in Arlington VA.\"",
              },
            ],
          },
        ]}
        midCta={{
          heading: "See how your Arlington business is doing today.",
          body: "The free report shows your Google, Maps and AI visibility by submarket — so you can see if you're leaking traffic to Clarendon vs. Ballston or vice versa.",
        }}
        faqs={[
          {
            q: "I'm in Arlington but customers come from DC and Alexandria too — can you cover all three?",
            a: "Yes. We'll set up service areas across the DMV corridor so you rank for \"near me\" searches from commuters and weekend visitors, not just Arlington residents.",
          },
          {
            q: "How do you handle Amazon HQ2 traffic shifts?",
            a: "We watch Google Trends and Search Console data for Pentagon City and Crystal City monthly. When new keyword clusters show up (they do — frequently), we tune your profile and content to match.",
          },
          {
            q: "Do you do ads too, or just organic?",
            a: "Both. Growth and Powerhouse plans include paid Meta and Google ads targeted to Arlington ZIPs — tied to the same dashboard so you can see exactly which campaign brought a customer.",
          },
          {
            q: "What's the minimum commitment?",
            a: "3 months, then month-to-month with 30 days' notice. You own your GBP, dashboard data, ads and content — we don't lock you in.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Arlington VA local marketing agency"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-arlington-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARL_SERVICE_JSONLD) }}
      />
    </>
  );
}
