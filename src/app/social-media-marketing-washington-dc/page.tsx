import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/social-media-marketing-washington-dc/`;
const TITLE = "Social media marketing for Washington, DC businesses";
const DESCRIPTION =
  "Social media marketing for owner-run businesses in Washington, DC. Short-form video filmed at your business, your pages posted every week, Instagram and Facebook ads aimed at the neighborhoods around you, and a monthly report on what it brought in.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing Washington DC",
    "social media agency Washington DC",
    "social media management DC",
    "DC social media marketing for small business",
    "Instagram marketing Washington DC",
    "short-form video Washington DC",
    "TikTok marketing DC",
    "Instagram and Facebook ads Washington DC",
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
      eyebrow="For owner-run businesses in Washington, DC"
      h1="DC social media that reaches"
      h1Accent="the people who can walk to you."
      subhead="In DC, a lot of your customers live, work or go out a short walk or a Metro ride from your door. We make short-form video and posts that show exactly where you are and what you do, and put them in front of the people nearby."
      heroSource="dc-social"
      sections={[
        {
          eyebrow: "Content",
          heading: "What works on social media in DC.",
          intro:
            "DC is a city of neighborhoods. A post that lands on Capitol Hill can mean nothing in Georgetown, so we plan your content around the blocks you serve.",
          bullets: [
            {
              title: "Show the block, not just the business",
              body: "Name your neighborhood, your cross street, the Metro stop people use to reach you. People stop scrolling for places they recognize, and it tells someone nearby that you are close.",
            },
            {
              title: "Two crowds: weekday and weekend",
              body: "Many DC neighborhoods have an office crowd on weekdays and a different crowd on nights and weekends. We plan content for both, and post it when each one is deciding where to go.",
            },
            {
              title: "Faces people get to know",
              body: "DC has plenty of polished chains. An owner-run business wins by being a person: you, your team, your regulars. Short-form video is the easiest way to show that.",
            },
            {
              title: "New neighbors, all year",
              body: "People move in and out of DC all the time, for work, for school and with every change in government. Posting every week means the person who just moved to your block finds you.",
            },
          ],
        },
        {
          eyebrow: "Ads",
          heading: "Ads aimed at your part of the city.",
          bullets: [
            {
              title: "A tight circle around your door",
              body: "Instagram and Facebook ads can be aimed at a small area. We start with the neighborhoods around you, and only go wider when there is a reason to.",
            },
            {
              title: "Built from posts that already work",
              body: "Our ads start from content that has already proven itself. We take the Reels and posts your followers responded to and put a budget behind them.",
            },
            {
              title: "You set the budget",
              body: "Ad spend is separate from your plan and you pay for it directly. Your monthly report shows what the ads brought in.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience in DC you may be missing.",
      }}
      faqHeading="Questions DC owners ask us."
      faqs={[
        {
          q: "I am in DC but a lot of my customers come from Virginia and Maryland. Can you still help?",
          a: "Yes. We plan content for your DC neighborhood first, then aim Instagram and Facebook ads at the areas your customers travel from. If you serve the whole region, our DMV page, linked below, covers how we handle that.",
        },
        {
          q: "Do you come into the District to film?",
          a: "Yes. We plan the ideas, come to your business to shoot, then edit and caption. How often we film on site depends on your plan.",
        },
        {
          q: "Where is Breek based?",
          a: "Virginia. We work with owner-run businesses in DC, Maryland and Virginia.",
        },
        {
          q: "We already post ourselves. What would change?",
          a: "Start with the free report: it shows what is already working, so you know what to keep. From there we can take over the parts that eat your time, like filming, editing and replying to comments and messages.",
        },
        {
          q: "How soon will we see results?",
          a: "It depends on where you are starting and how often we can film, so we will not promise a number or a date. Views and reach on short-form video tend to move first. Followers, messages, bookings and walk-ins tend to follow once people nearby have seen you a few times.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More for DC and the region."
      related={[
        {
          href: "/restaurant-marketing-washington-dc/",
          label: "DC restaurants",
          note: "Social media built to fill tables at independent restaurants in the District.",
        },
        {
          href: "/social-media-marketing-dmv/",
          label: "The whole DMV",
          note: "For businesses whose customers come from DC, Maryland and Virginia.",
        },
        {
          href: "/local-marketing-arlington-va/",
          label: "Arlington, VA",
          note: "Across the river, from Rosslyn to Shirlington.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for Washington, DC businesses"
      serviceDescription={DESCRIPTION}
      areaServed={[
        { type: "City", name: "Washington, DC" },
        { type: "Place", name: "Capitol Hill, Washington, DC" },
        { type: "Place", name: "Dupont Circle, Washington, DC" },
        { type: "Place", name: "Georgetown, Washington, DC" },
        { type: "Place", name: "Shaw, Washington, DC" },
        { type: "Place", name: "H Street Corridor, Washington, DC" },
        { type: "Place", name: "Logan Circle, Washington, DC" },
        { type: "Place", name: "Adams Morgan, Washington, DC" },
      ]}
    />
  );
}
