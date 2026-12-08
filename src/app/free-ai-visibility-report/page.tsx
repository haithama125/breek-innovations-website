import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ResultsMarquee } from "@/components/ResultsMarquee";
import { ReportSearchBar } from "@/components/ReportSearchBar";
import { FinalCTA } from "@/components/FinalCTA";
import { RevealObserver } from "@/components/RevealObserver";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/free-ai-visibility-report/`;
const TITLE =
  "Free AI visibility report — see how ChatGPT, Google & Maps rank your business";
const DESCRIPTION =
  "Free AI visibility report for local businesses. Scored breakdown of how you show up on Google Search, Google Maps and AI tools (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews). Delivered in 5 minutes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "free AI visibility report",
    "AI SEO audit",
    "ChatGPT visibility checker",
    "Google Business Profile audit free",
    "Perplexity visibility check",
    "Google AI Overviews audit",
    "generative engine optimization audit",
    "local SEO audit free",
    "AI search for small business",
    "how to check if ChatGPT knows my business",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Free AI visibility report for local businesses from Breek Innovations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Free AI visibility report",
  description: DESCRIPTION,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  serviceType: "AI visibility audit",
  url: PAGE_URL,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: PAGE_URL,
  },
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Free AI visibility report",
      item: PAGE_URL,
    },
  ],
};

const FAQS = [
  {
    q: "What's actually in the free report?",
    a: "An overall visibility grade and sub-scores for Google Search, Google Maps, your website, and AI tools (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews). Plus a competitor snapshot and the top 3 fixes we'd make first.",
  },
  {
    q: "How long does it take?",
    a: "Five minutes. We enter your business, run the scan, and email you a one-page scored PDF.",
  },
  {
    q: "Do I have to talk to a salesperson?",
    a: "No. You get the report, no strings. If you want help acting on it, our plans start at $600/month — but the report is yours either way.",
  },
  {
    q: "Which AI tools do you check?",
    a: "ChatGPT, Perplexity, Claude, Gemini, and Google's AI Overviews. These are the five surfaces owner-run local businesses most often get asked about by nearby customers.",
  },
  {
    q: "Why does AI visibility matter for a local business?",
    a: "More and more customers ask AI tools \"best [thing] near me?\" instead of Googling. If the AI doesn't name you, you're not in the running. The report shows exactly where you stand across the five tools that matter.",
  },
] as const;

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const WHATS_IN_REPORT = [
  {
    title: "Overall visibility grade",
    body: "A single score from A+ to F across Google, Maps and AI — so you know where you stand at a glance.",
  },
  {
    title: "Google + Maps breakdown",
    body: "How well your Google Business Profile is set up, which categories you're ranking for, and the listings sync gaps that are hurting you.",
  },
  {
    title: "AI search citation rate",
    body: "Whether ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews name you when asked about your category in your area.",
  },
  {
    title: "Competitor benchmark",
    body: "The two or three businesses beating you most often, and why. No vanity comparisons — just the specific wins they're banking.",
  },
  {
    title: "Top 3 fixes we'd make first",
    body: "The highest-leverage changes, prioritized. Most owners can do the first fix themselves inside an hour.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Enter your business name",
    body: "One field. We pull your Google Business Profile, Maps listing, reviews, and site content automatically.",
  },
  {
    step: "02",
    title: "We test the five AI tools",
    body: "Our system queries ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews with the questions your customers actually ask.",
  },
  {
    step: "03",
    title: "You get a scored PDF in 5 minutes",
    body: "One page. Grades, benchmarks, and the three fixes we'd make first. Yours to keep, no call required.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-10 md:px-7 md:pt-24 md:pb-14">
          <div className="mx-auto max-w-[920px] text-center">
            <p className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47] md:mb-5">
              Free · 5-minute AI visibility report
            </p>
            <h1
              className="font-display font-bold m-0 text-balance"
              style={{
                fontSize: "clamp(34px, 6.4vw, 84px)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              See how{" "}
              <span style={{ color: "#2E6B47" }}>ChatGPT, Google & Maps</span>{" "}
              rank your business.
            </h1>
            <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-[1.55] text-[#4D5A51] md:mt-6 md:text-[17.5px]">
              Free, scored AI visibility report for owner-run local businesses.
              We check your Google Business Profile, Google Maps listing and
              the five AI tools your customers ask — and email you a one-page
              PDF in 5 minutes.
            </p>
            <div className="mt-7 md:mt-9">
              <ReportSearchBar source="free-report-page" />
              <p className="mx-auto mt-3 max-w-[480px] px-2 text-[13px] text-[#6B776F] md:text-[13.5px]">
                No call required. No credit card. Just the report, yours to
                keep.
              </p>
            </div>
          </div>
        </section>

        <ResultsMarquee />

        <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-7 md:py-20">
          <div data-reveal="0" className="mb-10 max-w-[760px] md:mb-14">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
              What&apos;s in your report
            </p>
            <h2
              className="m-0 font-display font-bold"
              style={{
                fontSize: "clamp(30px, 4vw, 48px)",
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
              }}
            >
              Five answers about how customers actually find you.
            </h2>
            <p className="mt-5 max-w-[620px] text-[16px] leading-[1.6] text-[#4D5A51]">
              The report is one page. No fluff, no 40-slide audit deck. Every
              section is scored so you can see — and share — where you stand.
            </p>
          </div>
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            {WHATS_IN_REPORT.map((item, i) => (
              <article
                key={item.title}
                data-reveal={String(i * 100)}
                className="rounded-2xl border border-[#DCE3DA] bg-white p-6 md:p-7"
              >
                <h3
                  className="font-display text-[20px] font-bold text-[#13201A] md:text-[22px]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1240px] px-5 md:px-7">
            <div data-reveal="0" className="mb-10 max-w-[760px] md:mb-14">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                How it works
              </p>
              <h2
                className="m-0 font-display font-bold"
                style={{
                  fontSize: "clamp(30px, 4vw, 48px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                }}
              >
                Three steps. Five minutes. One page.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {HOW_IT_WORKS.map((step, i) => (
                <article
                  key={step.step}
                  data-reveal={String(i * 100)}
                  className="rounded-2xl border border-[#E6EBE4] bg-[#F9FAF7] p-6 md:p-7"
                >
                  <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2E6B47]">
                    {step.step}
                  </span>
                  <h3
                    className="mt-3 font-display text-[22px] font-bold text-[#13201A]"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">
                    {step.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F5F6F0] py-14 md:py-20">
          <div className="mx-auto max-w-[880px] px-5 md:px-7">
            <h2
              className="max-w-[640px] font-display font-bold"
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
              }}
            >
              Common questions about the free report.
            </h2>
            <div className="mt-10 divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
              {FAQS.map((item, i) => (
                <details
                  key={item.q}
                  className="group py-6"
                  {...(i === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <h3 className="m-0 flex-1 font-display text-[17px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#13201A] md:text-[19px]">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DCE3DA] text-[#4C8A62] transition-transform duration-200 group-open:rotate-45"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 1v10M1 6h10"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="m-0 mt-4 max-w-[720px] text-[15px] leading-[1.65] text-[#4D5A51]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
      <RevealObserver />
      <Script
        id="ld-free-report-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSONLD) }}
      />
      <Script
        id="ld-free-report-faq"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <Script
        id="ld-free-report-breadcrumb"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }}
      />
    </div>
  );
}
