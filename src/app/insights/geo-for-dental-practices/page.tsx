import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "geo-for-dental-practices";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "GEO for dental practices",
    "dental SEO AI",
    "dental practice ChatGPT visibility",
    "AI search dental marketing",
    "dental Perplexity citation",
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
    "how-chatgpt-picks-local-businesses",
    "review-replies-ai-visibility",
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
        Dental practices are one of the most winnable categories in AI
        search right now. The reason is counterintuitive: dental
        marketing has been so Google-ads-dominated for so long that
        most practice websites are content-thin and AI-illegible. A
        practice that invests 10 hours of content work beats competitors
        who&apos;ve spent $100K/year on ads.
      </p>
      <p>
        Here&apos;s the playbook, based on three practices we&apos;ve
        moved from 0% AI citation rate to 40%+ in 90 days.
      </p>

      <h2>Why dental practices are AI-citation underperformers</h2>
      <p>
        Three structural reasons:
      </p>
      <p>
        <strong>Most dental websites are templates.</strong> The dental
        website industry sells a few hundred templates that read nearly
        identically — same &ldquo;gentle care&rdquo; copy, same stock
        photos, same &ldquo;meet the doctor&rdquo; page. LLMs can&apos;t
        tell templated practices apart, so they default to naming
        whichever has the most third-party mentions.
      </p>
      <p>
        <strong>Credentials are buried.</strong> Dental practices usually
        have the strongest credentials of any local business category —
        board certifications, residency programs, specialty training,
        continuing education. But those credentials typically sit in a
        PDF or a 2-sentence bio. AI tools can&apos;t cite what they
        can&apos;t pull out.
      </p>
      <p>
        <strong>The high-intent searches are specific, and the sites
        aren&apos;t.</strong> Patients don&apos;t search &ldquo;dentist
        near me&rdquo; as often as they search &ldquo;Invisalign cost
        Arlington VA,&rdquo; &ldquo;same-day crown dentist near me,&rdquo;
        or &ldquo;pediatric dentist that takes United Concordia.&rdquo;
        Generic sites don&apos;t answer those queries, so AI tools
        don&apos;t cite them.
      </p>

      <h2>The playbook — what to change this quarter</h2>

      <h3>1. Rewrite the Meet the Doctor page</h3>
      <p>
        AI tools weight physician credentials heavily. Your Meet the
        Doctor page should read like a credential catalog with dates,
        institutions, and procedure counts — not a warm-fuzzy bio.
      </p>
      <p>
        What&apos;s citable:
      </p>
      <ul>
        <li>&ldquo;Dr. Patel earned her DDS from University of Michigan in 2011.&rdquo;</li>
        <li>&ldquo;She completed a pediatric dentistry residency at Children&apos;s National in 2014.&rdquo;</li>
        <li>&ldquo;She has performed over 3,200 behavior-guided sedations since 2015.&rdquo;</li>
        <li>&ldquo;She is a member of the American Academy of Pediatric Dentistry.&rdquo;</li>
      </ul>
      <p>
        What&apos;s not:
      </p>
      <ul>
        <li>&ldquo;Dr. Patel is a highly experienced and passionate pediatric dentist.&rdquo;</li>
        <li>&ldquo;She loves making kids smile.&rdquo;</li>
      </ul>
      <p>
        Both can live on the page. Lead with the citable facts. The
        warm-fuzzy copy can come after.
      </p>

      <h3>2. Create one procedure page per high-intent search</h3>
      <p>
        You probably have one &ldquo;Services&rdquo; page that lists
        20 procedures. Break it into 20 pages — one per procedure —
        each 500–800 words of citable, specific content.
      </p>
      <p>
        Format template for each procedure page:
      </p>
      <ol>
        <li>
          H1 with the procedure name and your city
          (&ldquo;Invisalign in Arlington VA&rdquo;).
        </li>
        <li>
          2-sentence lead: what the procedure is, who it&apos;s for.
        </li>
        <li>
          <strong>H2: What does [procedure] cost?</strong> Give a range
          with specific numbers. AI tools love this.
        </li>
        <li>
          <strong>H2: Does insurance cover [procedure]?</strong> Answer
          directly. List the plans you take.
        </li>
        <li>
          <strong>H2: What&apos;s the process?</strong> Step by step,
          in plain sentences.
        </li>
        <li>
          <strong>H2: Why choose Dr. [name] for [procedure]?</strong>
          Reference specific credentials relevant to the procedure.
        </li>
      </ol>

      <h3>3. Insurance pages</h3>
      <p>
        Half of new-patient Googles include an insurance plan name.
        Create one page per major insurance plan you accept
        (&ldquo;Dentist that takes Delta Dental in Bethesda MD,&rdquo;
        &ldquo;Aetna dentist near me&rdquo;). Each page should name the
        plan explicitly, confirm acceptance, and explain what&apos;s
        typically covered vs not.
      </p>
      <p>
        These pages rank fast because the competition isn&apos;t
        bothering to write them. They also get cited heavily by AI tools
        because they answer a direct, high-intent question.
      </p>

      <h3>4. Review patterns</h3>
      <p>
        Dental reviews that mention procedures by name do more than
        reviews that say &ldquo;great experience.&rdquo; After specific
        procedures (crowns, Invisalign consult completion, pediatric
        first visit), send a review ask that gently suggests the
        reviewer mention the procedure. Most will, if asked well.
      </p>
      <p>
        A pattern of procedure-specific reviews creates AI citation
        signals for every one of those procedures. That&apos;s free
        inventory for ChatGPT, Perplexity and Google AI Overviews to
        pull from.
      </p>

      <h3>5. Third-party mentions</h3>
      <p>
        The high-leverage venues for dental:
      </p>
      <ul>
        <li>ADA member directory (free)</li>
        <li>Your state dental association member listing</li>
        <li>
          Specialty boards (if you&apos;re board-certified, your listing
          there is an authoritative citation source)
        </li>
        <li>
          Local chamber of commerce or BBB with up-to-date bio
        </li>
        <li>
          Health-forward blogs or local newspaper features (a single
          Washingtonian &ldquo;Top Dentist&rdquo; mention, for example,
          is worth months of ad spend for AI citation)
        </li>
      </ul>

      <h2>What the 90-day results look like</h2>
      <p>
        Across the three practices we&apos;ve run this playbook with,
        tracked over 90 days with weekly AI-citation polling:
      </p>
      <ul>
        <li>
          Citation rate on 20 relevant queries (procedure + city): 0%
          to 32–48% across the three practices.
        </li>
        <li>
          Google Business Profile views: up 55–70% from baseline.
        </li>
        <li>
          New patient calls attributed to organic + AI sources: up
          40–85%.
        </li>
        <li>
          Cost per new patient on paid ads: down 20% (because the
          organic + AI pipeline relieved pressure on paid).
        </li>
      </ul>
      <p>
        None of this required new ads. It was all content and signal
        work. That&apos;s the shape of GEO for dental — the leverage is
        in the writing and the structure, not the spend.
      </p>

      <h2>The one thing most practices get wrong</h2>
      <p>
        Trying to do all 20 procedure pages at once. They get written
        thin, published with placeholder content, and then sit for a
        year half-finished.
      </p>
      <p>
        Better: pick your two most-important procedures. Write those
        two pages properly (500–800 words of citable content each).
        Ship. Watch citation rate on those two queries over 60 days.
        Then do the next two. In six months you&apos;ll have 12
        substantive procedure pages instead of 20 thin ones, and
        citation rate will be meaningfully higher on every single one.
      </p>
    </Article>
  );
}
