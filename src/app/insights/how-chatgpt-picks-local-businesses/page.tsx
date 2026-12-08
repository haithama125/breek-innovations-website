import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "how-chatgpt-picks-local-businesses";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "how does ChatGPT recommend businesses",
    "ChatGPT local search",
    "ChatGPT SEO",
    "how to show up in ChatGPT",
    "AI search ranking factors",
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
    "geo-vs-seo",
    "get-cited-by-perplexity",
    "state-of-ai-search-local-business-2026",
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
        If you ask ChatGPT &ldquo;best coffee shop near Dupont Circle,&rdquo;
        you&apos;ll get 3–5 names, each with a short justification. The names
        are confident. The justifications sound informed. But if you&apos;re
        the fourth best coffee shop in Dupont Circle, you&apos;re not on the
        list — and nothing on your Google Business Profile tells you why.
      </p>
      <p>
        There is a logic. It&apos;s not Google&apos;s logic, and it&apos;s not
        the logic of whatever LLM blog post was trending last week. After
        running the free AI visibility report on 400+ owner-run businesses,
        here&apos;s the actual pattern.
      </p>

      <h2>ChatGPT is not searching the web the way you think</h2>
      <p>
        First, the misconception. ChatGPT with web search enabled does not
        re-rank Google&apos;s SERP. It issues a handful of queries to its
        internal web tool (which uses Bing under the hood, plus a few other
        sources) and pulls back summaries. Then it decides what to say based
        on what&apos;s in those summaries — and crucially, what it already
        &ldquo;knows&rdquo; about the entities named in them.
      </p>
      <p>
        That second part is where most owners lose. ChatGPT&apos;s training
        data includes a rolling snapshot of web content. If your business
        barely existed in that snapshot — thin website, no third-party
        coverage, generic GBP — ChatGPT has no stored context about you. Even
        if your name appears in the real-time search results, the model has
        nothing to anchor the recommendation on. So it skips you and names
        the competitor it <em>does</em> have context on.
      </p>

      <h2>The four signals ChatGPT actually weights</h2>

      <h3>1. Entity recognition in training data</h3>
      <p>
        ChatGPT needs to know you&apos;re a real, specific entity — not just
        a string of words. The way it learns this is by seeing your business
        name mentioned in multiple independent, authoritative contexts: news
        articles, industry directories, chamber of commerce pages, Yelp
        reviews, trade association member lists, and (if you&apos;re lucky)
        Wikipedia mentions.
      </p>
      <p>
        If your business only shows up on your own website plus a handful of
        thin directory listings, the model treats you as an ambiguous
        string. It won&apos;t confidently recommend an ambiguous string over
        a well-recognized entity.
      </p>

      <h3>2. Pattern-of-mention in reviews and third-party content</h3>
      <p>
        The second signal is <em>how</em> you&apos;re talked about. ChatGPT
        has read thousands of reviews, local blog posts, and
        &ldquo;best of&rdquo; lists. The patterns in that content become its
        internal priors. If reviewers consistently mention your business in
        the same breath as &ldquo;the best espresso in Dupont,&rdquo; that
        pattern gets encoded. If reviewers mention you alongside &ldquo;rude
        staff&rdquo; or &ldquo;long wait,&rdquo; so does that.
      </p>
      <p>
        This is why generic reviews don&apos;t help. A wall of &ldquo;great
        place!&rdquo; teaches ChatGPT nothing. A single review that says
        &ldquo;hands down the best cortado in Shaw — the baristas remember
        your name by visit two&rdquo; teaches it a lot.
      </p>

      <h3>3. Structured facts the model can cite</h3>
      <p>
        When ChatGPT recommends you, it wants to say something specific —
        your hours, your signature dish, your years in business, your
        location, your price range. If those facts are hard to find or
        inconsistent across your website, GBP and directories, the model
        hedges or omits you.
      </p>
      <p>
        We see this constantly in audits: a restaurant has three different
        addresses across Google, Yelp, and its own footer. ChatGPT reads
        all three, can&apos;t resolve the conflict, and quietly deprioritizes
        the business. The fix is boring — pick one canonical NAP and sync
        it everywhere — but it moves AI visibility more than almost
        anything else you can do.
      </p>

      <h3>4. Freshness and recency of signals</h3>
      <p>
        ChatGPT weights recent signals more heavily than old ones for local
        queries. A shop with 50 reviews all from 2021 looks dead compared to
        one with 30 reviews with the most recent three from this month. The
        model doesn&apos;t say &ldquo;this one is dead,&rdquo; but it
        recommends the active one.
      </p>

      <h2>What this means for owner-run businesses</h2>
      <p>
        Three things, in order of leverage:
      </p>
      <ol>
        <li>
          <strong>Clean your entity footprint.</strong> Same name, same
          address, same phone, same categories across GBP, your site, Yelp,
          and 10+ industry-specific directories. This is the
          cheapest-highest-leverage move for AI visibility, and it&apos;s
          what most owners skip.
        </li>
        <li>
          <strong>Write (or ask customers to write) reviews with
          specificity.</strong> &ldquo;Great!&rdquo; teaches an LLM nothing.
          Specific detail (dish names, procedure names, neighborhood
          references, &ldquo;second-time visitor&rdquo; language) teaches it
          a lot. One detailed review beats five generic ones.
        </li>
        <li>
          <strong>Get mentioned somewhere credible.</strong> A local blog
          round-up. A chamber of commerce member page. A guest post. A press
          release that actually gets picked up. One or two of these per
          quarter changes how LLMs see you.
        </li>
      </ol>

      <h2>How to tell if it&apos;s working</h2>
      <p>
        Ask ChatGPT, Perplexity, Claude and Gemini the same question a
        customer would ask: &ldquo;best X near Y.&rdquo; Do it every two
        weeks. If your name starts appearing — even in position 5 at first —
        the signals are compounding. If it doesn&apos;t appear after 90
        days of the three fixes above, your entity footprint is still too
        thin. Keep adding independent, credible mentions until it does.
      </p>
      <p>
        AI search is, mechanically, a game of accumulating independent
        signals. That&apos;s the same game local SEO has always been — just
        with a different jury.
      </p>
    </Article>
  );
}
