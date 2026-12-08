import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "get-cited-by-perplexity";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "how to get cited by Perplexity",
    "Perplexity SEO",
    "Perplexity local business",
    "Perplexity citation",
    "AI search citations",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${post.title} | Breek Innovations`,
    description: post.dek,
    url: PAGE_URL,
    type: "article",
    publishedTime: post.datePublished,
  },
};

const related = INSIGHTS.filter((p) =>
  [
    "how-chatgpt-picks-local-businesses",
    "geo-vs-seo",
    "google-ai-overviews-local-serps",
  ].includes(p.slug),
).map((p) => ({
  title: p.title,
  href: `/insights/${p.slug}/`,
  blurb: p.dek,
}));

export default function Page() {
  return (
    <Article
      slug={SLUG}
      category={post.category}
      title={post.title}
      dek={post.dek}
      datePublished={post.datePublished}
      readingMinutes={post.readingMinutes}
      pageUrl={PAGE_URL}
      related={related}
    >
      <p>
        Perplexity is the most transparent AI search tool. It cites its
        sources inline, with footnoted numbers and clickable links. If
        you can see which pages it cited for a query and which it didn&apos;t,
        you can reverse-engineer what&apos;s working. That makes it the
        single best feedback loop for GEO — what wins in Perplexity usually
        wins (eventually) in the other tools too.
      </p>

      <h2>How Perplexity decides what to cite</h2>
      <p>
        Perplexity runs its own retrieval layer (different from Bing, which
        powers ChatGPT&apos;s web search). When you ask it &ldquo;best
        bakery near Shaw DC,&rdquo; it does three things in order:
      </p>
      <ol>
        <li>
          <strong>Query rewrite.</strong> It expands your question into
          3–5 sub-queries covering different angles (bakery types,
          neighborhood synonyms, rating-related phrases).
        </li>
        <li>
          <strong>Retrieval.</strong> It pulls 10–20 web pages per sub-query
          from its index.
        </li>
        <li>
          <strong>Synthesis.</strong> It ranks those pages by a relevance +
          authority score, drops the long tail, and asks an LLM to
          synthesize an answer citing the top 3–7.
        </li>
      </ol>
      <p>
        If you&apos;re not in the top 20 retrieved pages for any sub-query,
        you&apos;re not getting cited. Full stop. So the game is: get
        indexed, get retrieved, and get judged authoritative enough to
        survive the ranking step.
      </p>

      <h2>What&apos;s different from Google ranking</h2>
      <p>
        Three things stand out.
      </p>
      <p>
        <strong>Perplexity weights specific, dense facts more.</strong> A
        page that says &ldquo;we&apos;ve been serving Shaw since 2014&rdquo;
        and &ldquo;our sourdough uses a 72-hour cold ferment&rdquo; cites
        better than a page that says &ldquo;we&apos;re passionate about
        quality bread.&rdquo; Perplexity needs something to pull into the
        answer, and generic marketing copy isn&apos;t it.
      </p>
      <p>
        <strong>Perplexity weights review aggregators more than Google
        does.</strong> It frequently cites Yelp, TripAdvisor, local blog
        roundups, and city-magazine &ldquo;best of&rdquo; lists ahead of
        the business&apos;s own site. For local businesses this means
        third-party coverage matters disproportionately — more than it
        does for pure SEO.
      </p>
      <p>
        <strong>Perplexity trusts recency.</strong> Pages that were
        updated in the last 12 months tend to rank above older pages, even
        if the older pages have more backlinks. For local businesses,
        &ldquo;we last updated this page in 2020&rdquo; is a death sentence
        for AI citation.
      </p>

      <h2>The practical playbook</h2>

      <h3>Step 1: Make sure you&apos;re indexed</h3>
      <p>
        Verify: search Perplexity for your exact business name and city.
        If Perplexity can&apos;t name you confidently when given your
        literal name, you&apos;re not well-indexed. Causes: no XML
        sitemap submitted to Bing, robots.txt blocking crawlers, or just
        a very thin site.
      </p>
      <p>
        Fix: submit your sitemap to Bing Webmaster Tools (which feeds
        Perplexity&apos;s index), make sure robots.txt allows crawlers,
        and add 3–5 pages of substantive content if your site is thin.
      </p>

      <h3>Step 2: Write for extractability</h3>
      <p>
        Your About, Services, and FAQ pages should contain sentence-level
        facts that Perplexity can pull directly. Rules:
      </p>
      <ul>
        <li>
          <strong>Lead with the fact.</strong> &ldquo;We&apos;re open 7
          days a week, 7am-9pm&rdquo; beats &ldquo;Come visit us whenever
          — we&apos;re open all week with convenient hours.&rdquo;
        </li>
        <li>
          <strong>Cite your own credentials.</strong> &ldquo;Dr. Chen
          completed her oral surgery residency at Georgetown in
          2015&rdquo; is citable. &ldquo;Dr. Chen is a highly experienced
          surgeon&rdquo; is not.
        </li>
        <li>
          <strong>Use question-style H2s.</strong> &ldquo;What does X
          cost?&rdquo; then a 1–2 sentence answer. Perplexity loves these.
        </li>
      </ul>

      <h3>Step 3: Get on third-party aggregator pages</h3>
      <p>
        This is the single highest-leverage move. Perplexity cites:
      </p>
      <ul>
        <li>Yelp, Google Maps, TripAdvisor — if you&apos;re claimed and active</li>
        <li>Local &ldquo;best of&rdquo; blog roundups (Washingtonian, DCist, Eater, local neighborhood blogs)</li>
        <li>Chamber of Commerce member pages</li>
        <li>Trade and industry directories (AAA, Angi, BBB, RealSelf for aesthetics, Healthgrades for medical)</li>
        <li>Press mentions and local news coverage</li>
      </ul>
      <p>
        One or two of these per quarter is a realistic pace for an
        owner-run business. Three per quarter and you&apos;re outpacing
        most of your competition.
      </p>

      <h3>Step 4: Keep pages fresh</h3>
      <p>
        Update your About and Services pages at least twice a year. Even
        small changes — new credentials, updated hours, new menu items,
        updated pricing ranges — signal freshness. Add a &ldquo;last
        updated&rdquo; date in visible text if you want to be explicit about
        it.
      </p>

      <h3>Step 5: Measure</h3>
      <p>
        Every two weeks, ask Perplexity 5–10 queries a real customer
        would ask. Note which pages it cites. If your pages are in the
        citations, note which specific sentence it pulled — that tells
        you what&apos;s working so you can replicate the pattern elsewhere
        on your site.
      </p>

      <h2>Why this matters beyond Perplexity</h2>
      <p>
        ChatGPT with web search uses a similar retrieval-then-synthesize
        pattern. Claude&apos;s web search behaves similarly. Google&apos;s
        AI Overviews use different retrieval but similar synthesis.
      </p>
      <p>
        If you optimize for Perplexity&apos;s transparency — and it&apos;s
        the most transparent of the four — you&apos;ll find your citation
        rate rising across all of them. Perplexity is the test bed. The
        others are the scaleup.
      </p>
    </Article>
  );
}
