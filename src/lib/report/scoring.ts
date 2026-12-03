import type { PlaceResult, Scores } from "./types";

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

// Scores are capped at 80/100 — there is always room to grow, and that
// headroom is the opening for the conversation this report starts.
const MAX_SCORE = 80;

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

export function computeScores(place: PlaceResult | null): Scores {
  const rating = place?.rating ?? 0;
  const reviewCount = place?.reviewCount ?? 0;
  const hasWebsite = !!place?.website;
  const hasPhone = !!place?.phone;
  const hasType = !!place?.primaryType;

  let maps = 0;
  if (rating > 0) maps += (rating / 5) * 55;
  maps += Math.min(45, Math.log10(reviewCount + 1) * 18);
  maps = clamp(Math.round(maps), 20, MAX_SCORE);

  let search = 35;
  if (hasWebsite) search += 20;
  if (hasPhone) search += 10;
  if (hasType) search += 8;
  if (rating >= 4) search += 7;
  search = clamp(search, 20, MAX_SCORE);

  let website = hasWebsite ? 50 : 20;
  website = clamp(website, 20, 65);

  let ai = 25;
  if (hasWebsite) ai += 8;
  if (hasType) ai += 5;
  ai = clamp(ai, 15, 55);

  const overall = clamp(
    Math.round(search * 0.3 + maps * 0.35 + website * 0.15 + ai * 0.2),
    20,
    MAX_SCORE,
  );

  return {
    overall,
    search: Math.round(search),
    maps: Math.round(maps),
    website: Math.round(website),
    ai: Math.round(ai),
    grade: gradeFromScore(overall),
  };
}
