import type { Metadata } from "next";
import Script from "next/script";
import { LeadLanding } from "@/components/LeadLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/restaurant-marketing-washington-dc/`;
const TITLE =
  "Restaurant marketing agency in Washington, DC — fill tables, not feeds";
const DESCRIPTION =
  "DC restaurant marketing that fills tables on slow nights. Google and Maps visibility, AI search (\"best restaurant near me\"), Instagram + Reels, and a dashboard showing which campaigns actually brought covers — not just impressions. Built for DC independent operators.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "restaurant marketing agency DC",
    "Washington DC restaurant SEO",
    "DC restaurant Google Business Profile",
    "restaurant local SEO DC",
    "DC restaurant Instagram marketing",
    "DMV restaurant marketing",
    "independent restaurant marketing DC",
    "restaurant AI visibility",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const DC_REST_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations — Washington DC restaurant marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: "$600–$2,000/mo",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Washington, D.C." },
    { "@type": "City", name: "H Street Corridor, Washington DC" },
    { "@type": "City", name: "Shaw, Washington DC" },
    { "@type": "City", name: "14th Street Corridor, Washington DC" },
    { "@type": "City", name: "Georgetown, Washington DC" },
    { "@type": "City", name: "Dupont Circle, Washington DC" },
    { "@type": "City", name: "Adams Morgan, Washington DC" },
  ],
};

export default function Page() {
  return (
    <>
      <LeadLanding
        eyebrow="For independent DC restaurants"
        h1="DC restaurant marketing that"
        h1Accent="fills tables, not feeds."
        subhead="Reach, impressions and engagement don't pay rent. Covers do. We run the Google, Maps, AI search and social system that brings hungry locals in — and a dashboard that proves which campaign filled which seat."
        heroSource="dc-restaurant"
        sections={[
          {
            heading: "Where DC diners actually find restaurants in 2026.",
            intro:
              "If you're only optimizing for Google, you're fighting over 40% of the traffic. The other 60% starts on Instagram, TikTok, ChatGPT or Perplexity. We run all of them.",
            bullets: [
              {
                title: "Google + Maps (still ~40%)",
                body: "GBP, Maps, Posts, review ask flow, menu uploads tied to the top-searched dishes in your category. The baseline every restaurant should nail first.",
              },
              {
                title: "AI tools (fastest-growing cohort)",
                body: "\"Best brunch near Logan Circle?\" is being asked of ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews a few hundred thousand times a month in DC. You want your name in the answer.",
              },
              {
                title: "Instagram + TikTok",
                body: "DC diners discover ~25% of new restaurants on Reels and TikTok. We run 12–20 posts and 2–4 Reels a month, each tagged to a goal (awareness, reservation, review ask) so the dashboard shows which ones filled tables.",
              },
              {
                title: "Review platforms (Yelp, TripAdvisor, OpenTable)",
                body: "We don't let these go stale. Fresh photos, replies within 24 hours, menu sync — all handled.",
              },
            ],
          },
          {
            heading: "The DC-specific restaurant playbook.",
            bullets: [
              {
                title: "Happy hour is a search term",
                body: "DC Googles \"happy hour near me\" 4x more than any comparable city. GBP attributes, posts and site content should treat it like a product line — because it is.",
              },
              {
                title: "Lunch-rush service radius",
                body: "Weekday 11:30–1:30 is a different search game than Friday night. We tune ad schedules and GBP Posts to ride the shift instead of averaging across it.",
              },
              {
                title: "Reservation platform choice matters for rank",
                body: "OpenTable vs Resy vs SevenRooms affects how often you show up in AI tools. We advise on the pick and make sure your GBP reservation link points to the one you want to grow.",
              },
              {
                title: "Review patterns by neighborhood",
                body: "Georgetown diners write different reviews than H Street diners. The ask timing, format and reply style should match. Templates don't work.",
              },
            ],
          },
          {
            heading: "The dashboard a restaurant actually needs.",
            bullets: [
              {
                title: "Covers tied to channel",
                body: "A reservation isn't a reservation — it was caused by a Reel, a review reply, a Google Post, or an ad. The dashboard shows which, so you know what to double down on.",
              },
              {
                title: "Slow-night radar",
                body: "Tuesday 7pm empty two weeks in a row? The dashboard flags it before you do, and we trigger the paid push or the targeted post that fills it.",
              },
              {
                title: "Cost per cover, not cost per click",
                body: "Every ad dollar maps to a cover, not to a vanity metric. If a campaign's cost per cover exceeds the menu margin, we pause it.",
              },
            ],
          },
        ]}
        midCta={{
          heading: "See your restaurant's DC visibility score today.",
          body: "Free report. 5 minutes. Scored breakdown of how you show up on Google, Maps and the five AI tools your diners ask — plus the three fixes we'd make this week.",
        }}
        faqs={[
          {
            q: "Do you handle photography and video, or do I?",
            a: "Powerhouse plans include scheduled on-site shoots. Growth and Essentials rely on your existing library plus user-generated content we source from tagged posts. Most restaurants have more than enough content — it's just not working for them.",
          },
          {
            q: "I already use OpenTable/Resy. Do you integrate with it?",
            a: "Yes. The dashboard pulls reservation data from OpenTable, Resy or SevenRooms so you can see covers alongside ad spend and social performance — not in three different tabs.",
          },
          {
            q: "How do you handle a chef change or menu refresh?",
            a: "Fast. GBP, site, listings, AI-ready content and photo updates all get coordinated in one week. We've shipped this for restaurants doing full relaunches without losing rank.",
          },
          {
            q: "Are you familiar with RAMW, DC chamber, and the neighborhood BIDs?",
            a: "Yes. The DC restaurant ecosystem has a specific link-building and press playbook — Restaurant Association of Metropolitan Washington, individual BIDs, neighborhood press. We use them.",
          },
          {
            q: "What's the fastest signal this is working?",
            a: "Call volume and map views shift in the first 2 weeks. Review flow picks up in week 2–3. Organic rank changes at 30–60 days. The dashboard shows all three from day one.",
          },
        ]}
        pageUrl={PAGE_URL}
        serviceName="Washington DC restaurant marketing agency"
        serviceDescription={DESCRIPTION}
      />
      <Script
        id="ld-dc-restaurant-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(DC_REST_SERVICE_JSONLD),
        }}
      />
    </>
  );
}
