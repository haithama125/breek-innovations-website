import type { Metadata } from "next";
import { AudienceLanding } from "@/components/AudienceLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/social-media-marketing-dmv/`;
const TITLE = "Social media marketing agency for DC, Maryland and Virginia";
const DESCRIPTION =
  "Social media marketing for local businesses across DC, Maryland and Virginia. We plan, film, edit and post your Reels, TikToks and Shorts, manage your pages, run Instagram and Facebook ads, and report on what it brought in.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing DMV",
    "social media agency DMV",
    "social media marketing agency DC Maryland Virginia",
    "social media agency Northern Virginia",
    "social media management Maryland",
    "short-form video agency DMV",
    "Instagram Reels for local business DMV",
    "TikTok marketing DMV",
    "Instagram and Facebook ads DMV",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
};

export default function Page() {
  return (
    <AudienceLanding
      eyebrow="For local businesses across the DMV"
      h1="DMV social media that brings in"
      h1Accent="local customers, not just views."
      subhead="We plan, film, edit and post your content, reply to your comments and messages, and run ads on Instagram and Facebook. One team, for owner-run businesses in DC, Maryland and Virginia."
      heroSource="social"
      builtForHeading="Built for businesses that serve more than one corner of the DMV."
      bullets={[
        {
          title: "We come to you to film",
          body: "Short-form video works best when it is shot where the work happens: your kitchen, your chair, your shop floor. We plan the ideas, shoot at your business, then edit and caption every clip as a Reel, a TikTok and a Short.",
        },
        {
          title: "Aimed at your side of the river",
          body: "The DMV is not one market. Someone in Fairfax is unlikely to drive to Silver Spring for a haircut. We plan your posts, and aim your Instagram and Facebook ads, at the areas your customers really come from.",
        },
        {
          title: "One team for all of it",
          body: "Content calendar, filming, posting, replies and ads are handled by the same people, with one point of contact for you. Each month you get a clear report on views, reach, followers and enquiries.",
        },
      ]}
      faqHeading="Questions DMV owners ask us."
      faqs={[
        {
          q: "Which parts of the DMV do you work in?",
          a: "Washington, DC, Northern Virginia and Maryland. Breek is based in Virginia. If you want the detail for your area, we have separate pages for businesses in DC, Arlington and Bethesda, linked below.",
        },
        {
          q: "Do you film at my business?",
          a: "Yes. We plan the ideas, come to your business to shoot, then edit and caption. How often we film on site depends on your plan.",
        },
        {
          q: "Which platforms do you post on?",
          a: "Instagram, Facebook, TikTok and YouTube. Short-form video goes out as Reels, TikToks and YouTube Shorts. Which platforms we run for you depends on your plan and on where your local customers spend their time.",
        },
        {
          q: "My customers come from DC, Maryland and Virginia. Can ads cover all three?",
          a: "Yes. Instagram and Facebook ads can be aimed at the specific areas you choose, so we build them around where your customers come from, not one blanket area. We make the ads from posts that already do well. Ad spend is separate from your plan: you set the budget and pay for it directly.",
        },
        {
          q: "How will I know it is working?",
          a: "Each month you get a clear report on views, reach, followers and enquiries, plus a call to decide what to make more of next month. We will not promise a number or a date. What tends to move first is what you can see yourself: your pages are active, and views and reach on short-form video start to pick up.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="Pages for your part of the DMV."
      related={[
        {
          href: "/social-media-marketing-washington-dc/",
          label: "Washington, DC",
          note: "Social media for businesses inside the District, planned neighborhood by neighborhood.",
        },
        {
          href: "/local-marketing-arlington-va/",
          label: "Arlington, VA",
          note: "From Clarendon and Ballston to Crystal City and Shirlington.",
        },
        {
          href: "/local-marketing-bethesda-md/",
          label: "Bethesda, MD",
          note: "Bethesda Row, Woodmont Triangle, Chevy Chase and North Bethesda.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for DC, Maryland and Virginia businesses"
      serviceDescription={DESCRIPTION}
      areaServed={[
        { type: "City", name: "Washington, DC" },
        { type: "State", name: "Maryland" },
        { type: "State", name: "Virginia" },
        { type: "City", name: "Arlington, VA" },
        { type: "City", name: "Alexandria, VA" },
        { type: "City", name: "Fairfax, VA" },
        { type: "City", name: "Bethesda, MD" },
        { type: "City", name: "Silver Spring, MD" },
      ]}
    />
  );
}
