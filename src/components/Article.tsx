import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ReportSearchBar } from "./ReportSearchBar";
import { RevealObserver } from "./RevealObserver";
import {
  INSIGHTS_PATH,
  formatInsightDate,
  getInsight,
  insightPath,
  insightUrl,
  type InsightSummary,
} from "@/lib/insights";
import { serviceById, type ServiceId } from "@/lib/services";
import { REPORT_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

/** A card in the "Keep reading" row under an article. */
export type ArticleRelated = {
  /** Small label above the title, e.g. "Article" or "What we do". */
  label: string;
  title: string;
  href: string;
  blurb: string;
};

/** A "Keep reading" card for another article in src/lib/insights.ts. */
export function relatedArticle(slug: string): ArticleRelated {
  const post = getInsight(slug);
  return {
    label: "Article",
    title: post.title,
    href: insightPath(post.slug),
    blurb: post.dek,
  };
}

/** A "Keep reading" card for one of the four services on the home page. */
export function relatedService(id: ServiceId): ArticleRelated {
  const service = serviceById(id);
  return {
    label: "What we do",
    title: service.name,
    href: "/#services",
    blurb: service.body,
  };
}

// "<" is escaped so no string in the data can close the script tag early.
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const ARROW = (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M3 11L11 3M5 3h6v6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * The free report call to action used on the insights index and under every
 * article. The report is described the same way everywhere: an estimate of
 * the local audience a business is not reaching, a score, and three fixes.
 */
export function InsightsReportCta({
  source,
  align = "left",
}: {
  /** Lead source tag sent with the report request. */
  source: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";

  return (
    <div
      data-reveal="0"
      className={`rounded-3xl px-6 py-10 text-[#F0F4EF] md:px-10 md:py-12 ${
        centered ? "text-center md:px-8 md:py-20" : ""
      }`}
      style={{
        background: centered
          ? "radial-gradient(90% 120% at 50% 100%, #4A8A61 0%, #245638 45%, #123222 100%)"
          : "radial-gradient(120% 140% at 10% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
      }}
    >
      <p className="m-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
        Free · {REPORT_NAME}
      </p>
      <h2
        className={`mb-0 mt-3 text-balance font-display font-bold ${
          centered ? "mx-auto max-w-[1000px]" : "max-w-[560px]"
        }`}
        style={{
          fontSize: centered ? "clamp(30px, 4.6vw, 56px)" : "clamp(26px, 3.2vw, 36px)",
          lineHeight: 1.06,
          letterSpacing: "-0.04em",
        }}
      >
        How much of your local audience is your social media missing?
      </h2>
      <p
        className={`mb-0 mt-4 text-pretty text-[15.5px] leading-[1.6] text-[#C9D6CD] ${
          centered ? "mx-auto max-w-[580px] md:text-[17px]" : "max-w-[520px]"
        }`}
      >
        Your free {REPORT_NAME} answers with an estimate, then gives you a
        score with a letter grade, what is already working and your top 3
        fixes. It lands in your inbox in about 5 minutes.
      </p>
      <div className={`mt-7 max-w-[560px] ${centered ? "mx-auto" : ""}`}>
        <ReportSearchBar source={source} />
      </div>
      <p
        className={`mb-0 mt-5 text-pretty text-[13px] leading-[1.55] text-[#9FB8A7] ${
          centered ? "mx-auto max-w-[520px]" : "max-w-[520px]"
        }`}
      >
        The figure is an estimate, worked out from which platforms you are on,
        how often you post and whether you post short-form video. It does not
        read your private account numbers.
      </p>
    </div>
  );
}

export type ArticleProps = {
  /** The article's entry in src/lib/insights.ts. */
  post: InsightSummary;
  children: ReactNode;
  related?: ArticleRelated[];
};

export function Article({ post, children, related }: ArticleProps) {
  const pageUrl = insightUrl(post.slug);
  const organizationId = `${SITE_URL}/#organization`;
  const dateModified = post.dateModified ?? post.datePublished;
  const wasUpdated = dateModified !== post.datePublished;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    headline: post.title,
    description: post.dek,
    url: pageUrl,
    datePublished: post.datePublished,
    dateModified,
    inLanguage: "en-US",
    author: {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: { "@id": organizationId },
    image: `${SITE_URL}/og.png`,
    articleSection: post.category,
    about: "Social media marketing for local businesses",
    timeRequired: `PT${post.readingMinutes}M`,
    isPartOf: { "@type": "Blog", "@id": `${SITE_URL}${INSIGHTS_PATH}#blog` },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${SITE_URL}${INSIGHTS_PATH}`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <article>
          <header className="mx-auto max-w-[760px] px-5 pt-10 md:px-7 md:pt-20">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
              <a href={INSIGHTS_PATH} className="text-[#2E6B47] hover:text-[#13201A]">
                Insights
              </a>
              <span className="mx-2 text-[#9FB8A7]" aria-hidden="true">
                /
              </span>
              <span className="text-[#6B776F]">{post.category}</span>
            </p>
            <h1
              className="m-0 text-balance font-display font-bold"
              style={{
                fontSize: "clamp(32px, 5.4vw, 60px)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
              }}
            >
              {post.title}
            </h1>
            <p className="mb-0 mt-5 max-w-[640px] text-pretty text-[17px] leading-[1.55] text-[#4D5A51] md:text-[18.5px]">
              {post.dek}
            </p>
            <ul className="m-0 mt-7 flex list-none flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[#DCE3DA] p-0 pt-5 text-[13.5px] text-[#6B776F]">
              <li>By {SITE_NAME}</li>
              <li>
                <time dateTime={post.datePublished}>
                  {formatInsightDate(post.datePublished)}
                </time>
              </li>
              {wasUpdated && (
                <li>
                  Updated{" "}
                  <time dateTime={dateModified}>{formatInsightDate(dateModified)}</time>
                </li>
              )}
              <li>{post.readingMinutes} min read</li>
            </ul>
          </header>

          <div className="mx-auto max-w-[760px] px-5 pb-14 pt-9 md:px-7 md:pb-20 md:pt-11">
            {/*
              .prose-article (globals.css) styles the headings, links and list
              indents. Two things it does not get right are patched here:
              its own "p { margin: 0 }" outranks its paragraph spacing rule,
              so the gap between blocks is restated as important, and the
              Tailwind reset strips list markers, so they are switched back on.
            */}
            <div className="prose-article text-[16.5px] leading-[1.7] text-[#2E3A31] md:text-[17.5px] [&>*+:not(h2,h3)]:mt-[1.1em]! [&_ol]:list-decimal [&_ul]:list-disc">
              {children}
            </div>
          </div>
        </article>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[760px] px-5 md:px-7">
            <InsightsReportCta source={`insight-${post.slug}`} />
            <p className="mb-0 mt-5 text-[14px] text-[#6B776F]">
              Or{" "}
              <a
                href="/#services"
                className="font-semibold text-[#2E6B47] underline-offset-2 hover:text-[#13201A] hover:underline"
              >
                see what we do for local businesses
              </a>
              .
            </p>
          </div>
        </section>

        {related && related.length > 0 && (
          <section className="mx-auto max-w-[1040px] px-5 pb-16 pt-12 md:px-7 md:pb-24 md:pt-16">
            <h2
              data-reveal="0"
              className="mb-7 mt-0 font-display font-bold"
              style={{
                fontSize: "clamp(24px, 2.8vw, 34px)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Keep reading
            </h2>
            <ul
              className="m-0 grid list-none gap-4 p-0"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
            >
              {related.map((r, i) => (
                <li key={`${r.href}-${r.title}`} data-reveal={String(i * 100)} className="flex">
                  <a
                    href={r.href}
                    className="group flex w-full flex-col rounded-2xl border border-[#DCE3DA] bg-white p-6 text-[#13201A] transition-colors hover:border-[#2E6B47] hover:text-[#13201A] motion-reduce:transition-none"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
                        {r.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47] transition-colors group-hover:bg-[#2E6B47] group-hover:text-white motion-reduce:transition-none"
                      >
                        {ARROW}
                      </span>
                    </span>
                    <span
                      className="mt-4 block text-balance font-display text-[19px] font-bold leading-[1.2]"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      {r.title}
                    </span>
                    <span className="mt-2 block text-[14.5px] leading-[1.55] text-[#4D5A51]">
                      {r.blurb}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <RevealObserver />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbJsonLd) }}
      />
    </div>
  );
}
