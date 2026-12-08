import type { Metadata } from "next";
import Script from "next/script";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/social-media-marketing-dmv/`;
const TITLE =
  "Social media marketing agency for DC, Maryland & Virginia businesses";
const DESCRIPTION =
  "DMV social media marketing that turns views into customers. Instagram and Facebook posts, Reels, and a dashboard that shows which ones actually brought calls, bookings and orders — for DC, Maryland and Virginia owners.";

const DMV_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Breek Innovations — DMV social media marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  priceRange: "$600–$2,000/mo",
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
    "small business social media DC Maryland Virginia",
    "DMV marketing agency",
    "Reels marketing agency",
    "social media with ROI tracking",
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
      eyebrow="For DMV social-first owners"
      h1="DC, Maryland & Virginia social that brings"
      h1Accent="customers, not just views."
      subhead="Monthly posts and Reels for DMV-area owners — wired to a dashboard that proves which ones turned into calls, bookings or orders. The posts stop being guesswork."
      heroSource="social"
      builtForHeading="Built for DMV owners whose first marketing move is social."
      bullets={[
        {
          title: "Posts with a job",
          body: "Every post and Reel is tagged with a goal (awareness, bookings, review ask). Dashboard shows which ones hit — so content gets better every month, not louder.",
        },
        {
          title: "Social + search, same team",
          body: "The Reel someone sees on Instagram and the result they get when they then Google you are handled by the same team. No handoff gaps, no 'who posts to Google?'",
        },
        {
          title: "Content that compounds",
          body: "Growth includes 12 posts + 2 Reels a month. Powerhouse scales to 20 + 4. Monthly strategy call makes sure what's working gets doubled down.",
        },
      ]}
      faqs={[
        {
          q: "Do you write the content or do I have to send ideas?",
          a: "We write it. You get a monthly content calendar to approve in a few minutes. For Powerhouse clients we schedule on-site shoots when the visuals matter.",
        },
        {
          q: "Which platforms do you post to?",
          a: "Default is Instagram and Facebook (same posts, cross-posted). We'll add TikTok or LinkedIn on Growth and Powerhouse if your audience is there.",
        },
        {
          q: "How do I know a post actually brought in a customer?",
          a: "Every post links back via tagged URLs tied to the dashboard. When someone books after seeing a Reel, the dashboard shows which post did it. No vanity metrics, no \"our reach grew 40%.\"",
        },
        {
          q: "I already post, I just need help with the strategy. Can you do just strategy?",
          a: "Strategy only is Essentials territory — quarterly check-ins and a monthly AI visibility check. Growth and Powerhouse add the execution so you don't have to post every day yourself.",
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
