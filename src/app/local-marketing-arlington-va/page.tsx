import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/local-marketing-arlington-va/`;
const TITLE = "Social media marketing for Arlington, VA businesses";
const DESCRIPTION =
  "Social media marketing for owner-run businesses in Arlington, VA, from Clarendon and Ballston to Rosslyn, Crystal City and Shirlington. Short-form video, weekly posting, Instagram and Facebook ads aimed at your part of the county, and a monthly report.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing Arlington VA",
    "social media agency Arlington VA",
    "social media management Arlington Virginia",
    "Clarendon social media marketing",
    "Ballston social media marketing",
    "Instagram marketing Arlington VA",
    "short-form video Arlington VA",
    "social media agency Northern Virginia",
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
      eyebrow="For owner-run businesses in Arlington, VA"
      h1="Arlington social media that makes you"
      h1Accent="the place new neighbors find first."
      subhead="Arlington has a lot of renters and a lot of people who are new to the area. They pick a gym, a salon, a dentist and a Friday night spot from their phone. We make the short-form video and posts that put your business in front of them, from Rosslyn to Shirlington."
      heroSource="arlington-local"
      sections={[
        {
          eyebrow: "Arlington",
          heading: "What matters on social media in Arlington.",
          bullets: [
            {
              title: "New people, all the time",
              body: "Someone who moved to Ballston last week has no regular spots yet. Steady posting and short-form video are how you become one of them before the place down the street does.",
            },
            {
              title: "Each neighborhood is its own crowd",
              body: "Clarendon on a Saturday night, Rosslyn at weekday lunch and Shirlington on a Sunday afternoon are different audiences. We name your neighborhood in your content and plan posts for the crowd you serve.",
            },
            {
              title: "Close to DC, but not DC",
              body: "People in Arlington are a few Metro stops from the District, so you are competing with places across the river too. Content that shows what is good right here gives them a reason to stay local.",
            },
            {
              title: "Offices and apartments, side by side",
              body: "Rosslyn, Crystal City and Pentagon City mix big offices with a lot of apartments. If you are nearby, we aim your ads at the people who work and live around you, not at the whole county.",
            },
          ],
        },
        {
          eyebrow: "Getting started",
          heading: "Three things to get right first.",
          bullets: [
            {
              title: "Say where you are",
              body: "Put your neighborhood in your bio, your captions and your videos. It sounds small. It is how someone scrolling in Courthouse knows you are around the corner and not across the county.",
            },
            {
              title: "Post every week, not in bursts",
              body: "A page that went quiet in the spring looks closed. We build a monthly content calendar you approve in minutes, then post for you every week.",
            },
            {
              title: "Put short-form video first",
              body: "Reels, TikToks and Shorts get shown to people who do not follow you yet, and that is exactly who a new neighbor is. We plan the ideas, shoot at your business, then edit and caption.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience in Arlington you may be missing.",
      }}
      faqHeading="Questions Arlington owners ask us."
      faqs={[
        {
          q: "My customers come from DC and Alexandria too. Can you cover that?",
          a: "Yes. We plan content around your Arlington neighborhood, then aim Instagram and Facebook ads at the other areas your customers come from. Ad spend is separate from your plan: you set the budget and pay for it directly.",
        },
        {
          q: "Do you film at my business in Arlington?",
          a: "Yes. We plan the ideas, come to your business to shoot, then edit and caption. How often we film on site depends on your plan. Breek is based in Virginia.",
        },
        {
          q: "Which platforms matter most here?",
          a: "It depends on who your customers are. Instagram and TikTok tend to reach a younger crowd, Facebook tends to reach more homeowners and families, and the same short video can go out as a YouTube Short too. Your free report includes a score for platform coverage, so you can see where you stand.",
        },
        {
          q: "How soon will I see results?",
          a: "It depends on where you are starting and how often we can film, so we will not promise a number or a date. Views and reach on short-form video tend to move first. Followers, messages, bookings and walk-ins tend to follow once people nearby have seen you a few times.",
        },
        {
          q: "What is the minimum commitment?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More for Northern Virginia and the region."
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
          href: "/local-marketing-bethesda-md/",
          label: "Bethesda, MD",
          note: "Bethesda Row, Woodmont Triangle, Chevy Chase and North Bethesda.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for Arlington, VA businesses"
      serviceDescription={DESCRIPTION}
      areaServed={[
        { type: "AdministrativeArea", name: "Arlington County, VA" },
        { type: "Place", name: "Clarendon, Arlington, VA" },
        { type: "Place", name: "Courthouse, Arlington, VA" },
        { type: "Place", name: "Ballston, Arlington, VA" },
        { type: "Place", name: "Rosslyn, Arlington, VA" },
        { type: "Place", name: "Crystal City, Arlington, VA" },
        { type: "Place", name: "Pentagon City, Arlington, VA" },
        { type: "Place", name: "Shirlington, Arlington, VA" },
      ]}
    />
  );
}
