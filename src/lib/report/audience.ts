// The audience model behind the report's headline:
// "You may be missing about N% of your local audience on social."
//
// It is a MODELED ESTIMATE. It is built from three things only: which
// platforms we found the business on, how often the owner says they post, and
// whether they post short-form video. It is not a reading of anyone's account
// analytics, and nothing that uses it may suggest otherwise.
//
//   reach   = platform coverage x activity factor x format factor
//   missing = 1 - reach        (reach is held between a floor and a ceiling)
//
// Platform coverage rests on published survey data. The activity and format
// factors are Breek planning assumptions. Both are labelled below.

import {
  POSTING_FREQUENCIES,
  SOCIAL_PLATFORMS,
  VIDEO_HABITS,
  type PostingFrequencyId,
  type SocialPlatformId,
  type VideoHabitId,
} from "./contract";
import type {
  AudienceEstimate,
  AudiencePeople,
  AudiencePlatform,
  AudienceUnknown,
  CoverageBasis,
  SocialPresence,
} from "./types";

/* -------------------------------------------------------------------------- */
/* Sources                                                                    */
/* -------------------------------------------------------------------------- */

export type Source = {
  publisher: string;
  title: string;
  url: string;
  /** ISO date the source was published (or last dated by its publisher). */
  published: string;
  /** What we take from it. */
  note: string;
};

/**
 * Every outside figure the report relies on. All checked on 2026-12-17.
 * When a newer edition comes out, update the numbers and this list together.
 */
export const SOURCES = {
  platformUse: {
    publisher: "Pew Research Center",
    title: "Americans' Use of Social Media in 2026",
    url: "https://www.pewresearch.org/internet/fact-sheet/social-media/",
    published: "2026-10-19",
    note: "Share of U.S. adults who say they ever use each platform. National Public Opinion Reference Survey of 5,511 U.S. adults, Jan. 30 to June 18, 2026, margin of error plus or minus 1.8 points.",
  },
  postingFrequency: {
    publisher: "Buffer",
    title:
      "How Often Should You Post on Instagram in 2026? What Data From 2 Million Posts Tells Us",
    url: "https://buffer.com/resources/how-often-to-post-on-instagram/",
    published: "2025-08-13",
    note: "2.1 million posts from 102K Instagram accounts. Compared with 1 to 2 posts a week, 3 to 5 posts a week went with about 12% more reach per post and roughly double the follower growth rate (0.26% vs 0.12%), with smaller gains above that. Buffer cautions that a raw comparison cannot show that posting more causes growth, and reports the same pattern after comparing accounts with themselves. Supports the direction of the activity factor, not its values.",
  },
  organicReach: {
    publisher: "Socialinsider",
    title: "Social Media Reach Statistics 2026: Instagram & Facebook",
    url: "https://www.socialinsider.io/blog/social-media-reach/",
    published: "2026-09-03",
    note: "Organic brand posts, Jan. 2025 to Aug. 2026. An average post reaches a low single-digit share of the account's own followers: about 3% to 5% on Instagram and 1% to 2% on Facebook (the article quotes both ends). By format on Instagram: carousels 4.5%, Reels 4.1%, images 4.0%. So this benchmark does NOT show Reels reaching more followers per post. Supports the reach ceiling, not the format factor.",
  },
  reelsRecommendations: {
    publisher: "Instagram",
    title: "Helping creators of all sizes break through",
    url: "https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through",
    published: "2025-02-26",
    note: 'Instagram states: "When you post a reel on Instagram, it\'s shown to both followers and non-followers." Supports the direction of the format factor (short video is recommended to people who do not follow the account), not its values.',
  },
  localAdults: {
    publisher: "U.S. Census Bureau",
    title: "American Community Survey 5-Year Data Profile, 2020-2024 (DP05)",
    url: "https://api.census.gov/data/2024/acs/acs5/profile/variables/DP05_0021E.json",
    published: "2026-01-29",
    note: "DP05_0021E, total population 18 years and over, by ZIP Code Tabulation Area. Used only when a Census API key is configured.",
  },
} as const satisfies Record<string, Source>;

