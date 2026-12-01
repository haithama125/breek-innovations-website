import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/app-marketing-bundle/`;
const TITLE = "App + marketing, run as one system";
const DESCRIPTION =
  "If your business revolves around an app, the install isn't the win — the second order is. We run the local search, paid campaigns and dashboard that turn your app into a customer engine.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "app marketing agency",
    "mobile app growth marketing",
    "app installs and retention",
    "small business app marketing",
    "app ads management",
    "app analytics dashboard",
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
      eyebrow="For app-first businesses"
      h1="Installs are easy."
      h1Accent="Second orders are the business."
      subhead="We run local search, paid acquisition and retention loops around your existing app — and tie every install, order and churn signal to the campaign that caused it."
      heroSource="app-bundle"
      builtForHeading="Built for app-first businesses that need growth, not another build."
      bullets={[
        {
          title: "One acquisition engine",
          body: "Local SEO, Google Business, Meta and Google ads, AI search — all pointed at installs and bookings, all visible in one dashboard with cost-per-install and return.",
        },
        {
          title: "Retention wired in",
          body: "Email, SMS and push campaigns timed to the drop-off points in your funnel. Powerhouse adds an AI assistant that can answer \"which cohort is churning fastest?\" in plain English.",
        },
        {
          title: "No more 'the app is doing well'",
          body: "Dashboard shows MRR, active users, cost per install, cost per booking, and which channels are earning their keep. If a channel can't prove itself, we pause it.",
        },
      ]}
      faqs={[
        {
          q: "Do you build the app, or only run marketing for it?",
          a: "Marketing only. Our plans are the monthly system around an app that already exists. If you need a build partner, we can refer teams we trust.",
        },
        {
          q: "What kind of apps does this work best for?",
          a: "Booking, ordering, loyalty, local services — anything where your customer is near a location and found through Google or Maps. Pure SaaS or games aren't our sweet spot.",
        },
        {
          q: "I run ads already. Why would I switch?",
          a: "Most app owners can see impressions and installs but can't trace them to revenue by channel. The dashboard does that in one place and shows you what to cut. Book the call — if your current setup is better, we'll tell you.",
        },
        {
          q: "Is the $750 setup fee on top of the monthly?",
          a: "Yes, one-time. It covers the initial research report, dashboard configuration, Google Business Profile, listings cleanup, and making your site AI-readable. Waived on Powerhouse with a 6-month plan.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Growth marketing system for app-first businesses"
      serviceDescription={DESCRIPTION}
    />
  );
}
