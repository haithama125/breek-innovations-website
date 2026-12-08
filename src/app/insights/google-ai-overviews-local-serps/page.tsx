import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "google-ai-overviews-local-serps";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "Google AI Overviews local SEO",
    "AI Overviews impact local search",
    "Google AI Overviews optimization",
    "SGE local business",
    "AI Overview citation",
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
    "get-cited-by-perplexity",
    "google-business-profile-mistakes",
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
        Google AI Overviews now show above the local pack on 60%+ of
        &ldquo;near me&rdquo; queries we track. For an owner-run business,
        that means the first 800 pixels of a mobile search result —
        the only pixels most searchers see — belong to an AI-generated
        paragraph. If you&apos;re not in that paragraph, you&apos;re
        invisible, even if you&apos;re #1 in the local pack below it.
      </p>
      <p>
        Here&apos;s what&apos;s actually changed, and what to do about it.
      </p>

      <h2>What&apos;s changed in 2026</h2>
      <p>
        Three concrete shifts in Google&apos;s local SERP:
      </p>
      <p>
        <strong>AI Overviews now trigger on local intent.</strong> In early
        2024 they skipped most local queries. By mid-2025 they appeared on
        roughly a third of them. In 2026 they&apos;re on 60%+ of our
        tracked queries and nearly 90% of multi-word local queries
        (&ldquo;best brunch for a group near Dupont&rdquo; vs. just
        &ldquo;brunch near me&rdquo;).
      </p>
      <p>
        <strong>The AI Overview cites 3–6 businesses by name.</strong> Not
        in a list — in prose. &ldquo;For a weekend brunch in the Dupont
        Circle area, locals recommend <em>Le Diplomate</em> for the
        French bistro atmosphere, <em>Teaism</em> for a casual
        health-leaning option, and <em>Ted&apos;s Bulletin</em> for
        all-day breakfast.&rdquo; If you&apos;re not one of those 3–6,
        you&apos;re below the fold.
      </p>
      <p>
        <strong>The local pack moved down, and sometimes off-screen on
        mobile.</strong> The old pattern (local pack at the top, ads
        maybe interleaved) is gone for AI-Overview queries. Users scroll
        past the Overview to reach the local pack — and many don&apos;t.
      </p>

      <h2>What this does to your traffic</h2>
      <p>
        If you&apos;re getting cited in the Overview: traffic stays flat
        or grows slightly. People see your name, click, and often skip
        the local pack entirely.
      </p>
      <p>
        If you&apos;re not cited but you&apos;re #1 in the pack: click
        rate drops 20–35% across the queries we&apos;ve tracked. You
        still get traffic, just less of it.
      </p>
      <p>
        If you&apos;re not cited and you&apos;re #4+ in the pack: click
        rate drops 50–70%. The Overview is scraping away the same
        search-intent users who would have clicked you.
      </p>

      <h2>How Google AI Overviews decides which businesses to name</h2>
      <p>
        Google has been evasive about the exact signals. From observed
        patterns across hundreds of audits:
      </p>
      <ul>
        <li>
          <strong>GBP strength.</strong> Businesses already ranking in
          the top 5 of the local pack are strong candidates. The
          Overview essentially re-selects from the local pack and the
          next 10, weighted by additional signals.
        </li>
        <li>
          <strong>Site content clarity.</strong> If your site has clear,
          extractable facts (hours, services, style, price range), the
          Overview can cite a specific detail. If your site is all
          generic marketing copy, it has nothing to cite and will skip
          you in favor of a competitor with usable content.
        </li>
        <li>
          <strong>Review patterns.</strong> Reviews that use specific
          descriptors (&ldquo;best croissant,&rdquo; &ldquo;dog-friendly
          patio,&rdquo; &ldquo;quiet for conversation&rdquo;) help Google
          infer what you&apos;re good for. Walls of &ldquo;great!&rdquo;
          reviews don&apos;t.
        </li>
        <li>
          <strong>Third-party mentions.</strong> Google&apos;s index has
          Washingtonian lists, local blog roundups, chamber pages. If
          you&apos;re mentioned by name in multiple credible places,
          you&apos;re a safer candidate for the Overview to cite.
        </li>
      </ul>

      <h2>What to do this quarter</h2>

      <h3>1. Audit which of your queries now trigger Overviews</h3>
      <p>
        Run your top 20 keywords on mobile Google and note which ones
        now show an AI Overview above the pack. For each one, note which
        businesses got cited. This is your competitor set — and your
        target set.
      </p>

      <h3>2. Rewrite one page for citation</h3>
      <p>
        Pick your most important service or location page. Rewrite it
        so a reader (or an LLM) can pull specific facts: what you offer,
        who it&apos;s for, what makes you different, hours, price range.
        Lead with facts. Save the brand-voice copy for lower on the page.
      </p>
      <p>
        See our full piece on <a href="/insights/get-cited-by-perplexity/">how
        to get cited by Perplexity</a> for the specific writing patterns —
        Google AI Overviews reward the same style.
      </p>

      <h3>3. Build 2–3 third-party mentions</h3>
      <p>
        Getting into a local blog roundup or a city-magazine list is the
        highest-leverage move for Overview citation. These are the
        sources Google pulls from when it wants &ldquo;locals
        recommend.&rdquo; If you&apos;re only on your own site and
        generic directories, you&apos;re invisible to that sourcing
        step.
      </p>

      <h3>4. Keep your GBP fresh</h3>
      <p>
        Weekly Posts, same-week review replies, updated photos. The
        Overview seems to weight recency: profiles that look actively
        operated get surfaced more than profiles that haven&apos;t moved
        in six months.
      </p>

      <h2>The thing nobody&apos;s saying out loud</h2>
      <p>
        AI Overviews are going to keep taking share. The pack isn&apos;t
        going anywhere — Google still shows it — but it&apos;s no longer
        the top of the funnel for local search intent. Businesses that
        only optimize for pack rank are optimizing for a shrinking slice
        of the attention pie.
      </p>
      <p>
        The owners doing well in this new world are doing one thing
        differently: they&apos;re writing their website, GBP, and reviews
        for citation, not just ranking. Same work in a lot of ways —
        just aimed at a different jury.
      </p>
    </Article>
  );
}
