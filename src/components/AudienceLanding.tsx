"use client";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResultsMarquee } from "./ResultsMarquee";
import { WhatYouGet } from "./WhatYouGet";
import { Work } from "./Work";
import { Testimonials } from "./Testimonials";
import { HowItWorks } from "./HowItWorks";
import { Pricing } from "./Pricing";
import { FinalCTA } from "./FinalCTA";
import { RevealObserver } from "./RevealObserver";
import { ReportSearchBar } from "./ReportSearchBar";
import { SERVICES } from "@/lib/services";
import { REPORT_PROMISE, SITE_NAME, SITE_URL } from "@/lib/site";

/* -------------------------------------------------------------------------- */
/* Shared by both landing templates (AudienceLanding and LeadLanding)          */
/* -------------------------------------------------------------------------- */

export type LandingBullet = {
  title: string;
  body: string;
};

export type LandingFAQ = {
  q: string;
  a: string;
};

/** A link to another page on this site, shown in the "related pages" row. */
export type LandingLink = {
  href: string;
  label: string;
  note?: string;
};

/** A place the page is written for. Goes into structured data only. */
export type LandingArea = {
  type: "City" | "State" | "AdministrativeArea" | "Place" | "Country";
  name: string;
};

type LandingHeroProps = {
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subhead: string;
  /** Lead source tag sent with the report request. */
  source: string;
};

/** Centered hero: eyebrow, headline, one paragraph and the report search bar. */
export function LandingHero({ eyebrow, h1, h1Accent, subhead, source }: LandingHeroProps) {
  return (
    <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-8 md:px-7 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-[920px] text-center">
        <p className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47] md:mb-5">
          {eyebrow}
        </p>
        <h1
          className="m-0 text-balance font-display font-bold"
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
        <p className="mx-auto mt-5 max-w-[660px] text-pretty text-[16px] leading-[1.55] text-[#4D5A51] md:mt-6 md:text-[17.5px]">
          {subhead}
        </p>
        <div className="mt-7 md:mt-9">
          <ReportSearchBar source={source} />
          <p className="mx-auto mt-3 max-w-[480px] text-pretty px-2 text-[13px] leading-[1.5] text-[#6B776F] md:text-[13.5px]">
            {REPORT_PROMISE}
          </p>
        </div>
      </div>
    </section>
  );
}

/** FAQ accordion. The first question starts open. */
export function LandingFaqs({
  heading = "Questions owners ask us.",
  faqs,
}: {
  heading?: string;
  faqs: LandingFAQ[];
}) {
  return (
    <section className="bg-[#F5F6F0] py-14 md:py-24">
      <div className="mx-auto max-w-[880px] px-5 md:px-7">
        <h2
          className="m-0 max-w-[640px] text-balance font-display font-bold"
          style={{
            fontSize: "clamp(28px, 3.6vw, 42px)",
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
          }}
        >
          {heading}
        </h2>
        <div className="mt-10 divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
          {faqs.map((item, i) => (
            <details key={item.q} className="group py-6" {...(i === 0 ? { open: true } : {})}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 flex-1 font-display text-[17px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#13201A] md:text-[19px]">
                  {item.q}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DCE3DA] text-[#4C8A62] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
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
              <p className="m-0 mt-4 max-w-[720px] text-[15px] leading-[1.65] text-[#4D5A51]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A short row of links to the neighboring city and industry pages. */
export function LandingRelated({
  heading = "More from Breek.",
  links,
}: {
  heading?: string;
  links?: LandingLink[];
}) {
  if (!links || links.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-14 md:px-7 md:pb-20">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
        Related pages
      </p>
      <h2
        className="m-0 max-w-[720px] text-balance font-display font-bold"
        style={{
          fontSize: "clamp(24px, 2.8vw, 34px)",
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
        }}
      >
        {heading}
      </h2>
      <ul className="m-0 mt-7 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href} className="flex">
            <a
              href={link.href}
              className="group flex w-full items-start justify-between gap-4 rounded-2xl border border-[#DCE3DA] bg-white p-5 text-[#13201A] transition-colors hover:border-[#2E6B47] motion-reduce:transition-none"
            >
              <span>
                <span
                  className="block font-display text-[18px] font-bold leading-[1.2]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {link.label}
                </span>
                {link.note && (
                  <span className="mt-1.5 block text-[14px] leading-[1.5] text-[#4D5A51]">
                    {link.note}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47] transition-colors group-hover:bg-[#2E6B47] group-hover:text-white motion-reduce:transition-none"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3 11L11 3M5 3h6v6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

type LandingJsonLdProps = {
  pageUrl: string;
  serviceName: string;
  serviceDescription: string;
  faqs: LandingFAQ[];
  areaServed?: LandingArea[];
  /** Who the page is for, e.g. "Dental practices". */
  audienceType?: string;
};

// "<" is escaped so no string in the data can close the script tag early.
function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Structured data for a landing page: the service, its FAQs and a breadcrumb.
 *
 * No prices in here. Plan pricing is not final (see src/lib/plans.ts), so
 * nothing may carry a price, a price range or a setup fee.
 *
 * These are plain script tags so the data is in the HTML the server sends.
 */
export function LandingJsonLd({
  pageUrl,
  serviceName,
  serviceDescription,
  faqs,
  areaServed,
  audienceType,
}: LandingJsonLdProps) {
  const organizationId = `${SITE_URL}/#organization`;

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: serviceName,
    description: serviceDescription,
    serviceType: "Social media marketing",
    url: pageUrl,
    provider: {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(areaServed && areaServed.length > 0
      ? { areaServed: areaServed.map((area) => ({ "@type": area.type, name: area.name })) }
      : {}),
    ...(audienceType ? { audience: { "@type": "BusinessAudience", audienceType } } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Social media marketing services",
      itemListElement: SERVICES.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.body,
          provider: { "@id": organizationId },
        },
      })),
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: serviceName, item: pageUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faq) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumb) }}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* AudienceLanding: the full page (services, work, proof, steps, plans)        */
/* -------------------------------------------------------------------------- */

export type AudienceLandingProps = {
  eyebrow: string;
  h1: string;
  h1Accent?: string;
  subhead: string;
  /** Lead source tag sent with the report request. */
  heroSource: string;
  builtForHeading: string;
  /** The three "built for" points. */
  bullets: LandingBullet[];
  faqs: LandingFAQ[];
  faqHeading?: string;
  related?: LandingLink[];
  relatedHeading?: string;
  pageUrl: string;
  serviceName: string;
  serviceDescription: string;
  areaServed?: LandingArea[];
  audienceType?: string;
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
  faqHeading,
  related,
  relatedHeading,
  pageUrl,
  serviceName,
  serviceDescription,
  areaServed,
  audienceType,
}: AudienceLandingProps) {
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

        <section className="mx-auto max-w-[1240px] px-5 py-14 md:px-7 md:py-20">
          <h2
            data-reveal="0"
            className="mb-9 max-w-[760px] text-balance font-display font-bold md:mb-12"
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
                  className="m-0 text-balance font-display text-[22px] font-bold leading-[1.15] text-[#13201A]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {b.title}
                </h3>
                <p className="m-0 mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">{b.body}</p>
              </article>
            ))}
          </div>
        </section>

        <WhatYouGet />
        <Work />
        <Testimonials />
        <HowItWorks />
        <Pricing />

        <LandingFaqs heading={faqHeading} faqs={faqs} />
        <LandingRelated heading={relatedHeading} links={related} />

        <FinalCTA />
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
