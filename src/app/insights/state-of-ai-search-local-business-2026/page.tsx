import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "state-of-ai-search-local-business-2026";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "state of AI search",
    "AI search local business report",
    "GEO 2026",
    "AI citation rate local business",
    "ChatGPT Perplexity local search data",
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
    "geo-vs-seo",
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
        This is our end-of-2026 state-of-the-industry piece. We&apos;ve
        been running systematic AI-visibility polling across 400+
        owner-run local businesses over the last year, and the data
        is now stable enough to draw some real conclusions about what
        &ldquo;AI search&rdquo; means for a local business today.
      </p>
      <p>
        Short version: it&apos;s already a meaningful share of
        discovery, growing fast, and winnable with discipline.
      </p>

      <h2>The five tools, by current influence</h2>
      <p>
        We poll the same five AI surfaces every two weeks: ChatGPT
        (with web search), Perplexity, Claude (with web search),
        Gemini, and Google AI Overviews. Ranked by rough influence on
        local discovery today, from highest to lowest:
      </p>
      <ol>
        <li>
          <strong>Google AI Overviews.</strong> Shows above the local
          pack on 60%+ of &ldquo;near me&rdquo; queries. By volume alone,
          this is the biggest AI-driven change to local search since the
          local pack itself. Easy to under-invest in because &ldquo;it&apos;s
          still Google.&rdquo; Don&apos;t.
        </li>
        <li>
          <strong>ChatGPT.</strong> Largest user base of any AI tool by
          a wide margin. Our survey of local-business customers shows
          ~30% have asked ChatGPT for a recommendation about a local
          service in the last 6 months. Highest intent — people who ask
          an LLM for a local recommendation are closer to booking than
          people typing a Google query.
        </li>
        <li>
          <strong>Perplexity.</strong> Smaller user base but
          disproportionately influential because its inline citations
          make it the training ground for everyone else. Also the tool
          most used by professionals (which matters for B2B services and
          premium categories).
        </li>
        <li>
          <strong>Gemini.</strong> Rising fast due to Google&apos;s
          distribution advantages (Pixel, Android, Workspace). Behavior
          more similar to AI Overviews than to ChatGPT — same signals
          tend to help both.
        </li>
        <li>
          <strong>Claude.</strong> Smallest for local queries. Heavier
          usage in professional/technical contexts. Worth tracking
          because trajectory has been strong.
        </li>
      </ol>

      <h2>The headline numbers</h2>
      <p>
        From our ongoing panel of 400+ businesses across 14 categories:
      </p>
      <ul>
        <li>
          <strong>Median AI citation rate for an unoptimized local
          business:</strong> 7% (across the five tools, averaged, on
          20 category-relevant queries).
        </li>
        <li>
          <strong>Median AI citation rate after 90 days of GEO
          work:</strong> 38%.
        </li>
        <li>
          <strong>Top-quartile businesses after 90 days:</strong> 55–70%
          citation rate. These are businesses that nailed entity
          footprint, content rewrites, and third-party mentions in the
          same quarter.
        </li>
        <li>
          <strong>Correlation between AI citation rate and
          new-customer acquisition:</strong> moderate and growing.
          Causality is hard to isolate (most businesses doing GEO also
          improve GBP and other signals), but the direction is clear.
        </li>
      </ul>

      <h2>What changed in 2026</h2>
      <p>
        Three concrete shifts since our Q4 2025 data:
      </p>
      <p>
        <strong>AI Overviews reached critical mass.</strong> The jump
        from 30% query coverage to 60% happened in the first half of
        2026. Mobile-first local search is now AI-mediated by default.
      </p>
      <p>
        <strong>ChatGPT&apos;s web-search behavior matured.</strong>
        Earlier in the year ChatGPT would hallucinate local business
        details frequently. By mid-2026 the hallucination rate on
        specific queries dropped sharply as OpenAI improved the
        retrieval layer and cite-source behavior. ChatGPT is now a
        more reliable recommender than it was 12 months ago.
      </p>
      <p>
        <strong>Perplexity added a local vertical.</strong> Mid-2026
        Perplexity rolled out local-business cards with map snippets,
        reviews, and direct-call buttons. Citation inside Perplexity
        is now a clickable path to the business, not just a mention in
        prose.
      </p>

      <h2>What&apos;s coming in 2027 (educated guesses)</h2>
      <p>
        We don&apos;t know, but based on pattern-matching:
      </p>
      <ul>
        <li>
          Apple Intelligence will roll out a comparable local-search
          surface in iOS. Early signals suggest it will pull from
          Google Business Profile + Apple Maps + Yelp. Clean profiles
          on all three win.
        </li>
        <li>
          ChatGPT will add a native business profile feature where
          owners can submit canonical facts. This will significantly
          reduce the hallucination risk and change who gets cited.
        </li>
        <li>
          Ad units inside AI responses will roll out broadly. Google
          has been experimenting. ChatGPT has publicly stated they will.
          The organic citation game won&apos;t go away, but it will
          start sharing the top-of-answer real estate with paid
          placements.
        </li>
      </ul>

      <h2>The practical posture for the next 12 months</h2>
      <p>
        If you&apos;re an owner-run local business, here&apos;s the
        reasonable prioritization:
      </p>
      <ol>
        <li>
          <strong>Clean your entity footprint.</strong> NAP consistent
          across 20+ venues, including Yelp, Apple Maps, Bing Places,
          your industry&apos;s top 2–3 directories, chamber of commerce.
          This is still the single biggest lever.
        </li>
        <li>
          <strong>Rewrite 3–5 key pages for extractability.</strong>
          About, services, top procedures or dishes, FAQ, pricing. See
          our <a href="/insights/geo-vs-seo/">GEO vs SEO essay</a> for the
          specific patterns.
        </li>
        <li>
          <strong>Build a review-reply habit.</strong> 90%+ reply rate,
          specific replies that name details. See our <a href="/insights/review-replies-ai-visibility/">
          essay on review replies</a>.
        </li>
        <li>
          <strong>Get into 2–3 third-party venues per quarter.</strong>
          Local blog roundups, chamber pages, trade directories,
          professional associations. Each one is an independent AI
          citation signal.
        </li>
        <li>
          <strong>Measure.</strong> Poll AI tools every two weeks on
          your top 20 queries. Watch citation rate trend. Adjust based
          on what&apos;s actually moving, not on what the latest blog
          post claims.
        </li>
      </ol>

      <h2>The thing we got wrong in 2025</h2>
      <p>
        Honest retrospective: we — along with most agencies — over-indexed
        on ChatGPT in 2025 at the expense of AI Overviews. ChatGPT is
        strategically important, but by volume Google AI Overviews now
        touch more local searches every day. Clients who spent all of
        2025 chasing ChatGPT citation while ignoring Overview citation
        ended up with a lopsided presence.
      </p>
      <p>
        In 2026 and 2027, the winning strategy is parallel. The signals
        overlap enough that good GEO work pays off across all five
        tools — but the measurement cadence has to include all five, not
        just the one you&apos;re most familiar with.
      </p>

      <h2>Closing</h2>
      <p>
        AI search is no longer theoretical for local businesses.
        It&apos;s not even early-adopter territory anymore. Most of your
        customers have used at least one AI tool to ask about a local
        service in the last six months. Some of them will ask about
        <em> you</em> this week. The question is whether the tool knows
        enough about you to name you.
      </p>
      <p>
        That&apos;s not a 2027 problem. It&apos;s a 2026 problem that a
        lot of owners are still treating like a 2027 problem. The
        advantage is available to whoever does the work first.
      </p>
    </Article>
  );
}
