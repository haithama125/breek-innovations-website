import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/home-services-marketing/`;
const TITLE = "Social media marketing for home service businesses";
const DESCRIPTION =
  "Social media marketing for HVAC, plumbing, electrical, roofing and remodeling businesses. Before and after videos of real jobs, your crew on camera, weekly posting, and Instagram and Facebook ads aimed at the neighborhoods you serve.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing for home services",
    "home services marketing agency",
    "HVAC social media marketing",
    "plumber social media marketing",
    "electrician social media marketing",
    "roofing social media marketing",
    "contractor Reels and TikTok",
    "Facebook and Instagram ads for contractors",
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
      eyebrow="For HVAC, plumbing, electrical, roofing and remodeling"
      h1="Home services social media that makes you"
      h1Accent="the name they already know."
      subhead="Nobody scrolls Instagram looking for an emergency plumber. But when the water heater goes, people call the company they have already seen doing good work nearby. We film your jobs and your crew, and keep you in front of homeowners in your area."
      heroSource="home-services"
      sections={[
        {
          eyebrow: "Content",
          heading: "What a home service business should post.",
          intro:
            "You finish work worth showing every day. Most of it never gets filmed. This is what we plan and shoot.",
          bullets: [
            {
              title: "Before and after",
              body: "The old panel and the new one. The bathroom gutted and the bathroom finished. A job done right is the most convincing content you have.",
            },
            {
              title: "The crew who shows up",
              body: "People are letting you into their home. A short video of the tech who will knock on the door does more for trust than any slogan.",
            },
            {
              title: "Quick tips that save a call",
              body: "How to shut off the water. When to change a filter. What that noise from the furnace means. Useful answers get saved and shared, and they make you the expert on the street.",
            },
            {
              title: "The job, start to finish",
              body: "An install or a repair cut down to a short video. It shows how you work, and how tidy you leave the place.",
            },
          ],
        },
        {
          eyebrow: "By trade",
          heading: "Ideas for your trade.",
          bullets: [
            {
              title: "HVAC",
              body: "The first hot week and the first cold snap are when people think about their system. We plan seasonal tips and tune-up reminders so they go out ahead of both.",
            },
            {
              title: "Plumbing",
              body: "A clogged drain cleared or a leak traced makes a video people watch to the end. Add simple how-to tips and they remember you when it is their turn.",
            },
            {
              title: "Electrical",
              body: "Panel upgrades, car chargers, new lighting. Clear before and after shots, plus safety tips that homeowners pass on to each other.",
            },
            {
              title: "Roofing",
              body: "The finished roof from the street, and what storm damage really looks like up close, so homeowners know when it is time to call.",
            },
            {
              title: "Remodeling",
              body: "A kitchen or a bathroom followed from the first day to the reveal. People follow along, and they start to picture their own.",
            },
            {
              title: "Landscaping and outdoor work",
              body: "A yard, a deck or a patio changes in a way a camera loves. A before and after in one short clip is often all it takes.",
            },
          ],
        },
        {
          eyebrow: "How we work",
          heading: "Made for a business that works on the road.",
          bullets: [
            {
              title: "Filming that fits around the job",
              body: "Your work happens at other people's houses, so we plan shoot days around real jobs, with the homeowner's permission. Then we edit and caption every clip.",
            },
            {
              title: "Ads only where your trucks go",
              body: "Instagram and Facebook ads can be aimed at the towns and neighborhoods you serve. We build them from your best job videos. You set the budget and pay for it directly.",
            },
            {
              title: "Messages that turn into quotes",
              body: "A comment asking if you cover their area is a lead. We reply to comments and messages and pass real enquiries on to you, so they turn into calls and booked jobs.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience your business may be missing.",
      }}
      faqHeading="Questions home service owners ask us."
      faqs={[
        {
          q: "Does social media work for a trade business?",
          a: "It does a different job from an ad that catches someone in the middle of an emergency. Social media builds the trust that makes people call you first: they have seen your work, your crew and your name in their area. It works best for planned jobs, like installs, replacements and remodels, and for being remembered when something breaks.",
        },
        {
          q: "Our work is in customers' homes. How do you film it?",
          a: "We plan shoot days around real jobs and only film with the homeowner's permission. No house numbers, and no faces without a yes. Content at your shop, with your trucks and your crew, needs none of that, so there is always something to film.",
        },
        {
          q: "Which platforms make sense for us?",
          a: "Facebook and Instagram first for most home service businesses, because that is where local homeowners tend to be and where the ads run. The same short videos can go out as TikToks and YouTube Shorts so they are seen in more places. Which platforms we run for you depends on your plan.",
        },
        {
          q: "We are busy in summer and slow in winter. Can the content follow that?",
          a: "Yes. We plan each month's content calendar with you, so slow-season posts push the work you want more of. Your ad budget is yours to raise or lower, because you pay for it directly.",
        },
        {
          q: "We cover a wide area and more than one trade. Is that a problem?",
          a: "No. Tell us on the first call which areas and trades matter most, and we plan the content and aim the ads around those first.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More industries we work with."
      related={[
        {
          href: "/dental-practice-marketing/",
          label: "Dental practices",
          note: "Social media that makes a first visit to the dentist feel easy.",
        },
        {
          href: "/medical-spa-marketing/",
          label: "Med spas",
          note: "Social media that turns watching a treatment into booking a consult.",
        },
        {
          href: "/social-media-marketing-dmv/",
          label: "DC, Maryland and Virginia",
          note: "How we work with local businesses across the DMV.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for home service businesses"
      serviceDescription={DESCRIPTION}
      audienceType="Home service businesses: HVAC, plumbing, electrical, roofing and remodeling"
    />
  );
}
