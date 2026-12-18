// Words for the Social Visibility Report: a headline, what is working, and
// the top three fixes. A language model writes them when OPENROUTER_API_KEY is
// set. When it is not, or the call fails, fallbackReportCopy() writes them from
// the same facts, and that version has to read well on its own.

import { SERVICES, type ServiceId } from "../services";
import { REPORT_NAME, SITE_URL } from "../site";
import { PLATFORM_ADULT_SHARE, SOURCES, confidenceNote } from "./audience";
import { POSTING_FREQUENCIES, VIDEO_HABITS } from "./contract";
import { SUBSCORES } from "./scoring";
import type {
  PlatformPresence,
  ReportCopy,
  ReportFacts,
  WeakPoint,
} from "./types";

const DEFAULT_MODEL = "anthropic/claude-sonnet-4.5";
const MODEL_TIMEOUT_MS = 25_000;

/**
 * Hard limits on each piece of text. The one-page PDF layout is sized around
 * these lengths, so change them only together with a rendered layout check.
 */
export const COPY_LIMITS = {
  headline: 130,
  momentum: 140,
  weakPoint: 70,
  impact: 120,
  fix: 140,
} as const;

/* -------------------------------------------------------------------------- */
/* Shared wording helpers                                                     */
/* -------------------------------------------------------------------------- */

function join(names: string[], last: "and" | "or"): string {
  if (names.length <= 1) return names.join("");
  if (names.length === 2) return `${names[0]} ${last} ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} ${last} ${names[names.length - 1]}`;
}

function pct(share: number): number {
  return Math.round(share * 100);
}

function frequencyLabel(facts: ReportFacts): string | null {
  const id = facts.postingFrequency;
  if (!id) return null;
  return POSTING_FREQUENCIES.find((f) => f.id === id)?.label ?? null;
}

function videoLabel(facts: ReportFacts): string | null {
  const id = facts.videoHabit;
  if (!id) return null;
  return VIDEO_HABITS.find((v) => v.id === id)?.label ?? null;
}

function hasStrongReviews(facts: ReportFacts): boolean {
  return (facts.place?.rating ?? 0) >= 4.3 && (facts.place?.reviewCount ?? 0) >= 25;
}

function reviewsPhrase(facts: ReportFacts): string {
  const rating = facts.place?.rating ?? 0;
  const count = facts.place?.reviewCount ?? 0;
  return `${rating.toFixed(1)} rating from ${count.toLocaleString("en-US")} Google reviews`;
}

/** "No TikTok or YouTube link on your website", worded by what we checked. */
function notFoundPhrase(facts: ReportFacts, missing: PlatformPresence[]): string {
  const names = join(missing.map((p) => p.label), "or");
  return facts.social.websiteCheck === "checked"
    ? `No ${names} link on your website`
    : `We did not find you on ${names}`;
}

/* -------------------------------------------------------------------------- */
/* Fallback copy (ships whenever the model is unavailable)                    */
/* -------------------------------------------------------------------------- */

type Candidate = WeakPoint & { priority: number };

function videoFix(facts: ReportFacts): Candidate | null {
  const habit = facts.videoHabit;
  if (habit === "regular") return null;
  const makeIt =
    "We plan the ideas, film at your business, edit and caption, then post each video as a Reel, a TikTok and a Short.";
  if (habit === "none") {
    return {
      priority: 100 - facts.scores.shortFormVideo,
      service: "short-form-video",
      weakPoint: "No Reels, TikToks or Shorts yet",
      impact:
        "Platforms show short videos to people who do not follow you yet. Without them, fewer new locals come across you.",
      fix: makeIt,
    };
  }
  if (habit === "sometimes") {
    return {
      priority: 100 - facts.scores.shortFormVideo,
      service: "short-form-video",
      weakPoint: "Short-form video only now and then",
      impact:
        "An occasional video gets a short burst of views. A steady run gives new local people more chances to come across you.",
      fix: "We plan, film and edit a steady run of short videos every month, so there is always a new one going out.",
    };
  }
  return {
    priority: 100 - facts.scores.shortFormVideo,
    service: "short-form-video",
    weakPoint: "You did not tell us if you post short-form video",
    impact:
      "Platforms show short videos to people who do not follow you yet, so they matter for reaching new locals.",
    fix: makeIt,
  };
}

