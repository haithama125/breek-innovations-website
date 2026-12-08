import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "geo-vs-seo";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "GEO vs SEO",
    "Generative Engine Optimization",
    "answer engine optimization",
    "AEO vs SEO",
    "AI search optimization vs SEO",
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
    "google-ai-overviews-local-serps",
    "get-cited-by-perplexity",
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
        Generative Engine Optimization is not SEO with a new label.
        It&apos;s a different jury, a different scoring rubric, and a
        different set of levers. Owners who treat it as a rebrand lose.
        Owners who treat it as a parallel discipline — one that shares
        foundations with SEO but diverges sharply in tactics — win.
      </p>
      <p>
        Here&apos;s the practical breakdown.
      </p>

      <h2>What&apos;s the same</h2>
      <p>
        GEO and SEO share three foundations:
      </p>
      <ul>
        <li>
          <strong>Entity clarity.</strong> Both Google and large language
          models want to understand who you are, what you do, and where you
          are. Clean NAP (name, address, phone) across the web helps both.
        </li>
        <li>
          <strong>Authoritative third-party mentions.</strong> Google calls
          this &ldquo;links and citations.&rdquo; LLMs call this &ldquo;entity
          grounding in training data.&rdquo; Same underlying signal: someone
          credible, not you, talks about you.
        </li>
        <li>
          <strong>Structured data.</strong> Schema markup helps Google
          understand your pages. It also helps LLMs extract specific facts
          (hours, services, price range) without hallucinating.
        </li>
      </ul>
      <p>
        If you&apos;ve done serious local SEO, 40–50% of the work for GEO is
        already done. Don&apos;t throw it away.
      </p>

      <h2>What&apos;s different</h2>

      <h3>1. The goal</h3>
      <p>
        SEO ranks you in blue links. A searcher sees ten results, clicks
        yours, lands on your page.
      </p>
      <p>
        GEO gets you cited in a paragraph. A searcher sees one answer. Your
        name is either in it or it isn&apos;t. If it is, you might not even
        get a click — but you got credit for being <em>the answer</em>.
      </p>
      <p>
        This matters because the behaviors diverge. A page optimized to
        rank #1 on Google is written for a reader who&apos;s about to make
        their own decision. A page optimized to be cited by ChatGPT is
        written for a model that&apos;s about to make the decision on the
        reader&apos;s behalf. The reader may never see your page. The model
        is reading it so the reader doesn&apos;t have to.
      </p>

      <h3>2. The signals</h3>
      <p>
        Google weights backlinks heavily. LLMs weight consistency and
        pattern-of-mention across many sources — but a single high-authority
        backlink matters less than Google treats it. Conversely, a specific,
        detailed review on a third-party platform (Yelp, G2, RealSelf,
        TripAdvisor) can influence an LLM&apos;s recommendation more than
        it would ever influence Google&apos;s rank.
      </p>
      <p>
        The practical implication: SEO strategy over-indexes on link
        building. GEO strategy over-indexes on being talked about in
        specific, credible, pattern-forming ways across many venues.
      </p>

      <h3>3. The feedback loop</h3>
      <p>
        SEO has Search Console. You can see your impressions, clicks, and
        average position for every query. GEO has no equivalent. You can
        ask ChatGPT a query and see if you&apos;re in the answer, but you
        can&apos;t see how close you came, or whether the user&apos;s wording
        would have included you.
      </p>
      <p>
        This is why &ldquo;AI visibility reports&rdquo; (the kind we send) are
        a thing — they poll the AI tools systematically with the queries
        your customers actually use, so you get something resembling a
        rank-tracker for LLMs.
      </p>

      <h3>4. The writing style that wins</h3>
      <p>
        SEO-friendly writing is readable, scannable, with heading structure
        and internal links. GEO-friendly writing adds one more constraint:
        it should be <em>extractable</em>. The model should be able to pull
        a fact or a sentence out of your page and cite it without having to
        rewrite it.
      </p>
      <p>
        Three practical rules:
      </p>
      <ul>
        <li>
          <strong>Lead with facts, not throat-clearing.</strong> &ldquo;We
          offer same-day emergency plumbing in Arlington VA, 24 hours a
          day, with upfront flat-rate pricing&rdquo; is citable. &ldquo;Looking
          for a trusted plumber in Arlington? You&apos;ve come to the right
          place!&rdquo; is not.
        </li>
        <li>
          <strong>Use plain, specific sentences for key claims.</strong> An
          LLM can cite &ldquo;Dr. Patel has performed over 4,000 Invisalign
          cases since 2010.&rdquo; It struggles with &ldquo;Dr. Patel has
          extensive experience with innovative orthodontic solutions.&rdquo;
        </li>
        <li>
          <strong>Structure with clear questions and answers.</strong>
          Headings that pose a question (&ldquo;What does X cost?&rdquo;)
          followed by a direct sentence answer train the model that your
          page contains answers worth citing.
        </li>
      </ul>

      <h3>5. The time horizons</h3>
      <p>
        SEO is a 60–90 day game once you&apos;ve done the work. Google
        re-crawls and re-ranks on its own cadence. GEO is bimodal: real-time
        search (what the LLM pulls when you ask it) responds quickly, but
        the model&apos;s stored knowledge about you only updates with
        training-data refreshes. That&apos;s why some owners see their name
        appear in ChatGPT Search answers within weeks of a GBP cleanup, but
        the model still &ldquo;believes&rdquo; an outdated fact (like a prior
        business name) for months.
      </p>

      <h2>So what do you actually do?</h2>
      <p>
        If you&apos;re starting from zero, the order matters:
      </p>
      <ol>
        <li>
          <strong>Clean the foundation.</strong> NAP consistency across 20+
          directories. Full GBP optimization. Schema markup on your site.
          This is SEO 101 and it&apos;s also GEO prerequisite work.
        </li>
        <li>
          <strong>Rewrite 3–5 key pages for extractability.</strong> Home,
          about, services, FAQ. Lead with facts. Answer questions directly.
          Cite your own credentials by source. This is where GEO diverges
          from SEO most obviously.
        </li>
        <li>
          <strong>Build your pattern-of-mention.</strong> Get into 2–3
          credible third-party venues per quarter: local blog roundups,
          chamber pages, trade association listings, podcast guest spots.
        </li>
        <li>
          <strong>Measure both.</strong> Google Search Console for SEO.
          Regular AI-visibility polling for GEO. Different dashboards,
          different cadences.
        </li>
      </ol>

      <h2>The headline</h2>
      <p>
        If one of them had to go, you&apos;d still keep SEO — Google is still
        where the majority of discovery happens, and it will be for several
        years. But the share of discovery happening via AI tools is
        growing fast enough that ignoring GEO is already a mistake, and
        the gap will widen through 2026 and 2027.
      </p>
      <p>
        The owners who win the next three years will treat the two as
        complementary. Same foundation. Different tactics on top.
      </p>
    </Article>
  );
}
