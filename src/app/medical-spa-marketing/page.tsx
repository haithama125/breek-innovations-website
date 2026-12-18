import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/medical-spa-marketing/`;
const TITLE = "Social media marketing for med spas";
const DESCRIPTION =
  "Social media marketing for independent med spas. Short-form video that shows your treatments and your providers, Instagram and TikTok pages that stay active, fast replies to comments and messages, and Instagram and Facebook ads built to fit the rules for cosmetic treatments.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing for med spas",
    "med spa social media marketing",
    "medical spa marketing agency",
    "med spa Instagram marketing",
    "med spa TikTok marketing",
    "med spa Reels",
    "aesthetics clinic social media",
    "Instagram and Facebook ads for med spas",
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
      eyebrow="For independent med spas"
      h1="Med spa social media that"
      h1Accent="turns watching into booking."
      subhead="People research a treatment on Instagram and TikTok long before they book one. They want to see the provider, the room and what the treatment is really like. We film it, post it every week and answer the messages that follow."
      heroSource="medspa-marketing"
      sections={[
        {
          eyebrow: "Content",
          heading: "What a med spa should post.",
          intro:
            "Offers get scrolled past. What people stop for is a clear look at the treatment and the person doing it.",
          bullets: [
            {
              title: "The treatment, start to finish",
              body: "What happens in the chair, how long it takes, what it feels like. Showing the process answers the questions people are too nervous to ask.",
            },
            {
              title: "The provider's face and voice",
              body: "People are choosing who to trust with their face. A short video of your injector or aesthetician explaining a treatment in plain words does more than any offer.",
            },
            {
              title: "Real results, with consent",
              body: "Before and after content is what people look for. It only goes on your page with the client's written permission, with honest lighting and no filters, and you approve it first.",
            },
            {
              title: "Questions and myths",
              body: "Does it hurt? How long does it last? What is the downtime? Every question you hear at a consult is a short video worth making.",
            },
          ],
        },
        {
          eyebrow: "Bookings",
          heading: "From a view to a booked consult.",
          bullets: [
            {
              title: "Messages answered",
              body: "A lot of med spa bookings start as a message: a question about a treatment, or whether it is right for them. We reply to comments and messages so the question gets an answer while the person still cares.",
            },
            {
              title: "A clear next step on every post",
              body: "Each post tells people what to do next: send a message, book a consult, call. Views are only worth something when there is a way to act on them.",
            },
            {
              title: "Ads that fit the rules",
              body: "Instagram and Facebook have stricter rules for ads about cosmetic treatments, including limits on before and after images. We build ads from content that fits. You set the budget and pay for it directly.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience your med spa may be missing.",
      }}
      faqHeading="Questions med spa owners ask us."
      faqs={[
        {
          q: "Can you post before and after photos?",
          a: "On your own page, yes, when the client has given written permission and you have approved the post. Ads are different: Instagram and Facebook restrict before and after images in ads for cosmetic treatments, so we build ads from other content, such as your provider explaining the treatment.",
        },
        {
          q: "Do you film treatments at the spa?",
          a: "Yes. We plan the ideas, come to the spa to shoot, then edit and caption. We only film clients who have agreed to be on camera. How often we film on site depends on your plan.",
        },
        {
          q: "Who answers the comments and messages?",
          a: "We do, as part of social media management, so nobody is left waiting. Anything medical, such as whether a treatment is right for someone, gets pointed to a consult with your provider.",
        },
        {
          q: "Will you promise a number of bookings?",
          a: "No. It depends on where you are starting and how often we can film, so we will not promise a number or a date. Each month you get a clear report on views, reach, followers and enquiries, and a call to decide what to make more of.",
        },
        {
          q: "We have more than one location. Can you cover all of them?",
          a: "Yes. Tell us on the first call how many locations you have and we will talk through how a plan would cover them.",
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
          href: "/home-services-marketing/",
          label: "Home services",
          note: "For HVAC, plumbing, electrical, roofing and remodeling businesses.",
        },
        {
          href: "/social-media-marketing-dmv/",
          label: "DC, Maryland and Virginia",
          note: "How we work with local businesses across the DMV.",
        },
      ]}
      pageUrl={PAGE_URL}
      serviceName="Social media marketing for med spas"
      serviceDescription={DESCRIPTION}
      audienceType="Independent med spas"
    />
  );
}
