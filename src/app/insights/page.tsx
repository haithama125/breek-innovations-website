import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const PAGE_URL = `${SITE_URL}/insights/`;
const TITLE =
  "Insights — local SEO, GEO, and AI search for owner-run businesses";
const DESCRIPTION =
  "Practical essays on Generative Engine Optimization, local SEO, Google Business Profile, AI search citation rate, and the operations of running a modern local-marketing system. Written for owner-run businesses — no fluff.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "GEO insights",
    "local SEO blog",
    "AI search blog",
    "Google Business Profile tips",
    "ChatGPT SEO insights",
    "Perplexity local business",
    "AI visibility",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Breek Innovations`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

const BLOG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Breek Innovations — Insights",
  url: PAGE_URL,
  description: DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: INSIGHTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.dek,
    datePublished: post.datePublished,
    url: `${SITE_URL}/insights/${post.slug}/`,
  })),
};

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[1040px] px-5 pt-14 pb-10 md:px-7 md:pt-24 md:pb-14">
          <p className="mb-5 font-mono text-[11.5px] uppercase tracking-[0.18em] text-[#2E6B47]">
            Insights
          </p>
          <h1
            className="m-0 font-display font-bold text-balance"
            style={{
              fontSize: "clamp(36px, 5.6vw, 72px)",
              lineHeight: 1.03,
              letterSpacing: "-0.04em",
            }}
          >
            Essays on local SEO, GEO, and AI search for owner-run businesses.
          </h1>
          <p className="mt-6 max-w-[680px] text-[17px] leading-[1.55] text-[#4D5A51] md:text-[18.5px]">
            Practical writing on Generative Engine Optimization, Google
            Business Profile, AI citation rate, review strategy, dashboards,
            and the economics of running a local-marketing system. No fluff,
            no ten-tips listicles — just what we&apos;ve learned running the
            system for owners.
          </p>
        </section>

        <section className="mx-auto max-w-[1040px] px-5 pb-20 md:px-7 md:pb-28">
          <ul className="divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
            {INSIGHTS.map((post) => {
              const displayDate = new Date(post.datePublished).toLocaleDateString(
                "en-US",
                { year: "numeric", month: "long", day: "numeric" },
              );
              return (
                <li key={post.slug}>
                  <a
                    href={`/insights/${post.slug}/`}
                    className="group flex flex-col gap-3 py-8 transition-colors hover:bg-[#F9FAF7] md:flex-row md:items-start md:gap-10 md:py-10"
                  >
                    <div className="flex flex-shrink-0 flex-col gap-1 text-[12.5px] text-[#6B776F] md:w-[180px]">
                      <span className="font-mono uppercase tracking-[0.14em] text-[#2E6B47]">
                        {post.category}
                      </span>
                      <span>{displayDate}</span>
                      <span>{post.readingMinutes} min read</span>
                    </div>
                    <div className="flex-1">
                      <h2
                        className="m-0 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.025em] text-[#13201A] group-hover:text-[#2E6B47] md:text-[28px]"
                      >
                        {post.title}
                      </h2>
                      <p className="mt-3 max-w-[640px] text-[15.5px] leading-[1.6] text-[#4D5A51] md:text-[16.5px]">
                        {post.dek}
                      </p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-14 rounded-3xl bg-white p-8 text-[#13201A] md:p-10">
            <h2
              className="m-0 font-display font-bold"
              style={{
                fontSize: "clamp(24px, 3vw, 32px)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
              }}
            >
              Want to see how any of this applies to your business?
            </h2>
            <p className="mt-3 max-w-[560px] text-[15.5px] leading-[1.6] text-[#4D5A51]">
              The free visibility report scores your Google, Maps and AI
              presence in 5 minutes — so the ideas in these essays become
              actionable instead of abstract.
            </p>
            <a
              href="/"
              className="pill-primary mt-6 inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-semibold"
            >
              See the full Breek system →
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <Script
        id="ld-blog"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BLOG_JSONLD) }}
      />
    </div>
  );
}