function postingFix(facts: ReportFacts): Candidate | null {
  const frequency = facts.postingFrequency;
  if (frequency === "several-weekly" || frequency === "daily") return null;
  const priority = 100 - facts.scores.postingConsistency;
  const calendar =
    "We build a monthly content calendar you approve in minutes, then post, write the captions and reply to comments and messages.";
  if (frequency === "rarely") {
    return {
      priority,
      service: "social-management",
      weakPoint: "Your pages are quiet most of the time",
      impact:
        "A page with no recent posts gives people little reason to follow, visit or message you.",
      fix: calendar,
    };
  }
  if (frequency === "monthly") {
    return {
      priority,
      service: "social-management",
      weakPoint: "Only a few posts a month",
      impact:
        "Long gaps between posts mean most weeks go by with nothing new for followers or new local people to see.",
      fix: calendar,
    };
  }
  if (frequency === "weekly") {
    return {
      priority,
      service: "social-management",
      weakPoint: "One post a week is a thin schedule",
      impact:
        "One post is one chance a week to be seen. More posts each week means more chances to reach people near you.",
      fix: "We take over the calendar and move you to several posts a week, with captions, comments and messages handled.",
    };
  }
  return {
    priority,
    service: "social-management",
    weakPoint: "You did not tell us how often you post",
    impact:
      "A steady schedule is what keeps a local business in front of people week after week.",
    fix: calendar,
  };
}

function coverageFix(facts: ReportFacts): Candidate | null {
  const { social, scores } = facts;
  const found = social.platforms.filter((p) => p.found);
  const missing = social.platforms.filter((p) => !p.found);
  if (missing.length === 0) return null;
  const priority = 100 - scores.platformCoverage;

  if (found.length === 0) {
    // Say what we actually looked at before drawing any conclusion from it.
    const looked =
      social.websiteCheck === "checked"
        ? "We found no links to them on your website. If we cannot find your pages, new customers may struggle to find them too."
        : social.websiteCheck === "failed"
          ? "Your website did not load for us. If we cannot find your pages, new customers may struggle to find them too."
          : "We had no website to check and no handle we could use. If your pages are hard to find, new customers may miss them too.";
    return {
      priority,
      service: "social-management",
      weakPoint: "We could not find your social profiles",
      impact: looked,
      fix: "We set up or tidy your profiles on the platforms your customers use, then keep them active every week.",
    };
  }

  // Lead with the missing platform most adults use.
  const ranked = [...missing].sort(
    (a, b) => PLATFORM_ADULT_SHARE[b.platform] - PLATFORM_ADULT_SHARE[a.platform],
  );
  const cite = `(${SOURCES.platformUse.publisher}, 2026)`;
  const [top, second] = ranked;
  const usage =
    second && ranked.length === 2
      ? `About ${pct(PLATFORM_ADULT_SHARE[top.platform])}% of U.S. adults use ${top.label} and ${pct(PLATFORM_ADULT_SHARE[second.platform])}% use ${second.label} ${cite}`
      : `About ${pct(PLATFORM_ADULT_SHARE[top.platform])}% of U.S. adults use ${top.label} ${cite}`;
  const impact = `${usage}, and we did not find you there.`;

  const onlyVideoPlatformsMissing = missing.every(
    (p) => p.platform === "tiktok" || p.platform === "youtube",
  );
  if (onlyVideoPlatformsMissing) {
    return {
      priority,
      service: "short-form-video",
      weakPoint: notFoundPhrase(facts, missing),
      impact,
      fix: "Every short video we make for you goes out as a Reel, a TikTok and a YouTube Short, so one shoot covers every platform.",
    };
  }
  return {
    priority,
    service: "social-management",
    weakPoint: notFoundPhrase(facts, missing),
    impact,
    fix: "If you are not on them yet, we open and run those pages alongside the ones you have, with content adapted for each platform.",
  };
}

