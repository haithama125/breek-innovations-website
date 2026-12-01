import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/website-marketing-bundle/`;
const TITLE = "Website + marketing, built to be found";
const DESCRIPTION =
  "A new site built to rank in Google and get cited by AI — paired with the local search, paid campaigns and operations dashboard that fill it with customers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "website redesign for small business",
    "local business website",
    "AI-ready website",
    "marketing site with SEO",
    "small business website plus marketing",
    "website + Google Business Profile",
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
      eyebrow="For owners who need a new site"
      h1="A site that's built"
      h1Accent="to be found."
      subhead="Your setup fee covers a site reworked to be AI-readable and local-SEO-ready. Then our monthly plans fill it with customers — Google, Maps, AI, paid, all visible in one dashboard."
      heroSource="website-bundle"
      builtForHeading="Built for owners who need both a site and the growth to go with it."
      bullets={[
        {
          title: "Built to rank, not to look pretty",
          body: "Setup includes making your site AI-readable, structured data, local SEO fundamentals, and a Google Business Profile wired to it from day one.",
        },
        {
          title: "One team from design to demand",
          body: "The same team that writes your homepage writes your Google posts, your AI-ready articles and your ads. No handoff between \"website people\" and \"marketing people.\"",
        },
        {
          title: "Dashboard from launch day",
          body: "The moment your site goes live, the dashboard starts showing where traffic is coming from, which pages are converting, and what each channel costs.",
        },
      ]}
      faqs={[
        {
          q: "Does the monthly plan include the site build?",
          a: "No — the $750 setup fee covers the initial build and AI-readiness pass for a straightforward marketing site (home, services, contact, a few content pages). A larger site (multi-location, e-commerce, booking flows) is a separate fixed-scope quote on top. Monthly plans cover ongoing marketing and content, not major new development.",
        },
        {
          q: "I already have a site. Do I need to rebuild it?",
          a: "Often no. The setup covers making your current site AI-readable and local-SEO-ready without a full rebuild. If your current site is genuinely holding you back, we'll say so on the call.",
        },
        {
          q: "Who owns the site and the domain?",
          a: "You. Always. We register everything under your account, hand over credentials, and nothing we build locks you in. If you leave, your site goes with you.",
        },
        {
          q: "Can I pick the monthly plan later?",
          a: "Yes. Some owners start with just the setup to get a usable site live and the free visibility report in hand, then decide between Essentials, Growth or Powerhouse. We'll quote both options on the call.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Website + marketing system for local businesses"
      serviceDescription={DESCRIPTION}
    />
  );
}
