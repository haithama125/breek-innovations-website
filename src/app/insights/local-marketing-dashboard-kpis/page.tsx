import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "local-marketing-dashboard-kpis";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "local marketing dashboard",
    "small business marketing KPIs",
    "marketing dashboard metrics",
    "local SEO reporting",
    "marketing ROI tracking small business",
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
    "local-ad-spend-1200-meta-restaurant",
    "google-business-profile-mistakes",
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
        Most local marketing dashboards are impression theater. Big
        numbers, pretty charts, zero connection to revenue. They&apos;re
        useful for agencies defending retainers and useless for owners
        making decisions.
      </p>
      <p>
        Here are the six metrics a real local marketing dashboard tracks
        — and the three you should stop looking at.
      </p>

      <h2>The six that matter</h2>

      <h3>1. Phone calls and bookings by source</h3>
      <p>
        The single most important question a local business dashboard
        answers: <em>where did that customer come from?</em> If a new
        patient called yesterday, you need to know whether it was Google
        Search, Google Maps, an Instagram ad, a Reel, a review reply, or
        a referral.
      </p>
      <p>
        This requires call tracking with dynamic number insertion (DNI)
        for digital channels, plus post-call tagging for phone-first
        businesses. Most owners skip DNI and then wonder why their
        &ldquo;attribution&rdquo; is guessing.
      </p>

      <h3>2. Cost per booked job (or booked table, or booked appointment)</h3>
      <p>
        Not cost per click. Not cost per lead. <em>Cost per booking.</em>
      </p>
      <p>
        A $4 click that never calls is worthless. A $40 click that books
        a $3,000 job is excellent. The dashboard&apos;s job is to show
        you cost per booking — ideally weighted by booking value, so a
        $200 service call doesn&apos;t get credit as if it were a
        remodel.
      </p>

      <h3>3. Google Business Profile insights, filtered</h3>
      <p>
        Views, calls, direction requests, website clicks — but filtered
        two ways: by query (what did people search to find you?) and by
        action (what did they do after they found you?).
      </p>
      <p>
        A profile with 5,000 views and 20 calls is a positioning problem.
        A profile with 500 views and 50 calls is a profile working hard
        for its traffic. The dashboard has to show both, or you&apos;ll
        chase the wrong metric.
      </p>

      <h3>4. AI visibility score</h3>
      <p>
        New in the last 18 months, but no serious dashboard can ignore
        it. The percentage of &ldquo;best X near me&rdquo; queries across
        ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews that
        name your business.
      </p>
      <p>
        This requires systematic polling — asking each model your 20–30
        most-relevant queries on a regular cadence, parsing the
        responses, and tracking citation rate over time. Think of it as
        Google Search Console for LLMs. No native tool exists yet, so
        either you or your agency has to build or buy the tracking.
      </p>

      <h3>5. Review velocity and sentiment trajectory</h3>
      <p>
        Not just &ldquo;how many reviews do we have.&rdquo; How many
        this month vs last month, average rating of recent reviews vs
        historical average, and whether sentiment trajectory is heading
        the right direction.
      </p>
      <p>
        A business losing 0.1 stars per quarter has a problem that an
        ad campaign cannot fix. A business adding 15 new reviews per
        month with a steady 4.8 has compounding momentum that shows up
        in every other metric.
      </p>

      <h3>6. Repeat vs new customer ratio by channel</h3>
      <p>
        Instagram-sourced customers often have different repeat rates
        than Google-sourced customers. Ad-sourced customers often repeat
        less than referral-sourced ones. Without this view, you&apos;ll
        under-invest in high-LTV channels and over-invest in
        high-volume-low-LTV ones.
      </p>
      <p>
        For restaurants and med spas especially, this metric
        single-handedly justifies the dashboard. It tells you where to
        spend the <em>next</em> dollar, not where you spent the last one.
      </p>

      <h2>The three to stop looking at</h2>

      <h3>Impressions and reach</h3>
      <p>
        Impressions measure how many times something was shown. They
        don&apos;t measure anything you can act on. &ldquo;Our reach grew
        40%&rdquo; is the marketing version of &ldquo;I walked past a lot of
        people today.&rdquo;
      </p>

      <h3>Website sessions in isolation</h3>
      <p>
        Sessions tell you that people showed up. They don&apos;t tell you
        whether those people called, booked, or filled out a form. GA4
        reports ending in &ldquo;sessions were up 25%&rdquo; are the
        enemy of good decisions.
      </p>

      <h3>Follower count</h3>
      <p>
        Instagram follower count is the single most-reported and
        least-actionable number in local marketing. Followers do not
        pay rent. Customers do. The only version of &ldquo;followers&rdquo;
        that matters is &ldquo;new followers who turned into customers,&rdquo;
        and that&apos;s a cohort metric, not a growth metric.
      </p>

      <h2>What a usable dashboard actually looks like</h2>
      <p>
        One screen. Top-left: calls and bookings this week, with
        trendlines against the previous 4 weeks. Top-right: spend this
        week, broken down by channel. Middle: cost per booking by
        channel, visible side-by-side. Bottom-left: GBP insights and AI
        visibility. Bottom-right: reviews and sentiment trajectory.
      </p>
      <p>
        If an owner can&apos;t open their dashboard on a phone and make
        one correct budget decision in under 60 seconds, the dashboard
        is failing. Most &ldquo;marketing dashboards&rdquo; from agencies
        are 15 pages of screenshots from GA4 and Meta Ads Manager, which
        is not a dashboard. It&apos;s a book.
      </p>

      <h2>The practical test</h2>
      <p>
        Pull up your current marketing dashboard right now. Can you
        answer these three questions in 30 seconds?
      </p>
      <ol>
        <li>What is my cost per booked customer this month, by channel?</li>
        <li>
          What&apos;s my AI visibility score, and is it higher or lower
          than last month?
        </li>
        <li>
          Which channel brings customers with the highest repeat rate?
        </li>
      </ol>
      <p>
        If the answer to any of these is &ldquo;I&apos;d have to pull
        something,&rdquo; your dashboard is failing. Either rebuild it,
        or get one that does the job.
      </p>
    </Article>
  );
}
