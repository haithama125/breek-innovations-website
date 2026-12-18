import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ResultsMarquee } from "@/components/ResultsMarquee";
import { ReportSearchBar } from "@/components/ReportSearchBar";
import { FinalCTA } from "@/components/FinalCTA";
import { RevealObserver } from "@/components/RevealObserver";
import { SOCIAL_PLATFORMS } from "@/lib/report/contract";
import { serviceById, type ServiceId } from "@/lib/services";
import { REPORT_NAME, REPORT_PATH, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}${REPORT_PATH}`;

// "Instagram, Facebook, TikTok and YouTube", read from the shared list.
const PLATFORM_NAMES = SOCIAL_PLATFORMS.map((p) => p.label);
const PLATFORM_LIST = `${PLATFORM_NAMES.slice(0, -1).join(", ")} and ${
  PLATFORM_NAMES[PLATFORM_NAMES.length - 1]
}`;

const TITLE = `Free ${REPORT_NAME} for local businesses`;
const DESCRIPTION = `See roughly how much of your local audience you are missing on ${PLATFORM_LIST}. A free report with a score, a letter grade and your top 3 fixes, emailed in 5 minutes.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "free social media report",
    "social media report for local business",
    "social media visibility report",
    "social media reach for local business",
    "how many local customers see my posts",
    "Instagram reach for small business",
    "short-form video for local business",
    "social media score for small business",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `Free ${REPORT_NAME} for local businesses from ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

// The report itself is free, which is the only price on this page. Plan
// pricing is not final (see src/lib/plans.ts) and must not be added here.
const SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Free ${REPORT_NAME}`,
  description: DESCRIPTION,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "Country", name: "United States" },
  serviceType: "Social media report for local businesses",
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
      name: `Free ${REPORT_NAME}`,
      item: PAGE_URL,
    },
  ],
};

const FAQS = [
  {
    q: `What is in the free ${REPORT_NAME}?`,
    a: "A short PDF, emailed to you in about 5 minutes. It opens with a headline estimate: roughly what share of your local audience on social your business is probably not reaching. Then you get a social visibility score with a letter grade, four sub-scores (platform coverage, posting consistency, short-form video, and turning views into customers), what is already working, and the top 3 fixes.",
  },
  {
    q: "How do you work out how much of my audience I am missing?",
    a: "It is an estimate, not a measurement. We work it out from three things: which platforms your business is on, how often you post, and whether you post short-form video like Reels or TikToks. We do not see your private analytics, so treat the number as a starting point and not an exact figure. The report explains how it was worked out.",
  },
  {
    q: "Do you need my logins or access to my accounts?",
    a: "No. We never ask for a password or for access to your pages. We ask for your business name, how often you post, whether you post Reels or TikToks, your biggest challenge and your contact details. You can add your Instagram handle or a link to your main profile if you like.",
  },
  {
    q: "How long does it take?",
    a: "A minute or two to answer the questions, then about 5 minutes for the report to reach your inbox.",
  },
  {
    q: "Which platforms does it cover?",
    a: `${PLATFORM_LIST}.`,
  },
  {
    q: "What if I barely post, or I am not on social media yet?",
    a: "The report still works. It will show a bigger gap, and the top 3 fixes will tell you where to start.",
  },
  {
    q: "Do I have to talk to a salesperson?",
    a: "No. The report is yours to keep and no call is required. Each fix in the report is tied to one of the four things we do, so if you want help with it you know what to ask for. That part is up to you.",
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
    title: "How much of your local audience you may be missing",
    body: "The headline number: roughly what share of the local people on social your business is probably not reaching. It is an estimate, and the report says so.",
  },
  {
    title: "Your social visibility score",
    body: "One score with a letter grade, so you can see where you stand at a glance.",
  },
  {
    title: "Four sub-scores",
    body: "Platform coverage, posting consistency, short-form video, and turning views into customers. You see which one is holding you back.",
  },
  {
    title: "What is already working",
    body: "The things to keep doing, so you do not fix what is not broken.",
  },
  {
    title: "Your top 3 fixes",
    body: "The three changes we would make first. Each one is tied to one of the four things we do: short-form video, social media management, paid social ads, or strategy and reporting.",
  },
];

