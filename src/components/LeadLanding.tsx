"use client";

import Script from "next/script";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResultsMarquee } from "./ResultsMarquee";
import { RevealObserver } from "./RevealObserver";
import { ReportSearchBar } from "./ReportSearchBar";

export type LeadBullet = {
  title: string;
  body: string;
};

export type LeadSection = {
  heading: string;
  intro?: string;
  bullets: LeadBullet[];
};

export type LeadFAQ = {
  q: string;
  a: string;
};

export type LeadLandingProps = {
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subhead: string;
  heroSource: string;
  sections: LeadSection[];
  faqs: LeadFAQ[];
  midCta?: {
    heading: string;
    body: string;
  };
  pageUrl: string;
  serviceName: string;
  serviceDescription: string;
};

export function LeadLanding({
  eyebrow,
  h1,
  h1Accent,
  subhead,
  heroSource,
  sections,
  faqs,
  midCta,
  pageUrl,
  serviceName,
  serviceDescription,
}: LeadLandingProps) {
  const siteUrl = "https://breek-innovations.com";

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: serviceDescription,
    provider: { "@type": "Organization", name: "Breek Innovations", url: siteUrl },
    serviceType: serviceName,
    url: pageUrl,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: serviceName, item: pageUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-10 md:px-7 md:pt-24 md:pb-14">
          <div className="mx-auto max-w-[920px] text-center">
            <p className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47] md:mb-5">
              {eyebrow}
            </p>
            <h1
              className="font-display font-bold m-0 text-balance"
              style={{
                fontSize: "clamp(34px, 6.4vw, 84px)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              {h1}
              {h1Accent && (
                <>
                  {" "}
                  <span style={{ color: "#2E6B47" }}>{h1Accent}</span>
                </>
              )}
            </h1>
            <p className="mx-auto mt-5 max-w-[640px] text-[16px] leading-[1.55] text-[#4D5A51] md:mt-6 md:text-[17.5px]">
              {subhead}
            </p>
            <div className="mt-7 md:mt-9">
              <ReportSearchBar source={heroSource} />
              <p className="mx-auto mt-3 max-w-[480px] px-2 text-[13px] text-[#6B776F] md:text-[13.5px]">
                See how customers find you on Google, Maps and AI — in your
                inbox in 5 minutes.
              </p>
            </div>
          </div>
        </section>

        <ResultsMarquee />

        {sections.map((section, sIdx) => (
          <section
            key={section.heading}
            className={`mx-auto max-w-[1240px] px-5 py-14 md:px-7 md:py-20 ${
              sIdx % 2 === 1 ? "" : ""
            }`}
          >
            <div data-reveal="0" className="mb-10 max-w-[760px] md:mb-12">
              <h2
                className="m-0 font-display font-bold"
                style={{
                  fontSize: "clamp(28px, 3.8vw, 46px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                }}
              >
                {section.heading}
              </h2>
              {section.intro && (
                <p className="mt-5 max-w-[640px] text-[16px] leading-[1.6] text-[#4D5A51]">
                  {section.intro}
                </p>
              )}
            </div>
            <div
              className="grid gap-4"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
            >
              {section.bullets.map((b, i) => (
                <article
                  key={b.title}
                  data-reveal={String(i * 100)}
                  className="rounded-2xl border border-[#DCE3DA] bg-white p-6 md:p-7"
                >
                  <h3
                    className="font-display text-[20px] font-bold text-[#13201A] md:text-[22px]"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">
                    {b.body}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        {midCta && (
          <section className="px-5 pb-14 md:px-7 md:pb-20">
            <div
              data-reveal="0"
              className="relative mx-auto flex max-w-[1240px] flex-col items-start gap-6 overflow-hidden rounded-3xl px-7 py-10 text-[#F0F4EF] md:flex-row md:items-center md:justify-between md:gap-10 md:px-12 md:py-14"
              style={{
                background:
                  "radial-gradient(120% 140% at 10% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
              }}
            >
              <div className="max-w-[640px]">
                <h2
                  className="m-0 font-display font-bold"
                  style={{
                    fontSize: "clamp(26px, 3.2vw, 40px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {midCta.heading}
                </h2>
                <p className="mt-3 max-w-[560px] text-[15.5px] leading-[1.55] text-[#C9D6CD] md:text-[17px]">
                  {midCta.body}
                </p>
              </div>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#F0F4EF] px-6 py-3.5 text-[15px] font-bold text-[#123222] transition-colors hover:bg-white"
              >
                See the full Breek system
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11L11 3M5 3h6v6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </section>
        )}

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
              Questions owners ask us.
            </h2>
            <div className="mt-10 divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
              {faqs.map((item, i) => (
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

        <section className="px-5 pb-10 pt-4 md:px-7 md:pb-14 md:pt-6">
          <div
            data-reveal="0"
            className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-16 text-center text-[#F0F4EF] md:px-8 md:py-[110px]"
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
            <p className="m-0 mb-7 text-[15.5px] text-[#C9D6CD] md:mb-9 md:text-lg">
              Scored visibility across Google, Maps and AI. In your inbox in 5
              minutes — then decide if the full system is for you.
            </p>
            <div className="mx-auto max-w-[560px]">
              <ReportSearchBar source={`${heroSource}-final`} />
            </div>
            <p className="mt-6 text-[13px] text-[#9FB8A7]">
              Or{" "}
              <a
                href="/"
                className="font-semibold text-[#F0F4EF] underline-offset-2 hover:underline"
              >
                see the full Breek system →
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />

      <Script
        id={`ld-lead-service-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Script
        id={`ld-lead-faq-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Script
        id={`ld-lead-breadcrumb-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
