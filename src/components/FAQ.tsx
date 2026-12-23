import Script from "next/script";
import { PLANS, SETUP_FEE } from "@/lib/plans";
import { REPORT_NAME } from "@/lib/site";

type QA = { q: string; a: string };

// "Essentials, Growth and Powerhouse", read from the plans so the names stay in sync.
const PLAN_NAMES = PLANS.map((plan) => plan.name);
const PLAN_NAMES_TEXT =
  PLAN_NAMES.length > 1
    ? `${PLAN_NAMES.slice(0, -1).join(", ")} and ${PLAN_NAMES[PLAN_NAMES.length - 1]}`
    : PLAN_NAMES.join("");

// Prices are read from src/lib/plans.ts, never typed in here.
const PLAN_PRICES_TEXT = PLANS.map(
  (plan) => `${plan.name} is $${plan.price} a month for ${plan.videos} short-form videos`,
).join(", ");
const FAQS: QA[] = [
  {
    q: `What is in the free ${REPORT_NAME}?`,
    a: "A short PDF about how your business shows up on social media, emailed to you in about 5 minutes. It opens with a headline estimate: roughly what share of your local audience on social you are probably not reaching. That number is an estimate we work out from which platforms your business is on, how often you post and whether you post short-form video. It is not a reading of your private analytics. You also get a social visibility score with a letter grade and four sub-scores (platform coverage, posting consistency, short-form video, and turning views into customers), what is already working, and the top 3 fixes, each tied to one of our four services.",
  },
  {
    q: "What do you need from me to make the report?",
    a: "Your business name, your name, email, phone number, your role and your biggest challenge. You can add your Instagram handle or a link to your main profile, and you tell us how often you post and whether you post Reels or TikToks. That is all. We do not ask for your logins, which is why the audience number is an estimate and not an exact figure.",
  },
  {
    q: "Who does Breek work with?",
    a: "Local, owner-run businesses: restaurants, salons, med spas, dental and medical practices, fitness studios, home services, shops and professional services. If your customers live or work near you and you want more of them to see you on social media, we are a fit.",
  },
  {
    q: "Which platforms do you cover?",
    a: "Instagram, Facebook, TikTok and YouTube. Short-form video goes out as Reels, TikToks and YouTube Shorts. Ads run on Instagram and Facebook. Essentials posts on Instagram and Facebook. Growth and Powerhouse post on all four.",
  },
  {
    q: "Who makes the content, and do I get to approve it?",
    a: "We make it. We plan the ideas, film at your business, edit, write the captions and post. Each month you get a content calendar to approve before posts go out, which takes a few minutes. We also reply to comments and messages so your pages do not go quiet. How much we film depends on how many videos are in your plan.",
  },
  {
    q: "How do paid social ads work? Is ad spend included?",
    a: "We build Instagram and Facebook ads from your posts that already do well and aim them at people near you. Ad spend is not part of your plan. It is separate: you set the budget and pay for it directly. Your report shows what the ads brought in. Ads management is part of the Growth and Powerhouse plans.",
  },
  {
    q: "How long until I see results?",
    a: "It depends on where you are starting, how much local competition there is and how often we can film, so we will not promise a number or a date. What tends to move first is what you can see for yourself: your pages are active, posts go out on schedule, and views and reach on short-form video start to pick up. Followers, messages, bookings and walk-ins tend to follow once local people have seen you a few times. Ads can get your content in front of locals sooner, because you are paying for the reach.",
  },
  {
    q: "Is there a contract? Can I cancel?",
    a: "There is a 3-month minimum on all plans. After that it is month-to-month, and you can cancel with 30 days notice. You own your accounts and your content the whole time.",
  },
  {
    q: "What if I already post myself, or already have an agency?",
    a: "That is common. Start with the free report: it shows what is already working, so you know what to keep. If you post yourself, we can take over the parts that eat your time, like filming, editing and replying to messages. If you have an agency, we look at what is running, keep what works and take over only the parts you want.",
  },
  {
    q: "How does pricing work?",
    a: `Our monthly plans are ${PLAN_NAMES_TEXT}. ${PLAN_PRICES_TEXT}. They differ in how much content we make and how much of the work we take on: ads management starts with Growth. The pricing page compares them side by side.${
      SETUP_FEE !== null ? " There is also a one-time setup fee, shown with the plans." : ""
    } Ad spend is always separate and paid by you directly. There is a 3-month minimum, then it is month-to-month.`,
  },
];

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: {
      "@type": "Answer",
      text: a,
    },
  })),
};

export function FAQ() {
  return (
    <section id="faq" className="bg-[#F5F6F0] py-14 text-[#13201A] md:py-24">
      <div className="mx-auto max-w-[920px] px-5 md:px-7">
        <div className="mb-9 max-w-[640px] md:mb-12">
          <h2
            className="m-0 font-display font-bold"
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Everything most people ask before they book.
          </h2>
        </div>

        <div className="divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
          {FAQS.map((item, i) => (
            <details
              key={item.q}
              className="group py-6"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <h3 className="m-0 flex-1 font-display text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#13201A] md:text-[20px]">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DCE3DA] text-[#4C8A62] transition-transform duration-200 group-open:rotate-45"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M6 1v10M1 6h10"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="m-0 mt-4 max-w-[760px] text-[15.5px] leading-[1.65] text-[#4D5A51]">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-10 text-[14px] text-[#6B776F]">
          Didn&apos;t see your question?{" "}
          <a
            href="/contact/"
            className="text-[#2E6B47] underline-offset-2 hover:underline"
          >
            Email us
          </a>{" "}
          and we will reply within 24 hours.
        </p>
      </div>

      <Script
        id="ld-faq"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
    </section>
  );
}