const ESTIMATE_INPUTS = [
  {
    title: "Which platforms you are on",
    body: `Local people are spread across ${PLATFORM_LIST}. The fewer of those you are on, the fewer of them can come across you. We go by the profile links on your website and the handle you give us.`,
  },
  {
    title: "How often you post",
    body: "A page that goes quiet gets seen less. Posting steadily keeps you in front of people.",
  },
  {
    title: "Whether you post short-form video",
    body: "Reels, TikToks and Shorts get shown to people who do not follow you yet, not only to your followers.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Enter your business name",
    body: "Type it in and pick your business from the list, so the report is about the right place.",
  },
  {
    step: "02",
    title: "Answer a few quick questions",
    body: "How often you post, whether you post Reels or TikToks, and your contact details so we can send the report. Add your Instagram handle if you like. No logins.",
  },
  {
    step: "03",
    title: "Get your report in 5 minutes",
    body: "A PDF in your inbox with your estimate, your score and your top 3 fixes. Yours to keep, no call required.",
  },
];

// ---------------------------------------------------------------------------
// Sample report
//
// EXAMPLE NUMBERS, shown under a "Sample" label. They are not a real business
// and not a result. They are what the report's own model (src/lib/report/
// audience.ts and scoring.ts) gives for a business found on Instagram and
// Facebook that posts about once a week and posts no short-form video yet.
// If the model changes, rework these so the sample stays true to the report.
// ---------------------------------------------------------------------------

const SAMPLE = {
  missingPct: 80,
  score: 51,
  grade: "D+",
  subScores: [
    { label: "Platform coverage", value: 72 },
    { label: "Posting consistency", value: 50 },
    { label: "Short-form video", value: 20 },
    { label: "Turning views into customers", value: 58 },
  ],
  working: [
    "You are on Instagram and Facebook, where a lot of local people already are.",
    "You post about once a week, so your pages are not silent.",
  ],
  fixes: [
    {
      text: "Start posting short-form video every week.",
      service: "short-form-video",
    },
    {
      text: "Move from one post a week to a few, on a set schedule.",
      service: "social-management",
    },
    {
      text: "Put your best posts in front of people near you with ads.",
      service: "paid-social",
    },
  ] satisfies { text: string; service: ServiceId }[],
};

const SAMPLE_REACHED = 100 - SAMPLE.missingPct;

function SampleEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#2E6B47]">
      {children}
    </p>
  );
}

