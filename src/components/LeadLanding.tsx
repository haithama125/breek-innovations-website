"use client";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResultsMarquee } from "./ResultsMarquee";
import { WhatYouGet } from "./WhatYouGet";
import { RevealObserver } from "./RevealObserver";
import { ReportSearchBar } from "./ReportSearchBar";
import { useReportModal } from "./ReportModal";
import {
  LandingFaqs,
  LandingHero,
  LandingJsonLd,
  LandingRelated,
  type LandingArea,
  type LandingBullet,
  type LandingFAQ,
  type LandingLink,
} from "./AudienceLanding";
import { REPORT_CTA_LABEL_LONG, REPORT_NAME, REPORT_PATH } from "@/lib/site";

export type LeadBullet = LandingBullet;

export type LeadSection = {
  /** Short uppercase label above the heading. */
  eyebrow?: string;
  heading: string;
  intro?: string;
  bullets: LeadBullet[];
};

export type LeadFAQ = LandingFAQ;

export type LeadLandingProps = {
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subhead: string;
  /** Lead source tag sent with the report request. */
  heroSource: string;
  /** Page-specific content, as rows of cards. */
  sections: LeadSection[];
  faqs: LeadFAQ[];
  faqHeading?: string;
  /** Heading (and optionally body) of the report band. Defaults describe the report. */
  midCta?: {
    heading: string;
    body?: string;
  };
  related?: LandingLink[];
  relatedHeading?: string;
  pageUrl: string;
  serviceName: string;
  serviceDescription: string;
  areaServed?: LandingArea[];
  audienceType?: string;
};

// What the free report contains. Keep this in step with the report itself:
// the headline number is a modeled estimate, never a reading of an account.
const REPORT_BAND_HEADING = "See how much of your local audience you may be missing.";
const REPORT_BAND_BODY = `Your free ${REPORT_NAME} estimates how much of your local audience on social you are probably not reaching. The number is an estimate based on which platforms you are on, how often you post and whether you post short-form video. It is not a reading of your private analytics.`;
const REPORT_SUB_SCORES = [
  "Platform coverage",
  "Posting consistency",
  "Short-form video",
  "Turning views into customers",
];

