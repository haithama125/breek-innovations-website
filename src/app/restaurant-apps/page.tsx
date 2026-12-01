import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/restaurant-apps/`;
const TITLE = "Marketing system for restaurants";
const DESCRIPTION =
  "Fill tables on slow nights and bring diners back. Get found by hungry locals on Google, Maps and AI — and see which campaigns actually drove covers in one dashboard.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "restaurant marketing agency",
    "restaurant local SEO",
    "Google Business Profile restaurants",
    "restaurant loyalty",
    "restaurant social media management",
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

export default function Page() {
  return (
    <AudienceLanding
      eyebrow="For restaurants"
      h1="Fill tables on slow nights."
      h1Accent="Keep them coming back."
      subhead="Everything a restaurant needs to be found by hungry locals, run paid campaigns that pay for themselves, and see which nights are actually profitable — in one dashboard."
      heroSource="restaurants"
      builtForHeading="Built for independent restaurants, cafés and bars."
      bullets={[
        {
          title: "Found by hungry locals",
          body: "Menu, photos and hours synced across Google, Maps, Yelp and every directory diners check. AI engines cite you when someone asks for food nearby.",
        },
        {
          title: "Covers you can trace",
          body: "Dashboard shows which campaigns, posts and ads brought in reservations and walk-ins — not just impressions. No more guessing which night the Reel worked.",
        },
        {
          title: "Repeat diners, on autopilot",
          body: "Review-growth campaigns, email/SMS to your regulars, and loyalty flows. Keep the first visit from being the last one.",
        },
      ]}
      faqs={[
        {
          q: "Will this work alongside Toast, Square or Clover?",
          a: "Yes. We don't replace your POS — we connect to it. Reservations, online orders and sales data flow into the dashboard so you can trace a Thursday-night ad back to actual covers.",
        },
        {
          q: "What if my menu or hours change every week?",
          a: "Essentials and up include Google profile upkeep and listings sync. You tell us (or we watch the POS); we update every surface that matters — Google, Maps, Yelp, directories — in one go.",
        },
        {
          q: "Do you handle the content shoots?",
          a: "Growth and Powerhouse include monthly social content. For food, the shots make or break it — on Powerhouse we schedule one on-site shoot per month. Essentials is for restaurants that already produce their own photos and reels.",
        },
        {
          q: "I've been burned by a marketing agency before. How is this different?",
          a: "Everything you spend on ads is visible in your dashboard with the actual bookings or orders it produced. If a channel isn't paying back, we kill it — and the dashboard shows that call. No monthly PDF with pretty impression counts.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Local marketing system for restaurants"
      serviceDescription={DESCRIPTION}
    />
  );
}