function SampleReport() {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-3xl border border-[#DCE3DA] bg-white shadow-[0_30px_70px_-40px_rgba(18,50,34,0.5)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E6EBE4] px-5 py-3.5 md:px-7">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6B776F]">
            {REPORT_NAME}
          </span>
          <span className="rounded-full bg-[#E3EEE4] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E6B47]">
            Sample
          </span>
        </div>

        {/* The headline estimate */}
        <div className="bg-[#123222] px-5 py-6 text-[#F0F4EF] md:px-7 md:py-8">
          <p className="m-0 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9FD0AE]">
            You may be missing about
          </p>
          <div className="mt-2 flex items-end gap-3.5">
            <span
              className="font-display font-bold text-white"
              style={{
                fontSize: "clamp(60px, 9vw, 88px)",
                lineHeight: 0.86,
                letterSpacing: "-0.05em",
              }}
            >
              {SAMPLE.missingPct}%
            </span>
            <span className="max-w-[210px] pb-0.5 text-[15px] leading-[1.3] text-[#C9D6CD] md:text-[16.5px]">
              of your local audience on social
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-6 grid gap-[3px] sm:gap-1"
            style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 100 }).map((_, i) => (
              <span
                key={i}
                className="aspect-square rounded-full"
                style={
                  i < SAMPLE_REACHED
                    ? { background: "#7BC395" }
                    : { boxShadow: "inset 0 0 0 1.5px rgba(159, 208, 174, 0.38)" }
                }
              />
            ))}
          </div>
          <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-[#9FB8A7]">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7BC395]" />
              Probably reached
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ boxShadow: "inset 0 0 0 1.5px rgba(159, 208, 174, 0.6)" }}
              />
              Probably missed
            </span>
          </div>
        </div>

        {/* Score, grade and the four sub-scores */}
        <div className="px-5 py-6 md:px-7 md:py-7">
          <div className="flex items-center gap-4">
            <div
              className="flex h-[60px] w-[60px] flex-none items-center justify-center rounded-2xl bg-[#E3EEE4] font-display text-[26px] font-bold text-[#123222]"
              style={{ letterSpacing: "-0.03em" }}
            >
              {SAMPLE.grade}
            </div>
            <div>
              <SampleEyebrow>Social visibility score</SampleEyebrow>
              <p className="m-0 mt-1 font-display text-[24px] font-bold leading-none tracking-[-0.02em] text-[#13201A]">
                {SAMPLE.score}
                <span className="ml-1.5 font-sans text-[14px] font-medium tracking-normal text-[#6B776F]">
                  out of 100
                </span>
              </p>
            </div>
          </div>
          <dl className="m-0 mt-6 grid gap-3.5">
            {SAMPLE.subScores.map((s) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between gap-3 text-[14px]">
                  <dt className="text-[#13201A]">{s.label}</dt>
                  <dd
                    className="m-0 font-semibold text-[#13201A]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {s.value}
                  </dd>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#EDF3EC]">
                  <div
                    className="h-full rounded-full bg-[#2E6B47]"
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* What is working */}
        <div className="border-t border-[#E6EBE4] px-5 py-6 md:px-7">
          <SampleEyebrow>What is already working</SampleEyebrow>
          <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
            {SAMPLE.working.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#4D5A51]">
                <span className="mt-0.5 inline-flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M2 6.5L5 9.5L10 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Top 3 fixes, each tied to a service */}
        <div className="border-t border-[#E6EBE4] px-5 py-6 md:px-7">
          <SampleEyebrow>Your top 3 fixes</SampleEyebrow>
          <ol className="m-0 mt-3 grid list-none gap-3 p-0">
            {SAMPLE.fixes.map((fix, i) => (
              <li key={fix.text} className="flex items-start gap-3">
                <span className="mt-px inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#123222] font-mono text-[11px] text-[#F0F4EF]">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-[14.5px] font-medium leading-[1.4] text-[#13201A]">
                    {fix.text}
                  </p>
                  <p className="m-0 mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4C8A62]">
                    {serviceById(fix.service).tag}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Method note */}
        <div className="border-t border-[#E6EBE4] bg-[#F9FAF7] px-5 py-4 md:px-7">
          <p className="m-0 text-[12.5px] leading-[1.55] text-[#4D5A51]">
            <span className="font-semibold text-[#13201A]">How we estimated this.</span>{" "}
            From which platforms the business is on, how often it posts and
            whether it posts short-form video. It is an estimate, not a reading
            of your private analytics.
          </p>
        </div>
      </div>
      <figcaption className="mt-3.5 text-center text-[13px] leading-[1.5] text-[#6B776F]">
        Sample with example numbers, not a real business. Yours is worked out
        from your own answers.
      </figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-10 md:px-7 md:pt-24 md:pb-14">
          <div className="mx-auto max-w-[960px] text-center">
            <p className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47] md:mb-5">
              Free {REPORT_NAME} · In your inbox in 5 minutes
            </p>
            <h1
              className="font-display font-bold m-0 text-balance"
              style={{
                fontSize: "clamp(34px, 6vw, 80px)",
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
              }}
            >
              See how much of your{" "}
              <span style={{ color: "#2E6B47" }}>local audience</span> you&apos;re
              missing on social.
            </h1>
            <p className="mx-auto mt-5 max-w-[660px] text-pretty text-[16px] leading-[1.55] text-[#4D5A51] md:mt-6 md:text-[17.5px]">
              The free {REPORT_NAME} estimates what share of the local people
              on {PLATFORM_LIST} your business is probably not reaching. Then
              it scores your social media and gives you the top 3 fixes.
            </p>
            <div className="mt-7 md:mt-9">
              <ReportSearchBar source="free-report-page" />
              <p className="mx-auto mt-3 max-w-[480px] px-2 text-[13px] text-[#6B776F] md:text-[13.5px]">
                No logins. No call required. No credit card.
              </p>
            </div>
          </div>
        </section>

        <ResultsMarquee />

        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div data-reveal="0">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                  What is in your report
                </p>
                {/* One sentence per line. The size steps down at lg, where
                    this column is half the page, so neither sentence wraps. */}
                <h2
                  className="m-0 text-balance font-display text-[clamp(26px,7.4vw,44px)] font-bold lg:text-[clamp(32px,3.4vw,44px)]"
                  style={{ lineHeight: 1.05, letterSpacing: "-0.035em" }}
                >
                  <span className="block">One number to start with.</span>{" "}
                  <span className="block">Three fixes to act on.</span>
                </h2>
                <p className="mt-5 max-w-[560px] text-[16px] leading-[1.6] text-[#4D5A51]">
                  A short PDF, written in plain words. Every part is there to
                  answer one question: what should you do next?
                </p>
              </div>
              <ol className="m-0 mt-8 list-none p-0">
                {WHATS_IN_REPORT.map((item, i) => (
                  <li
                    key={item.title}
                    data-reveal={String(i * 80)}
                    className="flex gap-4 border-t border-[#DCE3DA] py-5 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1 font-mono text-[11px] tracking-[0.14em] text-[#4C8A62]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        className="m-0 font-display text-[19px] font-bold leading-[1.2] text-[#13201A] md:text-[20px]"
                        style={{ letterSpacing: "-0.02em" }}
                      >
                        {item.title}
                      </h3>
                      <p className="m-0 mt-2 text-[15px] leading-[1.6] text-[#4D5A51]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal="120">
              <SampleReport />
            </div>
          </div>
        </section>

        <section className="border-y border-[#E6EBE4] bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-7">
            <div data-reveal="0" className="max-w-[720px]">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                How we work out the number
              </p>
              <h2
                className="m-0 text-balance font-display font-bold"
                style={{
                  fontSize: "clamp(28px, 3.6vw, 44px)",
                  lineHeight: 1.06,
                  letterSpacing: "-0.035em",
                }}
              >
                It is an estimate, and we say so.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#4D5A51]">
                We do not log in to your accounts and we do not see your
                private analytics. The number is worked out from three things
                you can check yourself.
              </p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {ESTIMATE_INPUTS.map((item, i) => (
                <article
                  key={item.title}
                  data-reveal={String(i * 100)}
                  className="rounded-2xl border border-[#E6EBE4] bg-[#F9FAF7] p-6 md:p-7"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4C8A62]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="m-0 mt-3 font-display text-[20px] font-bold leading-[1.2] text-[#13201A]"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {item.title}
                  </h3>
                  <p className="m-0 mt-2.5 text-[15px] leading-[1.6] text-[#4D5A51]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-7 max-w-[720px] text-[14.5px] leading-[1.6] text-[#4D5A51]">
              That makes it a starting point, not an exact figure. It is there
              to show you where the biggest gap is and what to fix first.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
          <div data-reveal="0" className="mb-10 max-w-[760px] md:mb-12">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
              How it works
            </p>
            <h2
              className="m-0 text-balance font-display font-bold"
              style={{
                fontSize: "clamp(30px, 4vw, 48px)",
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
              }}
            >
              Three steps. About five minutes.
            </h2>
          </div>
          <div className="grid gap-9 md:grid-cols-3 md:gap-5">
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.step}
                data-reveal={String(i * 100)}
                className="border-t-[3px] border-[#2E6B47] pt-6"
              >
                <div className="mb-3.5 font-mono text-xs text-[#2E6B47]">
                  {step.step}
                </div>
                <h3
                  className="m-0 font-display text-2xl font-bold text-[#13201A]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {step.title}
                </h3>
                <p className="m-0 mt-2.5 text-[15px] leading-[1.55] text-[#4D5A51]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-[920px] px-5 md:px-7">
            <h2
              className="m-0 max-w-[640px] text-balance font-display font-bold"
              style={{
                fontSize: "clamp(28px, 3.6vw, 44px)",
                lineHeight: 1.06,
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
