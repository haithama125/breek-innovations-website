import Script from "next/script";
import { OFFER } from "@/lib/offer";

type QA = { q: string; a: string };

const FAQS: QA[] = [
  {
    q: "What's included in the free report?",
    a: "A scored breakdown of how your business shows up online when nearby customers look for you, a look at who's beating you locally, and the top fixes we'd make first. Delivered to your inbox in 5 minutes.",
  },
  {
    q: "What size businesses do you work with?",
    a: "Owner-run local businesses: restaurants, medical and dental practices, med spas, salons, home services, retail, fitness studios, and professional services. If you need a steady social presence but don't have time to run it, the plan fits.",
  },
  {
    q: "What's included in the plan?",
    a: `${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, a monthly content calendar you approve, captions, hashtags and scheduling, and a monthly report on reach, engagement and follower growth. It's $${OFFER.monthlyPrice}/month.`,
  },
  {
    q: "What does Meta ads management add?",
    a: `It's an optional add-on for $${OFFER.metaAdsPrice}/month. We set up and run Instagram and Facebook ad campaigns, adjust targeting, creative and budget each month, and add the ad results to your monthly report.`,
  },
  {
    q: "Is ad spend included in the monthly price?",
    a: "No. Your monthly fee is Breek's service fee. You fund your own Meta ad budget directly, and you set the cap. If a campaign would pass your cap, we pause instead.",
  },
  {
    q: "Is there a setup fee or a contract?",
    a: `Setup: ${OFFER.setupFee ? `$${OFFER.setupFee}, one time` : "none"}. Term: ${OFFER.minimumTerm || "month-to-month"}. Cancel any time after that with 30 days' notice. You own your pages, your ad accounts and your content.`,
  },
  {
    q: "How long until I see results?",
    a: "Your page looks active from the first week of posting. Reach and follower growth usually build over the first two to three months of consistent posting. If you add Meta ads, campaigns start producing data in the first week.",
  },
  {
    q: "What if I already have an agency or already run my own ads?",
    a: "Common. We'll look at what's running, keep what works, and take over only the parts you want, whether that's just the posting or the ads too.",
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
            href="mailto:hello@breek-innovations.com"
            className="text-[#2E6B47] underline-offset-2 hover:underline"
          >
            Email us
          </a>{" "}
          and a senior strategist will reply within 24 hours.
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
