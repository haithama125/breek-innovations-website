import type { ReactNode } from "react";
import Script from "next/script";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ReportSearchBar } from "./ReportSearchBar";

export type ArticleRelated = {
  title: string;
  href: string;
  blurb: string;
};

export type ArticleProps = {
  slug: string;
  category: string;
  title: string;
  dek: string;
  datePublished: string;
  dateModified?: string;
  readingMinutes: number;
  children: ReactNode;
  related?: ArticleRelated[];
  pageUrl: string;
};

export function Article({
  slug,
  category,
  title,
  dek,
  datePublished,
  dateModified,
  readingMinutes,
  children,
  related,
  pageUrl,
}: ArticleProps) {
  const siteUrl = "https://breek-innovations.com";

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    headline: title,
    description: dek,
    url: pageUrl,
    datePublished,
    dateModified: dateModified || datePublished,
    author: { "@type": "Organization", name: "Breek Innovations", url: siteUrl },
    publisher: { "@id": `${siteUrl}/#organization` },
    image: `${siteUrl}/og.png`,
    articleSection: category,
    wordCount: readingMinutes * 220,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteUrl}/insights/`,
      },
      { "@type": "ListItem", position: 3, name: title, item: pageUrl },
    ],
  };

  const displayDate = new Date(datePublished).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <article className="mx-auto max-w-[760px] px-5 pt-10 pb-6 md:px-7 md:pt-20">
          <p className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47]">
            <a href="/insights/" className="hover:text-[#13201A]">
              Insights
            </a>
            <span className="mx-2 text-[#9FB8A7]">/</span>
            <span className="text-[#6B776F]">{category}</span>
          </p>
          <h1
            className="m-0 font-display font-bold text-balance"
            style={{
              fontSize: "clamp(32px, 5.6vw, 64px)",
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
            }}
          >
            {title}
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-[1.55] text-[#4D5A51] md:text-[18.5px]">
            {dek}
          </p>
          <div className="mt-6 flex items-center gap-3 text-[13px] text-[#6B776F]">
            <span>By Breek Innovations</span>
            <span aria-hidden="true">·</span>
            <time dateTime={datePublished}>{displayDate}</time>
            <span aria-hidden="true">·</span>
            <span>{readingMinutes} min read</span>
          </div>
        </article>

        <div className="mx-auto max-w-[760px] px-5 pt-6 pb-14 md:px-7 md:pb-20">
          <div className="prose-article text-[16.5px] leading-[1.7] text-[#2E3A31] md:text-[17.5px]">
            {children}
          </div>
        </div>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[760px] px-5 md:px-7">
            <div
              className="rounded-3xl p-7 text-[#F0F4EF] md:p-10"
              style={{
                background:
                  "radial-gradient(120% 140% at 10% 0%, #4A8A61 0%, #245638 55%, #123222 100%)",
              }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
                Free · 5-minute report
              </p>
              <h2
                className="mt-3 font-display font-bold"
                style={{
                  fontSize: "clamp(26px, 3.2vw, 36px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Want to see how your business scores?
              </h2>
              <p className="mt-3 max-w-[480px] text-[15px] leading-[1.6] text-[#C9D6CD]">
                Free AI visibility report across Google, Maps and the five AI
                tools your customers ask. In your inbox in 5 minutes.
              </p>
              <div className="mt-6">
                <ReportSearchBar source={`insight-${slug}`} />
              </div>
              <p className="mt-5 text-[13px] text-[#9FB8A7]">
                Or{" "}
                <a
                  href="/"
                  className="font-semibold text-[#F0F4EF] underline-offset-2 hover:underline"
                >
                  see the full Breek system →
                </a>
              </p>
            </div>
          </div>
        </section>

        {related && related.length > 0 && (
          <section className="mx-auto max-w-[1040px] px-5 pb-20 pt-12 md:px-7">
            <h2
              className="mb-7 font-display font-bold"
              style={{
                fontSize: "clamp(22px, 2.6vw, 30px)",
                letterSpacing: "-0.025em",
              }}
            >
              Keep reading
            </h2>
            <div
              className="grid gap-4"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              }}
            >
              {related.map((r) => (
                <a
                  key={r.href}
                  href={r.href}
                  className="group rounded-2xl border border-[#DCE3DA] bg-white p-6 transition-colors hover:border-[#2E6B47]"
                >
                  <h3
                    className="m-0 font-display text-[18px] font-bold text-[#13201A] group-hover:text-[#2E6B47]"
                    style={{ letterSpacing: "-0.015em" }}
                  >
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#4D5A51]">
                    {r.blurb}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />

      <Script
        id={`ld-article-${slug}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <Script
        id={`ld-article-crumb-${slug}`}
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