/* -------------------------------------------------------------------------- */
/* Published data                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Share of U.S. adults who say they ever use each platform.
 * Source: SOURCES.platformUse (Pew Research Center, published 2026-10-19).
 * These are national figures applied to a local area, which is itself an
 * approximation: a given neighbourhood can skew younger or older.
 */
export const PLATFORM_ADULT_SHARE: Record<SocialPlatformId, number> = {
  youtube: 0.84,
  facebook: 0.7,
  instagram: 0.51,
  tiktok: 0.37,
};

/** P(an adult uses at least one of the given platforms), assuming independence. */
function unionShare(platforms: readonly SocialPlatformId[]): number {
  let noneOfThem = 1;
  for (const id of platforms) noneOfThem *= 1 - PLATFORM_ADULT_SHARE[id];
  return 1 - noneOfThem;
}

/**
 * The "local social audience": adults who use at least one of the four
 * platforms. Pew does not publish this overlap, so we combine the four shares
 * as if using one platform were independent of using another. In reality
 * people who use one tend to use others, so the true figure sits between 84%
 * (YouTube alone) and this value (about 98.5%). The same simplification is
 * applied to the business's platforms, so much of the error cancels in the
 * percentage. It matters most for the people counts, which is one reason they
 * are rounded to two significant figures.
 */
export const SOCIAL_SHARE_OF_ADULTS = unionShare(
  SOCIAL_PLATFORMS.map((p) => p.id),
);

/* -------------------------------------------------------------------------- */
/* Breek planning assumptions                                                 */
/* -------------------------------------------------------------------------- */

// BREEK PLANNING ASSUMPTIONS, NOT MEASUREMENTS.
//
// No published benchmark converts "posts about once a week" or "posts Reels
// now and then" into a share of a local audience reached. The values below
// are our own working assumptions. They are chosen to be simple, to rise
// steadily with effort, and to stay conservative (they understate how much a
// typical business is missing rather than overstate it: see organicReach in
// SOURCES, where an average post reaches only a few percent of followers).
// What published evidence does support is the direction of each factor, cited
// next to it. Change them here and nowhere else.

/**
 * Activity factor: of the people on the platforms a business is on, how many
 * its posting rhythm can realistically put content in front of over time.
 * Direction supported by SOURCES.postingFrequency (more frequent posting goes
 * with more reach per post and faster follower growth, with diminishing
 * returns). The values themselves are Breek assumptions.
 */
export const ACTIVITY_FACTOR: Record<PostingFrequencyId, number> = {
  rarely: 0.1,
  monthly: 0.25,
  weekly: 0.45,
  "several-weekly": 0.65,
  daily: 0.8,
};

/**
 * Format factor: how much of that reach is kept given the mix of formats.
 * Direction supported by SOURCES.reelsRecommendations (Instagram shows Reels
 * to non-followers) and by the fact that TikTok and YouTube Shorts carry
 * video only. Note SOURCES.organicReach found no per-post follower-reach
 * advantage for Reels, so there is no published number to anchor these
 * values. They are Breek assumptions.
 */
export const FORMAT_FACTOR: Record<VideoHabitId, number> = {
  none: 0.5,
  sometimes: 0.75,
  regular: 1,
};

/**
 * Used when an older cached page did not send the answer. The middle option
 * of each question, and the estimate is flagged as lower-confidence.
 */
export const NEUTRAL_ACTIVITY_FACTOR = ACTIVITY_FACTOR.weekly;
export const NEUTRAL_FORMAT_FACTOR = FORMAT_FACTOR.sometimes;

/**
 * Reach is held inside these bounds, so the headline runs from 30% to 95%.
 * Floor: even a business we cannot find online gets some word of mouth on
 * social (customers posting about it), and "not found" is not proof of
 * absence. Ceiling: the house rule that there is always room to grow, backed
 * by SOURCES.organicReach (no page reaches everyone on a platform).
 */
export const REACH_FLOOR = 0.05;
export const REACH_CEILING = 0.7;

