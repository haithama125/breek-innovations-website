import type { Metadata } from "next";
import {
  Article,
  relatedArticle,
  relatedService,
  type ArticleRelated,
} from "@/components/Article";
import { getInsight, insightMetadata } from "@/lib/insights";

const post = getInsight("local-ad-spend-1200-meta-restaurant");

export const metadata: Metadata = insightMetadata(post, [
  "Instagram ads for restaurants",
  "Facebook ads for restaurants",
  "restaurant ad budget",
  "restaurant ad spend",
  "paid social for restaurants",
]);

const related: ArticleRelated[] = [
  relatedArticle("local-marketing-dashboard-kpis"),
  relatedService("paid-social"),
  {
    label: "For restaurants",
    title: "Restaurant social media marketing in Washington, DC",
    href: "/restaurant-marketing-washington-dc/",
    blurb:
      "How we film, post and run ads for independent restaurants in the District.",
  },
];

export default function Page() {
  return (
    <Article post={post} related={related}>
      <p>
        $1,200 a month in Instagram and Facebook ads is enough to run two or
        three serious campaigns, and not enough to waste. Here is what a real
        $1,200 month looked like for a 90-seat independent restaurant in an
        urban neighborhood, down to the line item.
      </p>
      <p>
        All numbers below are from a real client (anonymized), December 2025.
        Your results will vary with city, cuisine and time of year, but the
        shape is representative.
      </p>

      <h2>The split</h2>
      <p>
        <strong>$600: weekend dinner reservations</strong>
        <br />
        Goal: reservations. Content: 3 short Reels, each showing one dish
        with the price visible, a booking button on the ad and the booking
        link in the first comment. Shown to: people in the neighborhood, plus
        people who resemble past OpenTable guests (the ad tools call this a
        lookalike audience).
      </p>
      <p>
        <strong>$300: happy hour</strong>
        <br />
        Goal: walk-ins and calls. Content: one carousel of the happy hour
        food and drink specials, with prices. Shown to: people within 3
        miles, in the after-work window (Monday to Thursday, 3pm to 6pm).
      </p>
      <p>
        <strong>$200: people who already know the place</strong>
        <br />
        Goal: reservations. Shown to: anyone who had engaged with the
        restaurant&apos;s own posts in the last 60 days (likes, shares,
        comments, Reels watched more than halfway), plus people who had
        visited its website in the last 30. Content: a &ldquo;come back for
        dessert&rdquo; angle, with menu specials and plenty of photos.
      </p>
      <p>
        <strong>$100: testing</strong>
        <br />
        One new piece of content or one new audience a month, at $25 a week.
        If a test beats the usual results at the 2-week mark, it moves into
        the campaign it fits. If not, it stops.
      </p>

      <h2>The numbers we hit</h2>
      <ul>
        <li>
          <strong>Reach:</strong> ~82,000 people in the neighborhood
        </li>
        <li>
          <strong>Clicks:</strong> 1,840 to the reservation page
        </li>
        <li>
          <strong>Attributed reservations:</strong> 118 covers
        </li>
        <li>
          <strong>Attributed phone calls:</strong> 43 (23 booked, 20 were
          questions)
        </li>
        <li>
          <strong>Cost per booked cover:</strong> $8.51
        </li>
        <li>
          <strong>Average check (dinner) × covers:</strong> $67 × 118 =
          $7,906
        </li>
        <li>
          <strong>Revenue per ad dollar:</strong> $6.59
        </li>
      </ul>

      <h2>Where the $1,200 went wrong, and how we fixed it</h2>
      <p>
        The first month of this setup did not hit these numbers. Cost per
        cover was $17, close to breakeven on margin. Three changes got it to
        $8.51:
      </p>
      <ol>
        <li>
          <strong>We cut the awareness budget.</strong> At first, $300 went to
          Reels aimed at anyone in the city, just to get the name out. They
          got reach and almost no bookings. We stopped them and moved that
          $300 into the weekend dinner campaign.
        </li>
        <li>
          <strong>We tightened the audience.</strong> The radius started at 7
          miles. We dropped it to 3 miles plus the ZIP codes along the main
          commuter routes. Fewer people saw the ads, but the share of them
          who booked doubled.
        </li>
        <li>
          <strong>We started showing prices.</strong> Dishes with the price
          visible (&ldquo;$18 duck confit&rdquo;) did about 1.6 times better
          than dishes without. Nobody wants to tap through to find out it is
          $42.
        </li>
      </ol>

      <h2>What is not in the $1,200</h2>
      <p>The ad budget on its own does not cover:</p>
      <ul>
        <li>The time it takes to run the ads, whether that is you or an agency</li>
        <li>Making the content: filming, editing and writing the captions</li>
        <li>Your reservation system and booking link</li>
        <li>Ads anywhere other than Instagram and Facebook</li>
      </ul>
      <p>
        For this client, our monthly fee for making the content and running
        the ads came on top of the $1,200. Ad spend is always separate from
        our fee, and the client pays it directly. The $7,906 above is the
        reservation revenue we could trace back to the ads. It does not count
        walk-ins or word of mouth that the ads may have prompted, because we
        could not measure those.
      </p>

      <h2>Benchmarks to compare yourself to</h2>
      <p>
        If you are spending $1,200 a month on Instagram and Facebook ads for
        an independent restaurant, these are rough benchmarks for a single
        location in an urban neighborhood:
      </p>
      <ul>
        <li>
          <strong>Good:</strong> cost per booked cover under $10, revenue per
          ad dollar above $5.
        </li>
        <li>
          <strong>Working:</strong> cost per booked cover $10 to $20, revenue
          per ad dollar $3 to $5.
        </li>
        <li>
          <strong>Losing money:</strong> cost per booked cover above $20,
          revenue per ad dollar under $3. Pause and work out why before you
          spend another dollar.
        </li>
      </ul>

      <h2>If your ads have been running for a while and are not working</h2>
      <p>The problem is usually one of these three:</p>
      <ol>
        <li>
          <strong>Wrong goal.</strong> If the campaign is set to
          &ldquo;engagement&rdquo; or &ldquo;reach&rdquo;, the ads will chase
          likes and views, not bookings. Pick a goal that counts bookings,
          and connect your reservation system so the ads can learn from real
          ones.
        </li>
        <li>
          <strong>Audience too broad.</strong> If you are targeting
          &ldquo;all of DC&rdquo; or &ldquo;all of Northern Virginia&rdquo;,
          you are paying to reach people who will never visit. Narrow it to
          3 miles plus the routes people commute along.
        </li>
        <li>
          <strong>Generic content.</strong> A beautiful plate with no price,
          no time, no neighborhood and no reason to act <em>today</em> does
          not bring people in. Specific beats beautiful.
        </li>
      </ol>
      <p>
        $1,200 a month is enough for Instagram and Facebook ads to work hard
        for a restaurant. It is not a lot of money to waste, so the setup and
        the content have to earn their spend.
      </p>
    </Article>
  );
}
