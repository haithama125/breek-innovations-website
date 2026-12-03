import Script from "next/script";

type QA = { q: string; a: string };

const FAQS: QA[] = [
  {
    q: "What's included in the free visibility report?",
    a: "A scored breakdown of how your business shows up across Google Search, Google Maps, and AI tools like ChatGPT, Perplexity, Gemini and Google AI Overviews. You get an overall visibility grade, sub-scores for Search, Website and Local Listings, a look at who's beating you locally, and the top 3 fixes we'd make first. Delivered to your inbox in 5 minutes.",
  },
  {
    q: "What size businesses do you work with?",
    a: "Owner-run local businesses — restaurants, medical and dental practices, med spas, salons, home services, retail, fitness studios, and professional services. If nearby customers finding you is how you make money, our plans fit.",
  },
  {
    q: "What's the difference between Essentials, Growth, and Powerhouse?",
    a: "All three plans cover the same core: Google and Maps visibility, AI search, your operations dashboard, and real strategy. Essentials ($600/mo) keeps the basics running. Growth ($1,200/mo) adds paid social, AI-ready content, and a monthly strategy call — this is the most common fit. Powerhouse ($2,000/mo) adds Google ads, email/SMS, a quarterly growth plan, and an AI assistant that knows your business. See the compare table on the homepage for the full breakdown.",
  },
  {
    q: "What's the $750 setup fee cover?",
    a: "The initial research report, custom dashboard setup, Google Business Profile configuration, listings cleanup across the web, and making your site AI-readable so ChatGPT and Google AI can cite you. One-time charge. Waived on Powerhouse when you commit to 6 months. 3-month minimum on all plans after that.",
  },
  {
    q: "Is ad spend included in the monthly price?",
    a: "No. Your monthly fee is Breek's service fee. You fund your own Google and Meta ad budgets directly, and you set the cap. Your dashboard shows spend, revenue, and return — no markup, no games. If a campaign or raise would pass your cap, we pause instead.",
  },
  {
    q: "What is Generative Engine Optimization (GEO), and how is it different from SEO?",
    a: "SEO ranks you in Google's blue links. GEO gets you cited by AI engines like ChatGPT, Perplexity, Claude, and Google's AI Overviews when someone asks for a local recommendation. The tactics overlap (structured data, authoritative content, clear entities) but the goal is being the answer, not a link under one. Every Breek plan covers both.",
  },
  {
    q: "What does the dashboard actually show?",
    a: "Where your calls, map views, directions, bookings and quote requests are coming from. Which ads are earning their spend. How your AI visibility score changes month over month. What your competitors are doing. On Powerhouse, an AI assistant can answer questions about your business in plain English (\"what was my cost per booking last month?\").",
  },
  {
    q: "How long until I see results?",
    a: "Visibility fixes (Google Business Profile, listings, AI-readable site) show lift in 30–60 days. Paid campaigns start producing data in the first week. Organic ranking shifts and AI citation growth typically take 60–120 days. The dashboard is live from week one, so you can see what's running and what it costs from day one.",
  },
  {
    q: "Can I cancel? Is there a contract?",
    a: "3-month minimum on all plans, then month-to-month — cancel any time with 30 days' notice. You own everything: your Google Business Profile, your dashboard data, your ad accounts, your site, your domain, your content. Nothing we do locks you in.",
  },
  {
    q: "What if I already have an agency or already run my own ads?",
    a: "Common. We'll audit what's running, keep what works, and take over only the parts you want. Many Growth and Powerhouse clients come from a prior agency — the dashboard makes it obvious which parts were actually driving revenue.",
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