// These three apply to any business, so there are always three fixes to show.
const ALWAYS_AVAILABLE: Candidate[] = [
  {
    priority: 35,
    service: "paid-social",
    weakPoint: "Free posts only travel so far",
    impact:
      "Posting for free only reaches so many people. Ads put a post in front of locals who have not come across you yet.",
    fix: "We turn the posts that already work into Instagram and Facebook ads aimed at people near you. You set the budget.",
  },
  {
    priority: 30,
    service: "strategy-reporting",
    weakPoint: "Knowing which posts bring in customers",
    impact:
      "Unless enquiries are tracked, it is hard to tell which posts bring in calls, bookings and walk-ins.",
    fix: "A clear monthly report on views, reach, followers and enquiries, plus a call to decide what to make more of next month.",
  },
  {
    priority: 15,
    service: "social-management",
    weakPoint: "Comments and messages need fast replies",
    impact:
      "The more people see you, the more questions arrive. Slow replies lose people who were ready to book, call or order.",
    fix: "We reply to comments and messages for you, so nobody who asks a question is left waiting.",
  },
];

function fallbackHeadline(facts: ReportFacts): string {
  const { social, scores, audience } = facts;
  const found = social.platforms.filter((p) => p.found);
  const missing = social.platforms.filter((p) => !p.found);

  if (audience.coverageBasis === "none-found") {
    return "We did not find your business on Instagram, Facebook, TikTok or YouTube, and you told us you rarely post.";
  }
  if (audience.coverageBasis === "assumed-one-platform") {
    return "We could not find your social profiles, so this is a rough picture. If we cannot find them, new customers may not either.";
  }

  // The weakest of the three habits decides the headline.
  const gaps = [
    { key: "posting" as const, score: scores.postingConsistency },
    { key: "video" as const, score: scores.shortFormVideo },
    { key: "coverage" as const, score: scores.platformCoverage },
  ].sort((a, b) => a.score - b.score);
  const weakest = gaps[0];

  if (weakest.score >= 66) {
    const where =
      missing.length === 0
        ? "all four platforms"
        : `${found.length} of the 4 big platforms`;
    return `You are on ${where}, post often and use short video. Next: put your best posts in front of more local people.`;
  }

  if (weakest.key === "posting") {
    switch (facts.postingFrequency) {
      case "rarely":
        return "You told us you rarely post, so your pages are quiet most of the time. That is the biggest gap to close.";
      case "monthly":
        return "Posting a few times a month leaves long quiet gaps on your pages. A steady weekly rhythm is the biggest gap to close.";
      case "weekly":
        return "Posting about once a week keeps you visible, but only just. More posts each week is the biggest gap to close.";
      default:
        return "You did not tell us how often you post, so this is a rough picture. A steady weekly rhythm comes first.";
    }
  }

  if (weakest.key === "video") {
    switch (facts.videoHabit) {
      case "none":
        return "You are not posting Reels or TikToks yet. Platforms show short videos to people who do not follow you yet.";
      case "sometimes":
        return "You post short-form video now and then. Making it weekly is the most direct way to reach new local people.";
      default:
        return "You did not tell us if you post Reels or TikToks. Platforms show short videos to people who do not follow you yet.";
    }
  }

  // "Know of", not "found": a typed handle is something we were told.
  const noun = found.length === 1 ? "profile" : "profiles";
  return `We only know of your ${noun} on ${join(found.map((p) => p.label), "and")}. People who mostly use ${join(missing.map((p) => p.label), "or")} are probably not seeing you.`;
}