/** The headline is rounded to the nearest 5 so it does not look measured. */
export const HEADLINE_STEP = 5;

function coverageOf(platforms: readonly SocialPlatformId[]): number {
  return platforms.length === 0
    ? 0
    : unionShare(platforms) / SOCIAL_SHARE_OF_ADULTS;
}

/**
 * When we found no profile but the owner does not say they rarely post, they
 * are clearly posting somewhere we could not see. We then assume one
 * platform, and use the smallest of the four so that finding any real profile
 * can only improve the estimate, never worsen it.
 */
export const ASSUMED_SINGLE_PLATFORM_COVERAGE = Math.min(
  ...SOCIAL_PLATFORMS.map((p) => coverageOf([p.id])),
);

/* -------------------------------------------------------------------------- */
/* The estimate                                                               */
/* -------------------------------------------------------------------------- */

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/** 23,456 -> 23,000. 1,234 -> 1,200. 987 -> 990. */
export function roundToTwoSignificant(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const magnitude = 10 ** (Math.floor(Math.log10(n)) - 1);
  return Math.round(n / magnitude) * magnitude;
}

function pct(share: number): number {
  return Math.round(share * 100);
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function labelOf<T extends string>(
  options: readonly { id: T; label: string }[],
  id: T,
): string {
  return options.find((o) => o.id === id)?.label ?? id;
}

export type AudienceInput = {
  social: SocialPresence;
  postingFrequency?: PostingFrequencyId;
  videoHabit?: VideoHabitId;
  /** Adults 18+ in the business's ZIP code, when the Census lookup worked. */
  localAdults?: { zip: string; adults: number } | null;
};

export function estimateAudience(input: AudienceInput): AudienceEstimate {
  const { social, postingFrequency, videoHabit } = input;
  const unknowns: AudienceUnknown[] = [];

  const foundIds = social.platforms.filter((p) => p.found).map((p) => p.platform);
  const foundNames = social.platforms.filter((p) => p.found).map((p) => p.label);

  // Platform coverage.
  // An unanswered question is not a "no": only an explicit "rarely or never"
  // with no video counts as not posting.
  const saysTheyPost =
    postingFrequency !== "rarely" ||
    videoHabit === "sometimes" ||
    videoHabit === "regular";

  let coverageBasis: CoverageBasis;
  let coverageShare: number;
  if (foundIds.length > 0) {
    coverageBasis = "found";
    coverageShare = coverageOf(foundIds);
  } else if (saysTheyPost) {
    coverageBasis = "assumed-one-platform";
    coverageShare = ASSUMED_SINGLE_PLATFORM_COVERAGE;
    unknowns.push("platforms");
  } else {
    coverageBasis = "none-found";
    coverageShare = 0;
  }

  // Activity and format.
  let activityFactor: number;
  if (postingFrequency === undefined) {
    activityFactor = NEUTRAL_ACTIVITY_FACTOR;
    unknowns.push("postingFrequency");
  } else {
    activityFactor = ACTIVITY_FACTOR[postingFrequency];
  }

  let formatFactor: number;
  if (videoHabit === undefined) {
    formatFactor = NEUTRAL_FORMAT_FACTOR;
    unknowns.push("videoHabit");
  } else {
    formatFactor = FORMAT_FACTOR[videoHabit];
  }

  const reachShare = clamp(
    coverageShare * activityFactor * formatFactor,
    REACH_FLOOR,
    REACH_CEILING,
  );
  const missingShare = 1 - reachShare;
  const missingPct = clamp(
    Math.round((missingShare * 100) / HEADLINE_STEP) * HEADLINE_STEP,
    0,
    100,
  );

  const platforms: AudiencePlatform[] = social.platforms.map((p) => ({
    platform: p.platform,
    label: p.label,
    adultShare: PLATFORM_ADULT_SHARE[p.platform],
    audienceShare: PLATFORM_ADULT_SHARE[p.platform] / SOCIAL_SHARE_OF_ADULTS,
    found: p.found,
    source: p.source,
  }));

  // People counts, only with a real Census figure. The missed count uses the
  // rounded headline percentage so the two numbers on the page agree.
  let people: AudiencePeople | null = null;
  const adults = input.localAdults?.adults;
  if (input.localAdults && typeof adults === "number" && adults > 0) {
    const onSocial = adults * SOCIAL_SHARE_OF_ADULTS;
    people = {
      zip: input.localAdults.zip,
      localAdults: roundToTwoSignificant(adults),
      adultsOnSocial: roundToTwoSignificant(onSocial),
      peopleMissed: roundToTwoSignificant(onSocial * (missingPct / 100)),
    };
  }

  // Plain-language method lines for the PDF.
  const assumptions: string[] = [];
  const shareList = SOCIAL_PLATFORMS.map(
    (p) => `${p.label} ${pct(PLATFORM_ADULT_SHARE[p.id])}%`,
  ).join(", ");
  assumptions.push(
    `Who uses each platform: ${SOURCES.platformUse.publisher}, 2026 survey of U.S. adults (${shareList}).`,
  );

  if (coverageBasis === "found" && foundIds.length === SOCIAL_PLATFORMS.length) {
    assumptions.push("We counted you on all four platforms.");
  } else if (coverageBasis === "found") {
    assumptions.push(
      `We counted you on ${joinNames(foundNames)}, used by about ${pct(coverageShare)}% of adults on social.`,
    );
  } else if (coverageBasis === "assumed-one-platform") {
    assumptions.push(
      "We could not find your profiles, so we assumed you are active on one platform.",
    );
  } else {
    assumptions.push("We did not find you on any of the four platforms.");
  }

  if (postingFrequency === undefined) {
    assumptions.push(
      `You did not tell us how often you post, so we used a middle value (${pct(activityFactor)}%).`,
    );
  } else {
    const label = labelOf(POSTING_FREQUENCIES, postingFrequency).toLowerCase();
    assumptions.push(
      `Posting "${label}": we assume your content can get in front of about ${pct(activityFactor)}% of them.`,
    );
  }

  if (videoHabit === undefined) {
    assumptions.push(
      `You did not tell us if you post short-form video, so we used a middle value (${pct(formatFactor)}%).`,
    );
  } else if (videoHabit === "regular") {
    assumptions.push("Short-form video every week: no reduction for format.");
  } else {
    const label = videoHabit === "none" ? "No short-form video yet" : "Short-form video now and then";
    assumptions.push(
      `${label}: we keep ${pct(formatFactor)}% of that, because platforms show short videos to people who do not follow you yet.`,
    );
  }

  if (people) {
    assumptions.push(
      `Adults in ZIP code ${people.zip}: ${SOURCES.localAdults.publisher}, American Community Survey 2020-2024.`,
    );
  }

  return {
    missingPct,
    reachPct: 100 - missingPct,
    missingShare,
    reachShare,
    coverageShare,
    coverageBasis,
    activityFactor,
    formatFactor,
    socialShareOfAdults: SOCIAL_SHARE_OF_ADULTS,
    confidence: unknowns.length > 0 ? "lower" : "standard",
    unknowns,
    platforms,
    people,
    assumptions,
  };
}

/** One short sentence on why the estimate is lower-confidence, or "". */
export function confidenceNote(audience: AudienceEstimate): string {
  if (audience.confidence !== "lower") return "";
  const reasons: string[] = [];
  if (audience.unknowns.includes("platforms")) {
    reasons.push("we could not find your profiles");
  }
  const noFrequency = audience.unknowns.includes("postingFrequency");
  const noVideo = audience.unknowns.includes("videoHabit");
  if (noFrequency && noVideo) {
    reasons.push("you did not tell us how often you post or whether you post video");
  } else if (noFrequency) {
    reasons.push("you did not tell us how often you post");
  } else if (noVideo) {
    reasons.push("you did not tell us whether you post short-form video");
  }
  if (reasons.length === 0) return "";
  return `This is a rougher estimate than usual: ${reasons.join(", and ")}.`;
}
