import type { Metadata } from "next";
import { LeadLanding } from "@/components/LeadLanding";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/dental-practice-marketing/`;
const TITLE = "Social media marketing for dental practices";
const DESCRIPTION =
  "Social media marketing for independent dental practices. Short-form video that shows your team and makes a first visit feel easy, pages that stay active, and Instagram and Facebook ads aimed at people who live near your office.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media marketing for dental practices",
    "dental social media marketing",
    "dental practice marketing agency",
    "dentist Instagram marketing",
    "dental Reels and TikTok",
    "social media management for dentists",
    "dental practice video content",
    "Instagram and Facebook ads for dentists",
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
      eyebrow="For independent dental practices"
      h1="Dental social media that makes"
      h1Accent="the first visit feel easy."
      subhead="A lot of people put off the dentist because they are nervous, not because they cannot find one. We film you, your team and your office, so a new patient feels like they already know you before they book."
      heroSource="dental-marketing"
      sections={[
        {
          eyebrow: "Content",
          heading: "What a dental practice should post.",
          intro:
            "Nobody follows a dentist for stock photos of teeth. People watch content that answers their questions and shows them who will be looking after them.",
          bullets: [
            {
              title: "Meet the dentist",
              body: "A short video of you saying hello and explaining how a first visit goes. Patients pick a person, not a logo, and this is the clip they watch before they call.",
            },
            {
              title: "The questions you answer all day",
              body: "Does whitening hurt? When should a child first come in? What happens at a cleaning? Each answer is a short video, and a reason for someone to trust you.",
            },
            {
              title: "The office and the team",
              body: "The front desk, the hygienists, the room itself. Showing the place takes away the unknown, and the unknown is a big part of the nerves.",
            },
            {
              title: "Results, with permission",
              body: "A finished smile is some of the strongest content a practice has. It only goes out when the patient has given written permission and you have approved the post.",
            },
          ],
        },
        {
          eyebrow: "How we work",
          heading: "Built around how a practice runs.",
          bullets: [
            {
              title: "You stay with your patients",
              body: "We plan the ideas and come to the office to film, so content does not become one more job for your front desk. You approve a monthly content calendar in a few minutes.",
            },
            {
              title: "Patient privacy comes first",
              body: "You decide who and what can be filmed. No patient appears in a post without written permission, and a question about someone's own care gets pointed to your office, not answered in public.",
            },
            {
              title: "Ads aimed at people nearby",
              body: "Instagram and Facebook ads built from your best posts and aimed at people who live close enough to become patients. You set the budget and pay for it directly.",
            },
          ],
        },
      ]}
      midCta={{
        heading: "See how much of your local audience your practice may be missing.",
      }}
      faqHeading="Questions dentists ask us."
      faqs={[
        {
          q: "Is social media worth it for a dental practice?",
          a: "It does a specific job: it lets people see who you are before they book. Many people look at a practice's Instagram or Facebook before they call, and an active page with real faces makes that call easier. It does not replace word of mouth. It makes word of mouth easier to act on.",
        },
        {
          q: "How do you handle patient privacy?",
          a: "You decide who and what can be filmed. No patient appears in a video or photo without written permission, and you approve the content calendar before anything is posted. Most of what we make does not need patients at all: the team, the office, and you answering common questions. We are a marketing team, not a compliance advisor, so your own privacy policies always come first.",
        },
        {
          q: "Our team is camera shy. Will this still work?",
          a: "Yes. We plan simple ideas and do the filming and editing, and nobody has to dance. One or two people who are comfortable on camera is enough to start.",
        },
        {
          q: "We have more than one office. Can you cover all of them?",
          a: "Yes. Tell us on the first call how many offices you have and we will talk through how a plan would cover them.",
        },
        {
          q: "How soon will we see new patients?",
          a: "It depends on where you are starting and how often we can film, so we will not promise a number or a date. What tends to move first is what you can see yourself: your pages are active, and views and reach start to pick up. Messages, calls and bookings tend to follow once people nearby have seen you a few times.",
        },
        {
          q: "Is there a contract?",
          a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
        },
      ]}
      relatedHeading="More industries we work with."
      related={[
        {
          href: "/medical-spa-marketing/",
          label: "Med spas",
          note: "Social media that turns watching a treatment into booking a consult.",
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
      serviceName="Social media marketing for dental practices"
      serviceDescription={DESCRIPTION}
      audienceType="Independent dental practices"
    />
  );
}