function fallbackMomentum(facts: ReportFacts): string {
  const { social } = facts;
  const found = social.platforms.filter((p) => p.found);
  const linked = social.platforms.filter((p) => p.source === "website-link");
  const sentences: string[] = [];

  if (facts.postingFrequency === "daily") {
    sentences.push("You post most days, which keeps your pages active.");
  } else if (facts.postingFrequency === "several-weekly") {
    sentences.push("You post a few times a week, which keeps your pages active.");
  }
  if (facts.videoHabit === "regular") {
    sentences.push("You post short-form video every week, which gets shown beyond your followers.");
  }
  if (linked.length > 0) {
    sentences.push(
      `Your website links to ${join(linked.map((p) => p.label), "and")}, so visitors can find your pages.`,
    );
  }
  if (hasStrongReviews(facts)) {
    sentences.push(`Your ${reviewsPhrase(facts)} gives new viewers a reason to trust you.`);
  }
  if (found.length > 0 && linked.length === 0) {
    const noun = found.length === 1 ? "a profile" : "profiles";
    sentences.push(
      `You already have ${noun} on ${join(found.map((p) => p.label), "and")} to build on.`,
    );
  }

  if (sentences.length === 0) {
    return "We did not find much working on social yet. That means there is a lot of room to grow.";
  }

  // Up to two sentences, as long as they fit.
  let text = sentences[0];
  for (const next of sentences.slice(1)) {
    if (`${text} ${next}`.length <= COPY_LIMITS.momentum) {
      text = `${text} ${next}`;
      break;
    }
  }
  return text;
}

/** Copy written from the facts alone, with no model involved. */
export function fallbackReportCopy(facts: ReportFacts): ReportCopy {
  const candidates = [
    videoFix(facts),
    postingFix(facts),
    coverageFix(facts),
    ...ALWAYS_AVAILABLE,
  ].filter((c): c is Candidate => c !== null);

  // Biggest gap first. Array.sort is stable, so ties keep the order above.
  const weakPoints: WeakPoint[] = candidates
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3)
    .map(({ weakPoint, impact, fix, service }) => ({
      weakPoint: fit(weakPoint, COPY_LIMITS.weakPoint),
      impact: fit(impact, COPY_LIMITS.impact),
      fix: fit(fix, COPY_LIMITS.fix),
      service,
    }));

  return {
    headline: fit(fallbackHeadline(facts), COPY_LIMITS.headline),
    momentum: fit(fallbackMomentum(facts), COPY_LIMITS.momentum),
    weakPoints,
  };
}

/* -------------------------------------------------------------------------- */
/* Model prompt                                                               */
/* -------------------------------------------------------------------------- */

