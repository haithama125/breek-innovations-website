// Shared contract between the report form (client) and /api/report-request
// (server). Client-safe: no server-only imports here.

export const SOCIAL_PLATFORMS = [
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
] as const;

export type SocialPlatformId = (typeof SOCIAL_PLATFORMS)[number]["id"];

/** "How often do you post?" One tap in the form. */
export const POSTING_FREQUENCIES = [
  { id: "rarely", label: "Rarely or never" },
  { id: "monthly", label: "A few times a month" },
  { id: "weekly", label: "About once a week" },
  { id: "several-weekly", label: "A few times a week" },
  { id: "daily", label: "Most days" },
] as const;

export type PostingFrequencyId = (typeof POSTING_FREQUENCIES)[number]["id"];

/** "Do you post Reels or TikToks?" One tap in the form. */
export const VIDEO_HABITS = [
  { id: "none", label: "Not yet" },
  { id: "sometimes", label: "Now and then" },
  { id: "regular", label: "Every week" },
] as const;

export type VideoHabitId = (typeof VIDEO_HABITS)[number]["id"];

/** Body POSTed to /api/report-request. */
export type ReportRequestPayload = {
  businessName: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  challenge: string;
  /** Optional. "@handle" or a profile URL for their main social account. */
  socialHandle?: string;
  /** Optional on the wire so older cached pages still submit. */
  postingFrequency?: PostingFrequencyId;
  /** Optional on the wire so older cached pages still submit. */
  videoHabit?: VideoHabitId;
  placeId?: string;
  placeAddress?: string;
  source?: string;
  page?: string;
  /** Honeypot. Must stay empty. */
  company_website?: string;
};

export function isPostingFrequencyId(v: unknown): v is PostingFrequencyId {
  return POSTING_FREQUENCIES.some((f) => f.id === v);
}

export function isVideoHabitId(v: unknown): v is VideoHabitId {
  return VIDEO_HABITS.some((f) => f.id === v);
}