// Four cards read best as two rows of two. Three, five and six go three across.
function gridColumns(count: number): string {
  return count === 2 || count === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M5 3h6v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Tick() {
  return (
    <span
      aria-hidden="true"
      className="mt-[3px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2E6B47] text-[#F0F4EF]"
    >
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M2.5 6.4l2.3 2.3 4.7-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function LeadLanding({
  eyebrow,
  h1,
  h1Accent,
  subhead,
  heroSource,
  sections,
  faqs,
  faqHeading,
  midCta,
  related,
  relatedHeading,
  pageUrl,
  serviceName,
  serviceDescription,
  areaServed,
  audienceType,
}: LeadLandingProps) {
  const report = useReportModal();

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <LandingHero
          eyebrow={eyebrow}
          h1={h1}
          h1Accent={h1Accent}
          subhead={subhead}
          source={heroSource}
        />

        <ResultsMarquee />

        {sections.map((section, sIdx) => {
          const tinted = sIdx % 2 === 1;
          const oddCount = section.bullets.length % 2 === 1;
          return (
            <section key={section.heading} className={tinted ? "bg-[#EDF3EC]" : undefined}>
              <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-7 md:py-20">
                <div data-reveal="0" className="mb-9 max-w-[760px] md:mb-12">
                  {section.eyebrow && (
                    <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                      {section.eyebrow}
                    </p>
                  )}
                  <h2
                    className="m-0 text-balance font-display font-bold"
                    style={{
                      fontSize: "clamp(28px, 3.8vw, 46px)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {section.heading}
                  </h2>
                  {section.intro && (
                    <p className="m-0 mt-5 max-w-[640px] text-pretty text-[16px] leading-[1.6] text-[#4D5A51] md:text-[17px]">
                      {section.intro}
                    </p>
                  )}
                </div>
                <div className={`grid gap-4 ${gridColumns(section.bullets.length)}`}>
                  {section.bullets.map((b, i) => (
                    <article
                      key={b.title}
                      data-reveal={String(i * 100)}
                      className={`rounded-md border border-[#DCE3DA] bg-white p-6 md:p-7 ${
                        oddCount && i === section.bullets.length - 1
                          ? "md:max-lg:col-span-2"
                          : ""
                      }`}
                    >
                      <h3
                        className="m-0 text-balance font-display text-[20px] font-bold leading-[1.15] text-[#13201A] md:text-[22px]"
                        style={{ letterSpacing: "-0.02em" }}
                      >
                        {b.title}
                      </h3>
                      <p className="m-0 mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">{b.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* The report band: what the free report is, and a button that opens it. */}
        <section className="px-5 py-10 md:px-7 md:py-16">
          <div
            data-reveal="0"
            className="relative mx-auto max-w-[1240px] overflow-hidden rounded-lg px-6 py-10 text-[#F0F4EF] md:px-12 md:py-14"
            style={{
              background:
                "radial-gradient(120% 140% at 10% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
            }}
          >
            <div className="grid gap-9 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
                  Free {REPORT_NAME}
                </p>
                <h2
                  className="m-0 text-balance font-display font-bold"
                  style={{
                    fontSize: "clamp(26px, 3.2vw, 40px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {midCta?.heading ?? REPORT_BAND_HEADING}
                </h2>
                <p className="m-0 mt-4 max-w-[560px] text-pretty text-[15.5px] leading-[1.6] text-[#C9D6CD] md:text-[16.5px]">
                  {midCta?.body ?? REPORT_BAND_BODY}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <button
                    type="button"
                    onClick={() => report.open({ source: `${heroSource}-mid` })}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F0F4EF] px-6 py-3.5 text-[15px] font-bold text-[#123222] transition-colors hover:bg-white motion-reduce:transition-none"
                  >
                    {REPORT_CTA_LABEL_LONG}
                    <Arrow />
                  </button>
                  <a
                    href={REPORT_PATH}
                    className="text-[14.5px] font-semibold text-[#F0F4EF] underline decoration-[#7BC395] underline-offset-4 hover:decoration-[#F0F4EF]"
                  >
                    What is in the report
                  </a>
                </div>
              </div>

              <div className="rounded-md border border-[#F0F4EF]/15 bg-[#123222]/45 p-6 md:p-7">
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9FD0AE]">
                  In your inbox in 5 minutes
                </p>
                <ul className="m-0 mt-5 flex list-none flex-col gap-4 p-0 text-[15px] leading-[1.5] text-[#F0F4EF]">
                  <li className="flex gap-3">
                    <Tick />
                    <span>An estimate of the share of your local audience you may be missing</span>
                  </li>
                  <li className="flex gap-3">
                    <Tick />
                    <span>
                      A social visibility score with a letter grade and four sub-scores
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {REPORT_SUB_SCORES.map((score) => (
                          <span
                            key={score}
                            className="text-[13px] leading-none text-[#C9D6CD] [&:not(:last-child)]:after:ml-1.5 [&:not(:last-child)]:after:content-[',']"
                          >
                            {score}
                          </span>
                        ))}
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Tick />
                    <span>What is already working</span>
                  </li>
                  <li className="flex gap-3">
                    <Tick />
                    <span>Your top 3 fixes, each tied to one of our four services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <WhatYouGet />

        <LandingFaqs heading={faqHeading} faqs={faqs} />
        <LandingRelated heading={relatedHeading} links={related} />

        <section className="px-5 pb-10 pt-4 md:px-7 md:pb-14 md:pt-6">
          <div
            data-reveal="0"
            className="relative mx-auto max-w-[1240px] overflow-hidden rounded-lg px-6 py-16 text-center text-[#F0F4EF] md:px-8 md:py-[110px]"
            style={{
              background:
                "radial-gradient(90% 120% at 50% 100%, #4A8A61 0%, #245638 45%, #123222 100%)",
            }}
          >
            <h2
              className="mx-auto mb-4 max-w-[820px] text-balance font-display font-bold md:mb-5"
              style={{
                fontSize: "clamp(32px, 6vw, 72px)",
                lineHeight: 1.03,
                letterSpacing: "-0.04em",
              }}
            >
              Start with the free report.
            </h2>
            <p className="mx-auto mb-7 mt-0 max-w-[560px] text-pretty text-[15.5px] leading-[1.5] text-[#C9D6CD] md:mb-9 md:text-lg">
              Your {REPORT_NAME}, in your inbox in 5 minutes. Then decide if a plan is for you.
            </p>
            <div className="mx-auto max-w-[560px]">
              <ReportSearchBar source={`${heroSource}-final`} />
            </div>
            <p className="mx-auto mb-0 mt-6 max-w-[470px] text-pretty text-[13px] leading-[1.55] text-[#9FB8A7]">
              No logins needed. Or{" "}
              <a
                href="/pricing/"
                className="font-semibold text-[#F0F4EF] underline-offset-2 hover:underline"
              >
                see the plans
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />

      <LandingJsonLd
        pageUrl={pageUrl}
        serviceName={serviceName}
        serviceDescription={serviceDescription}
        faqs={faqs}
        areaServed={areaServed}
        audienceType={audienceType}
      />
    </div>
  );
}
