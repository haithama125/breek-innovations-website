import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/local-marketing-bethesda-md/`;
const TITLE = "Social media marketing for Bethesda, MD businesses";
const DESCRIPTION =
  "Social media marketing for owner-run businesses in Bethesda, MD, including Bethesda Row, Woodmont Triangle, Chevy Chase and North Bethesda. Content that earns trust before the first visit, pages that stay active, and Instagram and Facebook ads aimed at nearby customers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing Bethesda MD",
    "social media agency Bethesda MD",
    "social media management Bethesda Maryland",
    "Bethesda Row social media marketing",
    "Chevy Chase social media marketing",
    "Instagram marketing Bethesda MD",
    "social media agency Montgomery County MD",
    "short-form video Bethesda MD",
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
    <LeadLanding
      eyebrow="For owner-run businesses in Bethesda, MD"
      h1="Bethesda social media that"
      h1Accent="earns trust before the first visit."
      subhead="People in Bethesda tend to look closely before they try somewhere new: your page, your posts, how you reply. We keep your social media active, well made and honest, so the first impression matches the business you have built."
      heroSource="bethesda-local"
      sections={[
        {
          eyebrow: "Bethesda",
          heading: "What matters on social media in Bethesda.",
          bullets: [
            {
              title: "Your page gets checked first",
              body: "Before a first visit, many people open your Instagram or Facebook to see if you are still active and what you are like. A page with recent posts and answered comments does that job. A page that stopped last year does the opposite.",
            },
            {
              title: "Well made beats often",
              body: "A few well made videos a month do more for you than a daily post that looks rushed. We plan the ideas, film at your business, then edit and caption, so what goes up looks like it belongs to you.",
            },
            {
              title: "Facebook still counts here",
              body: "Parents and long-time residents are often on Facebook more than TikTok. We post where your customers really are, which is why we cover Instagram, Facebook, TikTok and YouTube.",
            },
            {
              title: "Regulars are the business",
              body: "In a place where people stay for years, a new customer can turn into years of visits. Posting every week keeps you in front of the regulars you have and the neighbors who have not tried you yet.",
            },
          ],
        },
        {
          eyebrow: "Getting started",
          heading: "Three things to get right first.",
          bullets: [
            {
              title: "Put the owner on camera",
              body: "People here like to know who they are buying from. A short video of you explaining what you do, in your own words, builds more trust than a stock photo ever will.",
            },
            {
              title: "Answer every comment and message",
              body: "A question left unanswered under a post is a customer who went somewhere else. We reply to comments and messages for you, so nobody is left waiting.",
            },
            {
              title: "Aim ads at your side of the county",
              body: "Instagram and Facebook ads can be aimed at Bethesda, Chevy Chase, North Bethesda and Kensington, not at the whole region. We build them from posts that already do well. You set the budget and pay for it directly.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience in Bethesda you may be missing.",
      }}
      faqHeading="Questions Bethesda owners ask us."
      faqs={[
        {
          q: "I have a location in Bethesda and one in DC. Can you handle both?",
          a: "Yes. We plan content for each location, because what works on Bethesda Row is not always what works in the District. Tell us on the first call and we will talk through how a plan would cover both.",
        },
        {
          q: "I run a professional practice. Does social media make sense for us?",
          a: "Yes, with a different tone. For a dental, medical or legal practice the content is about who you are and how you help: meeting the team, answering common questions, showing the space. You approve the content calendar before anything goes out.",
        },
        {
          q: "Do you work with businesses in Chevy Chase, North Bethesda and Kensington?",
          a: "Yes. We plan content around the neighborhood you are in, and ads on Instagram and Facebook can be aimed at the nearby areas your customers come from.",
        },
        {
          q: "How soon will I see results?",
          a: "It depends on where you are starting and how often we can film, so we will not promise a number or a date. What tends to move first is what you can see yourself: your pages are active and posts go out on schedule. Followers, messages, bookings and calls tend to follow once people nearby have seen you a few times.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More for Maryland and the region."
      related={[
        {
          href: "/social-media-marketing-dmv/",
          label: "The whole DMV",
          note: "For businesses whose customers come from DC, Maryland and Virginia.",
        },
        {
          href: "/social-media-marketing-washington-dc/",
          label: "Washington, DC",
          note: "Social media for businesses inside the District.",
        },
        {
          href: "/local-marketing-arlington-va/",
          label: "Arlington, VA",
          note: "From Clarendon and Ballston to Crystal City and Shirlington.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for Bethesda, MD businesses"
      serviceDescription={DESCRIPTION}
      areaServed={[
        { type: "City", name: "Bethesda, MD" },
        { type: "Place", name: "Bethesda Row, Bethesda, MD" },
        { type: "Place", name: "Woodmont Triangle, Bethesda, MD" },
        { type: "City", name: "Chevy Chase, MD" },
        { type: "City", name: "North Bethesda, MD" },
        { type: "City", name: "Kensington, MD" },
        { type: "AdministrativeArea", name: "Montgomery County, MD" },
      ]}
    />
  );
}
