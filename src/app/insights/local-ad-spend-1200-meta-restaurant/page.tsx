import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { INSIGHTS } from "@/lib/insights";

const SITE_URL = "https://breek-innovations.com";
const SLUG = "local-ad-spend-1200-meta-restaurant";
const PAGE_URL = `${SITE_URL}/insights/${SLUG}/`;
const post = INSIGHTS.find((p) => p.slug === SLUG)!;

export const metadata: Metadata = {
  title: `${post.title} | Breek Insights`,
  description: post.dek,
  keywords: [
    "restaurant Meta ads budget",
    "Instagram ads for restaurants",
    "restaurant marketing budget",
    "Facebook ads restaurant",
    "local restaurant ad spend",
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
    "local-marketing-dashboard-kpis",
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
        A $1,200 monthly Meta budget is right in the middle of the
        range for owner-run restaurants — enough to run two or three
        serious campaigns, not enough to waste. Here&apos;s what a real
        $1,200 month looks like for a 90-seat independent restaurant in
        an urban neighborhood, down to the line item.
      </p>
      <p>
        All numbers below are from a real client (anonymized), December
        2025. Your mileage will vary with city, cuisine, and time of
        year, but the shape is representative.
      </p>

      <h2>The split</h2>
      <p>
        <strong>$600 — Reservation-driver campaign (weekend dinner)</strong><br />
        Objective: reservations. Creative: 3 short Reels, each
        featuring a specific dish with the price visible and the
        booking link in the first comment and a button-style CTA. Audience:
        neighborhood radius plus one lookalike seed (past OpenTable
        guests).
      </p>
      <p>
        <strong>$300 — Happy-hour traffic campaign</strong><br />
        Objective: foot traffic + call clicks. Creative: single
        carousel showing happy-hour food + drink specials with prices.
        Audience: 3-mile radius, weekday after-work time window
        (Monday–Thursday, 3pm–6pm delivery).
      </p>
      <p>
        <strong>$200 — Retargeting</strong><br />
        Objective: reservations. Audience: anyone who&apos;d engaged
        with the restaurant&apos;s organic posts in the last 60 days
        (likes, shares, comments, Reel plays past 50%) plus website
        visitors in the last 30. Creative: a &ldquo;come back for
        dessert&rdquo; angle (menu specials, photo-heavy).
      </p>
      <p>
        <strong>$100 — Testing budget</strong><br />
        One new creative or audience per month, $25/week. If a test
        beats baseline at the 2-week mark, it gets rolled into the
        appropriate campaign. If not, it dies.
      </p>

      <h2>The numbers we hit</h2>
      <ul>
        <li><strong>Reach:</strong> ~82,000 people in the neighborhood</li>
        <li><strong>Clicks:</strong> 1,840 to the reservation page</li>
        <li><strong>Attributed reservations:</strong> 118 covers</li>
        <li><strong>Attributed phone calls:</strong> 43 (23 booked, 20 were questions)</li>
        <li><strong>Cost per booked cover:</strong> $8.51</li>
        <li><strong>Average check (dinner) × covers:</strong> $67 × 118 = $7,906</li>
        <li><strong>Revenue per ad dollar:</strong> $6.59</li>
      </ul>

      <h2>Where the $1,200 went wrong (and we fixed it)</h2>
      <p>
        Month 1 of this campaign structure didn&apos;t hit these numbers.
        Cost per cover was $17 — close to breakeven on margin. Three
        changes got it to $8.51:
      </p>
      <ol>
        <li>
          <strong>We cut the top-of-funnel awareness budget.</strong>
          Originally $300 was going to brand-awareness Reels aimed at
          anyone in the city. It generated reach but near-zero
          bookings. We killed it and moved that $300 to the
          reservation-driver campaign.
        </li>
        <li>
          <strong>We tightened the audience.</strong> The neighborhood
          radius was initially 7 miles. We dropped it to 3 miles plus
          commuter-corridor ZIPs. Lower reach, 2x conversion.
        </li>
        <li>
          <strong>We started showing prices in the creative.</strong>
          Dishes with prices visible (&ldquo;$18 duck confit&rdquo;)
          outperformed dishes without, by a factor of ~1.6x. Nobody
          wants to click to find out it&apos;s $42.
        </li>
      </ol>

      <h2>What&apos;s not in the $1,200</h2>
      <p>
        A $1,200 Meta budget alone doesn&apos;t cover:
      </p>
      <ul>
        <li>Agency or in-house management time</li>
        <li>Content creation (shoots, editing, copywriting)</li>
        <li>Landing page / reservation platform setup</li>
        <li>Google / Search / Local Services Ads budget</li>
        <li>Review management or GBP work</li>
      </ul>
      <p>
        For this client, the full monthly marketing cost was $1,200 in
        Meta spend + $1,200/mo to us (Growth plan). Total $2,400/mo for
        $7,906 in attributed reservation revenue, plus an unknown but
        non-trivial amount of organic lift (walk-ins, referrals from
        the ads audience) and brand compounding.
      </p>

      <h2>Benchmarks to compare yourself to</h2>
      <p>
        If you&apos;re running $1,200 on Meta for an independent
        restaurant, these are rough benchmarks (urban-neighborhood,
        single-location):
      </p>
      <ul>
        <li>
          <strong>Good:</strong> cost per booked cover under $10,
          revenue per ad dollar above $5.
        </li>
        <li>
          <strong>Working:</strong> cost per booked cover $10–$20,
          revenue per ad dollar $3–$5.
        </li>
        <li>
          <strong>Bleeding:</strong> cost per booked cover above $20,
          revenue per ad dollar under $3. Pause and diagnose before
          spending another dollar.
        </li>
      </ul>

      <h2>If you&apos;ve been running Meta for a while and it doesn&apos;t work</h2>
      <p>
        Nine times out of ten, the problem is one of these three:
      </p>
      <ol>
        <li>
          <strong>Wrong objective.</strong> If your campaign objective
          is &ldquo;engagement&rdquo; or &ldquo;reach,&rdquo; Meta will
          optimize for likes and impressions, not bookings. Switch to a
          conversion objective and connect your reservation platform as
          the conversion event.
        </li>
        <li>
          <strong>Audience too broad.</strong> If you&apos;re targeting
          &ldquo;all of DC&rdquo; or &ldquo;all of Northern Virginia,&rdquo;
          you&apos;re paying to show your ad to people who&apos;ll never
          visit. Narrow to 3-mile radius plus commuter corridors.
        </li>
        <li>
          <strong>Generic creative.</strong> A beautiful plate shot with
          no price, no time, no neighborhood reference, and no reason to
          act <em>today</em> converts poorly. Specific creative beats
          beautiful creative, every time.
        </li>
      </ol>
      <p>
        $1,200/month is enough for Meta to work hard for a restaurant.
        It&apos;s not a lot of money to waste, so the campaign structure
        and the creative have to earn their spend. Done right, it&apos;s
        one of the best-returning marketing lines on the P&L.
      </p>
    </Article>
  );
}
