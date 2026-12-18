import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/restaurant-marketing-washington-dc/`;
const TITLE = "Restaurant social media marketing in Washington, DC";
const DESCRIPTION =
  "Social media marketing for independent restaurants in Washington, DC. We film your food and your room, post every week, reply to comments and messages, and run Instagram and Facebook ads aimed at people nearby, so more of them book, order and walk in.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "restaurant social media marketing Washington DC",
    "restaurant marketing agency DC",
    "DC restaurant Instagram marketing",
    "restaurant TikTok marketing DC",
    "restaurant Reels Washington DC",
    "social media management for restaurants DC",
    "food video for restaurants DC",
    "Instagram and Facebook ads for restaurants DC",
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
      eyebrow="For independent DC restaurants"
      h1="DC restaurant social media that"
      h1Accent="fills tables, not just feeds."
      subhead="People decide where to eat with their phone in their hand. We film your food, your room and your people, post it every week, and aim it at diners near you, so a view turns into a booking, an order or a walk-in."
      heroSource="dc-restaurant"
      sections={[
        {
          eyebrow: "Content",
          heading: "What makes people stop, watch and book.",
          intro:
            "Food is easy to film badly. This is the content we plan for a restaurant, shot in your kitchen and your dining room.",
          bullets: [
            {
              title: "The dish, being made",
              body: "The pour, the sear, the plate landing on the pass. A short video of food being made is the kind of clip people watch to the end and send to the friend who picks the restaurant.",
            },
            {
              title: "The room on a good night",
              body: "People are choosing a night out, not only a plate. We show the room full, the bar busy and the patio when the weather turns, so they can picture themselves there.",
            },
            {
              title: "The people behind it",
              body: "Your chef, your bartender, the owner who is there every night. An independent restaurant has what a chain does not: real people with a story.",
            },
            {
              title: "What is on this week",
              body: "Specials, a new menu, happy hour, brunch, a private room. We turn what is happening this week into posts, so regulars have a reason to come back.",
            },
          ],
        },
        {
          eyebrow: "Washington, DC",
          heading: "Made for how DC eats out.",
          bullets: [
            {
              title: "Name the neighborhood",
              body: "Shaw, H Street, Capitol Hill, Georgetown, Adams Morgan. DC diners think in neighborhoods, so your captions and videos say where you are.",
            },
            {
              title: "Fill the slow nights",
              body: "A quiet Tuesday is a content brief. We plan posts, and ads on Instagram and Facebook, around the nights and hours you want fuller, aimed at people close enough to come.",
            },
            {
              title: "Answer the messages",
              body: "Do you take walk-ins? Is there a vegan option? Can you seat twelve? Those questions arrive as comments and DMs, and a slow answer can cost you the table. We reply for you.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience your restaurant may be missing.",
      }}
      faqHeading="Questions restaurant owners ask us."
      faqs={[
        {
          q: "Do you film at the restaurant?",
          a: "Yes. We plan the ideas, come to the restaurant to shoot, then edit and caption. How often we film on site depends on your plan.",
        },
        {
          q: "Will filming get in the way of service?",
          a: "We plan shoots with you ahead of time, around the hours that suit you, for example before doors open or on a quiet afternoon. You approve the content calendar before anything goes out.",
        },
        {
          q: "Can you promote events, specials and a new menu?",
          a: "Yes. Tell us what is coming and it goes into that month's content calendar. For something with a date, like a holiday menu, we can run Instagram and Facebook ads behind it too. Ad spend is separate from your plan and you pay for it directly.",
        },
        {
          q: "Do ads on Instagram and Facebook work for a restaurant?",
          a: "They can, when they are built from content that already works and aimed at people close enough to visit. We build ads from your best posts and aim them at the neighborhoods around you. You set the budget, and your monthly report shows what the ads brought in. We will not promise a number of bookings.",
        },
        {
          q: "How will I know it is bringing people in?",
          a: "Each month you get a clear report on views, reach, followers and enquiries, plus a call to decide what to make more of. Views and reach tend to move first. Bookings, orders and walk-ins tend to follow once people nearby have seen you a few times.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More for DC businesses."
      related={[
        {
          href: "/social-media-marketing-washington-dc/",
          label: "Washington, DC",
          note: "Social media for every kind of owner-run business in the District.",
        },
        {
          href: "/social-media-marketing-dmv/",
          label: "The whole DMV",
          note: "For restaurants with guests, or locations, across DC, Maryland and Virginia.",
        },
        {
          href: "/insights/local-ad-spend-1200-meta-restaurant/",
          label: "Ad budgets for restaurants",
          note: "Our guide to what a monthly Instagram and Facebook ad budget buys a restaurant.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for Washington, DC restaurants"
      serviceDescription={DESCRIPTION}
      audienceType="Independent restaurants"
      areaServed={[
        { type: "City", name: "Washington, DC" },
        { type: "Place", name: "Shaw, Washington, DC" },
        { type: "Place", name: "H Street Corridor, Washington, DC" },
        { type: "Place", name: "14th Street Corridor, Washington, DC" },
        { type: "Place", name: "Capitol Hill, Washington, DC" },
        { type: "Place", name: "Georgetown, Washington, DC" },
        { type: "Place", name: "Dupont Circle, Washington, DC" },
        { type: "Place", name: "Adams Morgan, Washington, DC" },
      ]}
    />
  );
}
