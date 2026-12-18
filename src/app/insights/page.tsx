import type { Metadata } from "next";
import { InsightsReportCta, toJsonLd } from "@/components/Article";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import {
  INSIGHTS,
  INSIGHTS_PATH,
  formatInsightDate,
  insightPath,
  insightUrl,
} from "@/lib/insights";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}${INSIGHTS_PATH}`;
const TITLE = "Insights: social media advice for local businesses";
const DESCRIPTION =
  "Plain, practical reads on social media for local businesses: what ads on Instagram and Facebook really cost, and which numbers are worth watching. Written for owners.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "social media advice for local businesses",
    "social media marketing tips for small business",
    "Instagram and Facebook ads for local business",
    "restaurant ad budget",
    "social media numbers to track",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
};

const BLOG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${PAGE_URL}#blog`,
  name: `${SITE_NAME} Insights`,
  url: PAGE_URL,
  description: DESCRIPTION,
  inLanguage: "en-US",
  about: "Social media marketing for local businesses",
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: INSIGHTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.dek,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    url: insightUrl(post.slug),
  })),
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Insights", item: PAGE_URL },
  ],
};

// The list is short on purpose, so each article gets a full card. One article
// sits alone at reading width. An odd count lets the newest span the row.
const SINGLE = INSIGHTS.length === 1;
const LEAD_SPANS_ROW = INSIGHTS.length > 1 && INSIGHTS.length % 2 === 1;

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-9 pt-12 md:px-7 md:pb-14 md:pt-24">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47] md:mb-5">
            Insights
          </p>
          <h1
            className="m-0 max-w-[900px] text-balance font-display font-bold"
            style={{
              fontSize: "clamp(36px, 5.6vw, 72px)",
              lineHeight: 1.03,
              letterSpacing: "-0.04em",
            }}
          >
            Plain advice on social media{" "}
            <span style={{ color: "#2E6B47" }}>for local businesses.</span>
          </h1>
          <p className="mb-0 mt-5 max-w-[620px] text-pretty text-[16.5px] leading-[1.55] text-[#4D5A51] md:mt-6 md:text-[18px]">
            What to spend, which numbers to watch and what to do about them.
            Written for owners, not marketers.
          </p>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 pb-16 md:px-7 md:pb-24">
          <ul
            className={`m-0 grid list-none gap-4 p-0 md:gap-5 ${
              SINGLE ? "max-w-[760px]" : "md:grid-cols-2"
            }`}
          >
            {INSIGHTS.map((post, i) => (
              <li
                key={post.slug}
                data-reveal={String(i * 100)}
                className={`flex ${LEAD_SPANS_ROW && i === 0 ? "md:col-span-2" : ""}`}
              >
                <a
                  href={insightPath(post.slug)}
                  className="group flex w-full flex-col rounded-3xl border border-[#DCE3DA] bg-white p-6 text-[#13201A] transition hover:border-[#2E6B47] hover:text-[#13201A] hover:shadow-[0_18px_40px_rgba(19,32,26,0.08)] motion-reduce:transition-none md:p-10"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E6B47]">
                      {post.category}
                    </span>
                    <span
                      className="font-mono text-[11px] tracking-[0.14em] text-[#9FB8A7]"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2
                    className="mb-0 mt-5 text-balance font-display font-bold md:mt-7"
                    style={{
                      fontSize: "clamp(26px, 2.9vw, 40px)",
                      lineHeight: 1.06,
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {post.title}
                  </h2>
                  <p className="mb-0 mt-4 max-w-[560px] text-pretty text-[15.5px] leading-[1.6] text-[#4D5A51] md:text-[16.5px]">
                    {post.dek}
                  </p>

                  <ul
                    className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0"
                    aria-label="What it covers"
                  >
                    {post.covers.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full border border-[#DCE3DA] bg-[#F1F5EF] px-3 py-1.5 text-[13px] font-medium text-[#13201A]"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8 md:pt-10">
                    <div className="flex items-center justify-between gap-4 border-t border-[#E6EBE4] pt-5">
                      <span className="text-[13.5px] text-[#6B776F]">
                        <time dateTime={post.datePublished}>
                          {formatInsightDate(post.datePublished)}
                        </time>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        {post.readingMinutes} min read
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-2.5 text-[14.5px] font-semibold text-[#2E6B47]">
                        <span className="hidden sm:inline">Read the article</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47] transition-colors group-hover:bg-[#2E6B47] group-hover:text-white motion-reduce:transition-none"
                        >
                          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                            <path
                              d="M3 11L11 3M5 3h6v6"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5 pb-6 pt-0 md:px-7 md:pb-7">
          <div className="mx-auto max-w-[1240px]">
            <InsightsReportCta source="insights-index" align="center" />
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(BLOG_JSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(BREADCRUMB_JSONLD) }}
      />
    </div>
  );
}
