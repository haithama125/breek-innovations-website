"use client";

import Script from "next/script";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResultsMarquee } from "./ResultsMarquee";
import { WhatYouGet } from "./WhatYouGet";
import { Testimonials } from "./Testimonials";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { FinalCTA } from "./FinalCTA";
import { RevealObserver } from "./RevealObserver";
import { ReportSearchBar } from "./ReportSearchBar";

export type AudienceBullet = {
  title: string;
  body: string;
};

export type AudienceFAQ = {
  q: string;
  a: string;
};

export type AudienceLandingProps = {
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subhead: string;
  heroSource: string;
  builtForHeading: string;
  bullets: AudienceBullet[];
  faqs: AudienceFAQ[];
  pageUrl: string;
  serviceName: string;
  serviceDescription: string;
};

export function AudienceLanding({
  eyebrow,
  h1,
  h1Accent,
  subhead,
  heroSource,
  builtForHeading,
  bullets,
  faqs,
  pageUrl,
  serviceName,
  serviceDescription,
}: AudienceLandingProps) {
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
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: serviceName,
        item: pageUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-8 md:px-7 md:pt-24 md:pb-12">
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
                See how customers find you on Google, Maps and AI — in your inbox in 5 minutes.
              </p>
            </div>
          </div>
        </section>

        <ResultsMarquee />

        <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-7 md:py-20">
          <h2
            data-reveal="0"
            className="mb-9 max-w-[760px] font-display font-bold md:mb-12"
            style={{
              fontSize: "clamp(30px, 3.8vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
            }}
          >
            {builtForHeading}
          </h2>
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            {bullets.map((b, i) => (
              <article
                key={b.title}
                data-reveal={String(i * 100)}
                className="rounded-2xl border border-[#DCE3DA] bg-white p-6 md:p-7"
              >
                <h3
                  className="font-display text-[22px] font-bold text-[#13201A]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {b.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">{b.body}</p>
              </article>
            ))}
          </div>
        </section>

        <WhatYouGet />
        <Testimonials />
        <HowItWorks />
        <Pricing />

        <section className="bg-[#F5F6F0] py-14 md:py-24">
          <div className="mx-auto max-w-[880px] px-5 md:px-7">
            <h2
              className="max-w-[640px] font-display font-bold"
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
              }}
            >
              Questions {eyebrow.toLowerCase()} ask us.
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
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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
        id={`ld-service-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Script
        id={`ld-faq-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Script
        id={`ld-breadcrumb-${heroSource}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