function oneLine(value: string, max: number): string {
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function platformLine(facts: ReportFacts, p: PlatformPresence): string {
  if (p.found) {
    const how =
      p.source === "website-link"
        ? "found: their website links to it"
        : p.source === "listed-website"
          ? "found: they list this profile as their website"
          : "they typed this handle into our form (we did not open or verify it)";
    return `- ${p.label}: ${how} (${p.url})`;
  }
  const why =
    facts.social.websiteCheck === "checked"
      ? "not found: no link to it on their website home page"
      : facts.social.websiteCheck === "failed"
        ? "not found: their website did not load, so we could not check it for a link"
        : "not found: there was no website to check for a link";
  return `- ${p.label}: ${why}. This does NOT prove they have no account.`;
}

function websiteCheckLine(facts: ReportFacts): string {
  const host = facts.social.websiteHost ?? "their website";
  switch (facts.social.websiteCheck) {
    case "checked":
      return `We read the home page of ${host} and looked for links to social profiles.`;
    case "failed":
      return `We tried to read ${host} but it did not load, so we could not check it for links.`;
    case "is-social-profile":
      return "The website they list is itself a social profile, so there was no separate website to check.";
    default:
      return "We found no website for this business, so there were no links to check.";
  }
}

export function buildPrompt(facts: ReportFacts): string {
  const { place, social, audience, scores } = facts;
  const name = oneLine(place?.name || facts.businessName, 120);

  const signals = [
    `Business name: ${name}`,
    `Category: ${oneLine(place?.primaryType ?? "not known", 80)}`,
    `Address: ${oneLine(place?.address ?? "not known", 160)}`,
    `Website on record: ${place?.website ? "yes" : "no"}`,
    `Phone number on record: ${place?.phone ? "yes" : "no"}`,
    place?.rating
      ? `Google rating: ${place.rating.toFixed(1)} from ${place.reviewCount ?? 0} reviews`
      : "Google rating: none on record",
    `How often they post (their own answer): ${frequencyLabel(facts) ?? "not answered"}`,
    `Do they post Reels or TikToks (their own answer): ${videoLabel(facts) ?? "not answered"}`,
  ].join("\n");

  const platforms = social.platforms.map((p) => platformLine(facts, p)).join("\n");

  const pewShares = audience.platforms
    .map((p) => `${p.label} ${pct(p.adultShare)}%`)
    .join(", ");

  const estimate = [
    `Share of their local social audience they are probably NOT reaching: about ${audience.missingPct}%`,
    audience.people
      ? `In their ZIP code (${audience.people.zip}): about ${audience.people.adultsOnSocial.toLocaleString("en-US")} adults use at least one of the four platforms, and about ${audience.people.peopleMissed.toLocaleString("en-US")} of them are probably not being reached.`
      : "No people counts are available. Use the percentage only.",
    `Confidence: ${audience.confidence === "lower" ? `lower. ${confidenceNote(audience)}` : "standard"}`,
    `Share of U.S. adults who use each platform (${SOURCES.platformUse.publisher}, 2026): ${pewShares}`,
  ].join("\n");

  const scoreBlock = [
    `Overall: ${scores.overall}/100 (grade ${scores.grade})`,
    ...SUBSCORES.map((s) => `${s.label}: ${scores[s.key]}/100`),
  ].join("\n");

  const serviceMenu = SERVICES.map((s) => `- "${s.id}": ${s.name}. ${s.body}`).join("\n");

  return `You are writing the short text for a one-page "${REPORT_NAME}" that Breek, a social media marketing agency, sends to the owner of a local business. The reader runs a restaurant, salon, shop or similar. They are busy and they are not a marketer.

FACTS (the only facts you may use)
${signals}

PLATFORMS
${platforms}
How we checked: ${websiteCheckLine(facts)} We did not open any social platform and we have not seen their account analytics.

AUDIENCE ESTIMATE (a model built from the facts above, not a measurement)
${estimate}

SCORES (each out of 100; our scale tops out at 80)
${scoreBlock}

BREEK SERVICES (every fix must belong to exactly one of these ids)
${serviceMenu}

TASK
Return one JSON object with these keys:
- "headline": one or two short sentences that sum up their social media picture and name the biggest gap. Max ${COPY_LIMITS.headline - 20} characters.
- "momentum": what is genuinely working, based only on the facts. If little is working, say so kindly in one sentence. Do not invent positives. Max ${COPY_LIMITS.momentum - 20} characters.
- "weakPoints": an array of exactly 3 items, biggest gap first. Each item has:
    - "weakPoint": the gap, as a short label. Max ${COPY_LIMITS.weakPoint - 10} characters.
    - "impact": one sentence on what it costs them in local customers, bookings, calls, orders or walk-ins. Max ${COPY_LIMITS.impact - 10} characters.
    - "fix": one sentence on exactly what Breek does about it. Describe the work, not a promised outcome. Max ${COPY_LIMITS.fix - 10} characters.
    - "service": the id of the Breek service that does this work. One of: ${SERVICES.map((s) => `"${s.id}"`).join(", ")}.

RULES
- Use only the facts above. Never invent numbers, follower counts, view counts, competitors, customer quotes, awards or results.
- We have not seen their analytics. Never write as if we have. The audience figure is an estimate: use "may", "probably" and "about".
- "Not found" means we did not find a link or a handle. Write "we did not find an Instagram link on your website". Never write "you are not on Instagram" or "you have no Instagram".
- If a question was not answered, say they did not tell us. Do not guess.
- Each of the 3 weak points must rest on a fact above, and they should not all use the same service.
- Do not promise results and do not give guarantees.
- Plain, everyday words. Allowed vocabulary: content, posts, Reels, TikToks, Shorts, short-form video, views, reach, followers, comments, messages, ads on Instagram and Facebook, local customers, bookings, calls, orders, walk-ins.
- Do not mention search rankings, search engines, map apps, chatbots, software, building a website or an app, email or text message campaigns, or prices.
- Speak to the owner as "you". No em dashes. No exclamation marks.
- Return only the JSON object, with no markdown and no text around it.`;
}

/* -------------------------------------------------------------------------- */
/* Cleaning up what the model returns                                         */
/* -------------------------------------------------------------------------- */

/** Trims to a limit at a word boundary, adding an ellipsis when it cuts. */
function fit(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  const text = value
    .replace(/\s*[—–]\s*/g, ", ") // house style: no em or en dashes
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[\s,;:.]+$/, "")}…`;
}

function coerceService(value: unknown, fallback: ServiceId): ServiceId {
  if (typeof value !== "string") return fallback;
  const wanted = value.trim().toLowerCase();
  const match = SERVICES.find(
    (s) =>
      s.id === wanted ||
      s.name.toLowerCase() === wanted ||
      s.tag.toLowerCase() === wanted,
  );
  return match?.id ?? fallback;
}

export function normalizeCopy(raw: unknown, fallback: ReportCopy): ReportCopy {
  if (!raw || typeof raw !== "object") return fallback;
  const obj = raw as Record<string, unknown>;

  const rawWeak = Array.isArray(obj.weakPoints) ? obj.weakPoints : [];
  const weakPoints: WeakPoint[] = rawWeak
    .slice(0, 3)
    .map((item, i) => {
      const r = (item ?? {}) as Record<string, unknown>;
      return {
        weakPoint: fit(r.weakPoint, COPY_LIMITS.weakPoint),
        impact: fit(r.impact, COPY_LIMITS.impact),
        fix: fit(r.fix, COPY_LIMITS.fix),
        service: coerceService(
          r.service,
          fallback.weakPoints[i]?.service ?? "social-management",
        ),
      };
    })
    .filter((w) => w.weakPoint && w.fix);

  if (weakPoints.length === 0) return fallback;

  // Fewer than three usable items: top up from the fallback copy.
  for (const spare of fallback.weakPoints) {
    if (weakPoints.length >= 3) break;
    if (!weakPoints.some((w) => w.weakPoint === spare.weakPoint)) {
      weakPoints.push(spare);
    }
  }

  return {
    headline: fit(obj.headline, COPY_LIMITS.headline) || fallback.headline,
    momentum: fit(obj.momentum, COPY_LIMITS.momentum) || fallback.momentum,
    weakPoints: weakPoints.slice(0, 3),
  };
}

/* -------------------------------------------------------------------------- */
/* Entry point                                                                */
/* -------------------------------------------------------------------------- */

/** Returns model-written copy, or the fallback on any problem. Never throws. */
export async function generateReportCopy(facts: ReportFacts): Promise<ReportCopy> {
  const fallback = fallbackReportCopy(facts);

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return fallback;

  const model = process.env.OPENROUTER_MODEL || DEFAULT_MODEL;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": SITE_URL,
        "X-Title": `Breek ${REPORT_NAME}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: buildPrompt(facts) }],
        response_format: { type: "json_object" },
        temperature: 0.3,
        max_tokens: 900,
      }),
      signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[report] openrouter failed", res.status, body.slice(0, 500));
      return fallback;
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    if (!content) return fallback;

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      const match = content.match(/\{[\s\S]*\}/);
      if (!match) return fallback;
      try {
        parsed = JSON.parse(match[0]);
      } catch {
        return fallback;
      }
    }

    return normalizeCopy(parsed, fallback);
  } catch (err) {
    console.error("[report] openrouter exception", err);
    return fallback;
  }
}
