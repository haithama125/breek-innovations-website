import type { Metadata } from "next";
import {
  Article,
  relatedArticle,
  relatedService,
  type ArticleRelated,
} from "@/components/Article";
import { getInsight, insightMetadata } from "@/lib/insights";
import { REPORT_NAME } from "@/lib/site";

// The folder name is the article's original address. It is kept so old links
// still work. The article itself is about social media numbers only.
const post = getInsight("local-marketing-dashboard-kpis");

export const metadata: Metadata = insightMetadata(post, [
  "social media numbers to track",
  "social media metrics for local business",
  "Instagram insights for small business",
  "views vs reach",
  "saves and shares on Instagram",
  "does follower count matter",
]);

const related: ArticleRelated[] = [
  relatedArticle("local-ad-spend-1200-meta-restaurant"),
  relatedService("strategy-reporting"),
];

export default function Page() {
  return (
    <Article post={post} related={related}>
      <p>
        Every platform hands you more numbers than you can use. Most owners
        end up watching the two that are easiest to see, follower count and
        likes, and neither one tells you whether social media is bringing
        people through the door.
      </p>
      <p>
        Six numbers do. They follow the path a customer takes: someone sees a
        post, gets curious, gets in touch, and comes in. Read them in that
        order and you can see where you are losing people.
      </p>

      <h2>Where to find them</h2>
      <p>
        You do not need paid tools. Instagram, Facebook, TikTok and YouTube
        each have a free insights or analytics screen for business and
        creator accounts. Everything below comes from there, except the last
        number, which comes from your own bookings and sales.
      </p>

      <h2>The six numbers that matter</h2>

      <h3>1. Views</h3>
      <p>
        How many times your videos and posts were watched. Views tell you
        whether your content is getting picked up at all.
      </p>
      <p>
        Look at views post by post, not only the monthly total. One Reel that
        did far better than the rest is telling you what to make more of. And
        remember that a view is a start: it means someone watched, not that
        someone came in.
      </p>

      <h3>2. Reach</h3>
      <p>
        How many different people saw your content. One person watching the
        same video three times is three views and a reach of one.
      </p>
      <p>
        For a local business, the question is not only how many people, but
        where they are. Reach in a city you do not serve will not fill a
        table or a chair. Instagram and Facebook show the top cities your
        followers are in. Check that your own area is at the top of that
        list.
      </p>

      <h3>3. Saves and shares</h3>
      <p>
        A like takes no effort. A save means someone wants to come back to
        the post. A share means they sent it to someone, and for a local
        business that message is usually some version of &ldquo;we should go
        here&rdquo;.
      </p>
      <p>
        These are the best early sign that a post did its job. If a post gets
        views and nobody saves or shares it, people watched and moved on.
      </p>

      <h3>4. Profile visits</h3>
      <p>
        Someone watched, then tapped through to your page to find out who you
        are. That is the step between &ldquo;saw a video&rdquo; and
        &ldquo;thinking about coming in&rdquo;.
      </p>
      <p>
        Plenty of views and few profile visits means the content is watchable
        but does not make people curious about your business. Say who you are
        and where you are in the video itself. Plenty of profile visits and
        nothing after that points at the profile: an unclear bio, no address
        or hours, no obvious way to book.
      </p>

      <h3>5. Messages, and comments that ask a question</h3>
      <p>
        &ldquo;Are you open Sunday?&rdquo; &ldquo;How much is a cut?&rdquo;
        &ldquo;Do you take walk-ins?&rdquo; These are enquiries, the same as
        a phone call. Count them every month.
      </p>
      <p>
        Then check how fast they get an answer. A question that sits for two
        days is a customer who may already have gone somewhere else.
      </p>

      <h3>6. Bookings, calls, orders and walk-ins</h3>
      <p>
        This is the number the other five exist for, and it is the hardest to
        measure, because no platform can see who walks through your door. A
        few ways to get close:
      </p>
      <ul>
        <li>
          Ask every new customer how they heard about you, and write the
          answer down.
        </li>
        <li>
          Put a booking link in your bio that you use nowhere else, so every
          booking through it came from social media.
        </li>
        <li>
          Mention an offer only in your posts (&ldquo;say you saw the
          video&rdquo;) and count how many people bring it up.
        </li>
        <li>
          If you run ads on Instagram and Facebook, the ad reports count taps
          on the call, message and booking buttons.
        </li>
      </ul>
      <p>
        None of these is exact. A rough count you keep every month is worth
        more than a precise one you never collect.
      </p>

      <h2>What about followers?</h2>
      <p>
        Follower count is the number everyone quotes, and on its own it tells
        you very little. Followers do not pay the rent. Customers do.
      </p>
      <p>
        Two things about followers are worth a look each month: whether the
        number is moving up, and whether the new followers are local. A few
        hundred followers who live within driving distance are worth more to
        you than thousands who never will.
      </p>

      <h2>Numbers you can stop worrying about</h2>
      <ul>
        <li>
          <strong>Likes.</strong> Easy to give, and they say little about
          whether anyone will visit.
        </li>
        <li>
          <strong>Your follower count next to a competitor&apos;s.</strong>{" "}
          You cannot see where their followers live or whether any of them
          are customers.
        </li>
        <li>
          <strong>One big spike.</strong> A video that takes off is good
          news, but judge the month on the pattern across all your posts, not
          on one of them.
        </li>
      </ul>

      <h2>How to read them together</h2>
      <p>
        Go down the list and find the first place the numbers drop off. That
        is the thing to fix first.
      </p>
      <ul>
        <li>
          <strong>Few views.</strong> The content is not getting watched.
          Work on the ideas and on the first few seconds of each video, and
          post short-form video more often.
        </li>
        <li>
          <strong>Views, but not from people near you.</strong> Name your
          neighborhood and your city in the video and the caption. Then
          consider a small ad budget behind your best posts, aimed at people
          nearby.
        </li>
        <li>
          <strong>Views, but few saves or shares.</strong> People watch and
          move on. Make posts worth sending to a friend: the dish, the before
          and after, the answer to a question you get every day.
        </li>
        <li>
          <strong>Profile visits, but no messages or bookings.</strong> Fix
          the profile. Make it obvious what you do, where you are and how to
          book.
        </li>
        <li>
          <strong>Messages, but no bookings.</strong> Look at how the replies
          read and how long they take. Make the next step easy: a time, a
          link, a phone number.
        </li>
      </ul>

      <h2>A short check, once a month</h2>
      <p>
        On the same day each month, write the six numbers down next to last
        month&apos;s. A notebook or a spreadsheet is fine. Then answer three
        questions:
      </p>
      <ol>
        <li>Which post got the most views and shares, and can we make more like it?</li>
        <li>Did messages and bookings go up or down?</li>
        <li>Where is the biggest drop between one step and the next?</li>
      </ol>
      <p>
        That is the whole job of a monthly report. Our clients get one each
        month, covering views, reach, followers and enquiries, with a call to
        decide what to make more of.
      </p>
      <p>
        If you would rather start with an outside view, our free{" "}
        {REPORT_NAME} estimates how much of your local audience your social
        media is probably not reaching. It is an estimate, worked out from
        which platforms you are on, how often you post and whether you post
        short-form video. It cannot see the private numbers described in this
        article. Only you can.
      </p>
    </Article>
  );
}
