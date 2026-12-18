import type { PostingFrequencyId, VideoHabitId } from "./contract";
import type {
  AudienceEstimate,
  PlaceResult,
  Scores,
  SocialPresence,
} from "./types";

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

// Scores are capped at 80/100: there is always room to grow, and that
// headroom is the opening for the conversation this report starts.
export const MAX_SCORE = 80;
export const MIN_SCORE = 20;

/** The four sub-scores, in the order they are shown. Names are fixed. */
export const SUBSCORES = [
  { key: "platformCoverage", label: "Platform coverage" },
  { key: "postingConsistency", label: "Posting consistency" },
  { key: "shortFormVideo", label: "Short-form video" },
  { key: "conversion", label: "Turning views into customers" },
] as const satisfies readonly { key: keyof Scores; label: string }[];

const WEIGHTS = {
  platformCoverage: 0.3,
  postingConsistency: 0.25,
  shortFormVideo: 0.25,
  conversion: 0.2,
} as const;

// Scoring rules of thumb, not measurements. Each rises with effort and stops
// at the cap. "Not answered" sits in the middle so nobody is marked down for
// a question an older version of the form never asked.
const POSTING_SCORE: Record<PostingFrequencyId, number> = {
  rarely: 20,
  monthly: 35,
  weekly: 50,
  "several-weekly": 66,
  daily: 80,
};
const POSTING_SCORE_UNKNOWN = 50;

const VIDEO_SCORE: Record<VideoHabitId, number> = {
  none: 20,
  sometimes: 50,
  regular: 80,
};
const VIDEO_SCORE_UNKNOWN = 50;

/** Used when the business lookup returned nothing, so we have no signals. */
const CONVERSION_SCORE_UNKNOWN = 45;

function gradeFromScore(score: number): string {
  if (score >= 78) return "B+";
  if (score >= 73) return "B";
  if (score >= 68) return "B-";
  if (score >= 63) return "C+";
  if (score >= 58) return "C";
  if (score >= 53) return "C-";
  if (score >= 48) return "D+";
  if (score >= 43) return "D";
  return "F";
}

/**
 * "Turning views into customers" uses only what we can actually see: is there
 * a website and a phone number for someone to act on, is there a rating that
 * gives a new viewer a reason to trust the business, and does the website
 * send visitors on to the social profiles.
 */
function conversionScore(
  place: PlaceResult | null,
  social: SocialPresence,
): number {
  if (!place) return CONVERSION_SCORE_UNKNOWN;

  let score = MIN_SCORE;

  // Somewhere to send people. A social page listed as the website counts for
  // less: it is a destination, but not a place to book or order.
  if (place.website) {
    score += social.websiteCheck === "is-social-profile" ? 8 : 18;
  }
  if (place.phone) score += 10;

  // Reviews as social proof.
  const rating = place.rating ?? 0;
  const reviewCount = place.reviewCount ?? 0;
  if (rating >= 4.5) score += 12;
  else if (rating >= 4) score += 8;
  else if (rating > 0) score += 4;
  score += Math.min(14, Math.log10(reviewCount + 1) * 6);

  // The website points people at the social profiles.
  const linked = social.platforms.filter((p) => p.source === "website-link").length;
  if (linked >= 1) score += 12;
  if (linked >= 2) score += 4;

  return clamp(Math.round(score), MIN_SCORE, MAX_SCORE);
}

export function computeScores(input: {
  place: PlaceResult | null;
  social: SocialPresence;
  audience: AudienceEstimate;
  postingFrequency?: PostingFrequencyId;
  videoHabit?: VideoHabitId;
}): Scores {
  const { place, social, audience, postingFrequency, videoHabit } = input;

  const platformCoverage = clamp(
    Math.round(MIN_SCORE + audience.coverageShare * (MAX_SCORE - MIN_SCORE)),
    MIN_SCORE,
    MAX_SCORE,
  );
  const postingConsistency = postingFrequency
    ? POSTING_SCORE[postingFrequency]
    : POSTING_SCORE_UNKNOWN;
  const shortFormVideo = videoHabit
    ? VIDEO_SCORE[videoHabit]
    : VIDEO_SCORE_UNKNOWN;
  const conversion = conversionScore(place, social);

  const overall = clamp(
    Math.round(
      platformCoverage * WEIGHTS.platformCoverage +
        postingConsistency * WEIGHTS.postingConsistency +
        shortFormVideo * WEIGHTS.shortFormVideo +
        conversion * WEIGHTS.conversion,
    ),
    MIN_SCORE,
    MAX_SCORE,
  );

  return {
    overall,
    grade: gradeFromScore(overall),
    platformCoverage,
    postingConsistency,
    shortFormVideo,
    conversion,
  };
}
