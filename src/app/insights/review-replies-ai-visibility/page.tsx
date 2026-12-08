import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "review-replies-ai-visibility";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "review replies SEO",
    "review response AI visibility",
    "Google review replies ranking",
    "review management small business",
    "reply to Google reviews",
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
    "google-business-profile-mistakes",
    "how-chatgpt-picks-local-businesses",
    "local-marketing-dashboard-kpis",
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
        Most local marketing advice treats review replies as a courtesy
        — something you do if you have time. The data (and the way AI
        tools now read review text) says that&apos;s wrong. Replies
        matter more than count for both Google rank and AI citation, and
        it&apos;s not even close.
      </p>

      <h2>The old math: replies as a courtesy</h2>
      <p>
        For a decade, the standard advice was: get reviews, reply to the
        negative ones to protect your reputation, ignore the positive
        ones because they&apos;re already working for you. That advice
        made sense in a world where Google weighted review count more
        than any other local signal.
      </p>
      <p>
        That world ended around 2022. Google began weighing reply rate
        as an independent signal. Businesses with 50 reviews and 90%
        reply rate started outranking businesses with 150 reviews and
        20% reply rate — same category, same neighborhood, controlling
        for other factors. The exact weight is unknown, but the pattern
        is consistent enough across audits to call it real.
      </p>

      <h2>The new math: replies as a training signal</h2>
      <p>
        AI tools made the shift sharper. When Perplexity, ChatGPT or
        Google AI Overviews are asked about a local business, they
        don&apos;t just count your reviews. They read the text of your
        reviews <em>and your replies</em>, and they infer things like:
      </p>
      <ul>
        <li>
          <strong>Does this business care?</strong> A pattern of
          thoughtful, specific replies signals an actively-operated
          business. A pattern of &ldquo;thanks!&rdquo; or no replies
          signals the opposite.
        </li>
        <li>
          <strong>What is this business actually good at?</strong> A
          reply that says &ldquo;glad you enjoyed the duck confit — our
          chef sources from a local farm in Virginia&rdquo; teaches the
          AI something specific. The AI will cite that specificity.
        </li>
        <li>
          <strong>How does this business handle problems?</strong> A
          thoughtful response to a 2-star review teaches the AI that
          this is a business that corrects course. That nuance makes
          it into recommendations.
        </li>
      </ul>

      <h2>What a good reply looks like</h2>

      <h3>For a positive review</h3>
      <p>
        Three ingredients:
      </p>
      <ol>
        <li>Name the specific thing the reviewer praised.</li>
        <li>Add context only the business could add.</li>
        <li>Invite them back without being sales-y.</li>
      </ol>
      <p>
        Example (dental): &ldquo;Thanks so much, Alex — glad the
        same-day crown fit so well. We just started using the new scanner
        in October and it&apos;s cut the appointment time by about
        half. See you at your cleaning next spring.&rdquo;
      </p>
      <p>
        Three details an LLM can cite: same-day crown, new scanner since
        October, half the appointment time. That reply works for Alex,
        for Google, and for every ChatGPT query about &ldquo;fast same-day
        dental crown near me.&rdquo;
      </p>

      <h3>For a negative review</h3>
      <p>
        Four ingredients:
      </p>
      <ol>
        <li>Acknowledge specifically what went wrong.</li>
        <li>Apologize if an apology is warranted.</li>
        <li>State what&apos;s been done or changed.</li>
        <li>
          Invite the person to reach out directly (don&apos;t ask them to
          take down the review).
        </li>
      </ol>
      <p>
        Example (restaurant): &ldquo;Mark — you&apos;re right, our
        Tuesday service was slow that evening. We were understaffed
        following a last-minute callout and should have adjusted the
        kitchen pace instead of trying to push through. We&apos;ve
        changed the Tuesday staffing pattern and I&apos;d love to have
        you back as our guest. Email me directly at
        chef@xyz.com.&rdquo;
      </p>
      <p>
        That reply doesn&apos;t undo the review. It does, over time, make
        the <em>whole profile</em> read as a thoughtful operator. Future
        readers (and future AI tools) weight that higher.
      </p>

      <h2>The practical cadence</h2>
      <p>
        Owners we work with aim for:
      </p>
      <ul>
        <li>90%+ reply rate within 48 hours</li>
        <li>Every reply names a specific detail from the review</li>
        <li>Average reply length: 2–4 sentences, not one, not ten</li>
      </ul>
      <p>
        At most volumes this is 10–15 minutes a week. For higher-volume
        businesses (restaurants doing 100+ reviews a month), reply time
        can hit 2–3 hours a week — still cheaper than almost any paid
        acquisition channel.
      </p>

      <h2>Should you automate replies with AI?</h2>
      <p>
        Short answer: cautiously. The tools can write a credible generic
        reply, but they can&apos;t add the business-specific context
        that makes a reply valuable to AI tools and future customers.
      </p>
      <p>
        The pattern that works: use an LLM to <em>draft</em> the reply,
        including a prompt to insert a business-specific fact. Then have
        a human (owner, manager, agency) edit in one real detail before
        posting. This cuts reply time 70% without losing the specificity
        that makes replies matter.
      </p>

      <h2>Why this beats farming for new reviews</h2>
      <p>
        Most owners who want to improve their local rank focus on review
        <em>acquisition</em> — campaigns, emails, QR codes at the table.
        That&apos;s not wrong. But it&apos;s harder and more expensive
        than replying well to the reviews you already have.
      </p>
      <p>
        A 50-review profile with 90% thoughtful reply rate outranks a
        150-review profile with 20% reply rate in our data, consistently.
        Replies are the cheapest, most underused lever in local
        marketing. If your profile has unreplied reviews from last year,
        start there. Everything else can wait.
      </p>
    </Article>
  );
}
