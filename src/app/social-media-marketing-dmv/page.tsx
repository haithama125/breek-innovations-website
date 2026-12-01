import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/social-media-marketing-dmv/`;
const TITLE = "Social media marketing that turns views into customers";
const DESCRIPTION =
  "Social posts and Reels that don't just rack up impressions — paired with the local search and dashboard that show which ones actually brought you customers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing for small business",
    "Instagram marketing agency",
    "local social media management",
    "Reels marketing",
    "social media with ROI tracking",
    "small business social media",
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
      eyebrow="For social-first owners"
      h1="Social that brings"
      h1Accent="customers, not just views."
      subhead="Monthly posts and Reels wired to a dashboard that proves which ones turned into calls, bookings or orders. The posts stop being guesswork."
      heroSource="social"
      builtForHeading="Built for owners whose first marketing move is social."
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
      serviceName="Social media marketing for local businesses"
      serviceDescription={DESCRIPTION}
    />
  );
}
