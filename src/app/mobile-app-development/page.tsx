import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/mobile-app-development/`;
const TITLE = "Marketing system for businesses with an app";
const DESCRIPTION =
  "Already have a mobile app? Make sure people can actually find your business. Local search, AI visibility and a dashboard that ties installs and revenue to the channels driving them.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "mobile app marketing",
    "app install campaigns",
    "local SEO for app-based business",
    "mobile app growth",
    "app ASO and local search",
    "app Google Business Profile",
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
      eyebrow="For owners with an app"
      h1="Your app only works if"
      h1Accent="people can find you."
      subhead="A finished app is not a marketing plan. We run the local search, AI visibility and paid campaigns that drive installs — and the dashboard that shows which ones paid for themselves."
      heroSource="mobile-app"
      builtForHeading="Built for businesses whose app is the product."
      bullets={[
        {
          title: "Installs tied to real spend",
          body: "Dashboard traces installs back to the Google ad, Meta ad, local search or AI citation that produced them. No more \"the app is doing well\" without a number.",
        },
        {
          title: "Found before the install",
          body: "Google Business Profile, local listings and AI answers tuned so you're the business that shows up — and the app comes along for the ride.",
        },
        {
          title: "Retention loops, not just acquisition",
          body: "Growth and Powerhouse plans add email/SMS and social that bring lapsed users back. The dashboard shows which retention plays are moving MRR.",
        },
      ]}
      faqs={[
        {
          q: "I thought you built apps. Do you still?",
          a: "We used to run build engagements as a separate service. We now focus on the marketing system around your app. If you need a build partner for a new app, we can refer you to teams we trust.",
        },
        {
          q: "Will this work for a SaaS app, or only consumer apps?",
          a: "Best fit is location-based or service-oriented apps — booking, ordering, loyalty, home services — where Google Maps and local search matter. For pure SaaS, our plans fit less cleanly; book a call and we'll be honest about whether we can help.",
        },
        {
          q: "Can you handle App Store Optimization (ASO) too?",
          a: "On Growth and Powerhouse we treat the App Store / Play Store listing like another local listing — screenshots, keywords, categories kept in sync with your brand. Not pure ASO specialists; we won't run keyword bidding wars against aggregators.",
        },
        {
          q: "What if I need to iterate on the app itself?",
          a: "Our monthly plans don't include app code changes. If there's a specific feature blocking marketing results (e.g. a broken onboarding step), we'll flag it and quote a fixed-scope fix separately or refer to a build partner.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Marketing system for mobile-app-based businesses"
      serviceDescription={DESCRIPTION}
    />
  );
}
