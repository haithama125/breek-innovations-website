import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "google-business-profile-mistakes";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "Google Business Profile mistakes",
    "GBP ranking factors",
    "Google My Business tips",
    "Google Business Profile optimization",
    "how to rank higher on Google Maps",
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
    "review-replies-ai-visibility",
    "local-marketing-dashboard-kpis",
    "how-chatgpt-picks-local-businesses",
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
        Half the Google Business Profiles we audit have the same five
        mistakes. None of them cost money to fix. All of them take under
        an hour each. And each one moves rank measurably — we&apos;ve seen
        single fixes shift a profile 10+ positions in the local pack
        within 30 days.
      </p>

      <h2>Mistake 1: The wrong primary category</h2>
      <p>
        Your primary category is the single biggest ranking lever on your
        profile. Google uses it as the first filter: when someone searches
        &ldquo;chiropractor near me,&rdquo; Google only considers profiles with
        chiropractor-adjacent primary categories.
      </p>
      <p>
        The mistake we see most often: a specialized business picking a
        generic category. A pediatric dentist listed as &ldquo;Dentist.&rdquo;
        A Thai restaurant listed as &ldquo;Restaurant.&rdquo; A medical spa
        listed as &ldquo;Spa.&rdquo;
      </p>
      <p>
        The fix: find the most specific category Google offers that matches
        your business. Then fill out <em>every applicable secondary
        category</em>. Google lets you have up to 10, and most profiles use
        2. A full secondary category list can double the queries you show
        up for.
      </p>
      <p>
        <strong>Quick test:</strong> search Google with your city name +
        your specialty (e.g. &ldquo;Arlington VA cosmetic dentist&rdquo;).
        Click the top 3 results in the local pack. Check their primary
        category by scrolling to the &ldquo;Suggest an edit&rdquo; link —
        Google shows the category. If yours doesn&apos;t match, that&apos;s
        your gap.
      </p>

      <h2>Mistake 2: Empty or wrong service area</h2>
      <p>
        If you&apos;re a service-area business (plumber, HVAC, cleaning
        service, mobile dog grooming), Google wants to know exactly which
        ZIP codes or cities you cover. Profiles with empty service areas
        — or service areas that just say &ldquo;United States&rdquo; — rank
        poorly for &ldquo;near me&rdquo; searches outside the profile&apos;s
        physical address.
      </p>
      <p>
        If you&apos;re a hybrid (brick-and-mortar that also does some
        on-site service), you can have both an address <em>and</em> a
        service area. Most owners don&apos;t know this and pick one.
      </p>
      <p>
        The fix: list your actual service area, ZIP by ZIP if you can,
        city by city otherwise. For most trades, 10–30 miles from your
        location is appropriate. Don&apos;t over-claim — Google penalizes
        profiles that service-area outside realistic reach.
      </p>

      <h2>Mistake 3: Zero Google Posts in the last 90 days</h2>
      <p>
        Google Posts are the single clearest activity signal on your
        profile. A profile that posts weekly outranks a profile that
        doesn&apos;t — all else equal, consistently, across every industry
        we&apos;ve tracked.
      </p>
      <p>
        Why? Two reasons. First, Google uses Post cadence as a proxy for
        &ldquo;this business is actively operating.&rdquo; Second, LLMs read
        your Posts. A well-written Post about your Thanksgiving menu or
        your new injector or your emergency hours is content the AI tools
        will cite.
      </p>
      <p>
        The fix is boring: post once a week. Doesn&apos;t have to be
        elaborate. Three sentences and a photo is enough. The cadence is
        what matters.
      </p>
      <p>
        If you can&apos;t commit to weekly, bi-weekly is better than
        monthly. Monthly is better than quarterly. Zero is a tax you&apos;re
        paying every month for free.
      </p>

      <h2>Mistake 4: Un-replied reviews — especially the good ones</h2>
      <p>
        Everyone knows you should reply to negative reviews. Few owners
        realize that replying to positive reviews matters just as much
        for rank. Google counts your reply rate as a profile-quality
        signal.
      </p>
      <p>
        More importantly for 2026: AI tools read review replies to
        understand your business voice and service pattern. A reply that
        says &ldquo;thanks so much — glad you enjoyed the scallop ceviche,
        we&apos;re running it again next weekend&rdquo; teaches an LLM you&apos;re
        a specific, active, high-quality operator. A reply that says
        &ldquo;thank you!&rdquo; teaches it nothing.
      </p>
      <p>
        The fix: reply to every review. For positive reviews, reference
        something specific in the review (the dish, the technician, the
        experience). For negative reviews, acknowledge, apologize if
        warranted, and describe what&apos;s been fixed. Aim for 90%+
        reply rate, within 48 hours.
      </p>

      <h2>Mistake 5: Unanswered Q&A on your profile</h2>
      <p>
        The Q&A section of your GBP is one of the most overlooked
        ranking signals. Google indexes questions and answers on your
        profile. So does ChatGPT.
      </p>
      <p>
        The mistake: letting customer questions sit unanswered for months
        — or worse, letting <em>other users</em> answer questions about
        your business incorrectly. We see profiles where someone has
        posted &ldquo;are they open on Christmas?&rdquo; and another random
        user has guessed &ldquo;I think so.&rdquo; That guess is now the
        answer Google displays. And ChatGPT has read it.
      </p>
      <p>
        The fix is two-part:
      </p>
      <ol>
        <li>
          Answer every existing question within 48 hours. If a wrong
          answer is up, post the correct answer and mark the wrong one as
          inappropriate (Google usually removes it).
        </li>
        <li>
          Seed your own questions. You&apos;re allowed to post questions
          yourself and answer them — Google explicitly supports this. Add
          3–5 questions with keyword-rich answers that cover the questions
          your customers ask most often (hours, parking, dietary options,
          insurance, pricing).
        </li>
      </ol>

      <h2>How fast will you see impact?</h2>
      <p>
        We see category and service-area fixes move rank in 14–21 days.
        Post cadence shows up at 30–45 days. Reply rate changes compound
        more slowly — call it 60 days. Q&A is immediate once Google
        re-indexes, usually within a week.
      </p>
      <p>
        None of this is magic. It&apos;s the same hygiene local SEO
        agencies have been teaching for a decade. The reason to actually
        do it now is that AI tools are weighing these signals too — so
        the ROI has roughly doubled compared to 2022.
      </p>
    </Article>
  );
}
