import type { ServiceId } from "../services";
import type {
  PostingFrequencyId,
  SocialPlatformId,
  VideoHabitId,
} from "./contract";

/** Public business details from the Places lookup. */
export type PlaceResult = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  phone: string | null;
  primaryType: string | null;
  mapsUrl: string;
  /** Postal code from the address components. Optional: older callers omit it. */
  postalCode?: string | null;
  /** Two-letter country code from the address components, e.g. "US". */
  countryCode?: string | null;
};

/** What the person typed into the report form. */
export type LeadInput = {
  businessName: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  challenge?: string;
  placeId?: string;
  /** Address text the form already had, used only as a ZIP fallback. */
  placeAddress?: string;
  /** "@handle" or a profile URL. Never fetched, only parsed. */
  socialHandle?: string;
  /** Undefined when an older cached page did not send it. */
  postingFrequency?: PostingFrequencyId;
  /** Undefined when an older cached page did not send it. */
  videoHabit?: VideoHabitId;
};

/**
 * Where we learned about a profile.
 * - website-link: a link on the business's own website home page.
 * - listed-website: the business lists this profile as its website.
 * - typed-handle: the person typed it into the form. We did not verify it.
 */
export type SocialSource = "website-link" | "listed-website" | "typed-handle";

export type PlatformPresence = {
  platform: SocialPlatformId;
  label: string;
  found: boolean;
  url: string | null;
  source: SocialSource | null;
};

/**
 * What we were able to check, so copy never claims more than that.
 * - checked: we read the website home page.
 * - no-website: the business has no website on record.
 * - is-social-profile: the listed website is itself a social profile.
 * - failed: the website did not load, or was not safe to fetch.
 */
export type WebsiteCheck =
  | "checked"
  | "no-website"
  | "is-social-profile"
  | "failed";

export type SocialPresence = {
  /** Always one entry per platform, in SOCIAL_PLATFORMS order. */
  platforms: PlatformPresence[];
  websiteCheck: WebsiteCheck;
  /** Host name of the website we tried to read, for display. */
  websiteHost: string | null;
};

export type AudienceUnknown = "platforms" | "postingFrequency" | "videoHabit";

/**
 * - found: at least one profile was found.
 * - assumed-one-platform: none found, but the person did not say they rarely
 *   post, so we assume they are active on one platform we could not see.
 * - none-found: none found and they rarely or never post.
 */
export type CoverageBasis = "found" | "assumed-one-platform" | "none-found";

export type AudiencePlatform = {
  platform: SocialPlatformId;
  label: string;
  /** Share of U.S. adults who say they use the platform (0 to 1). */
  adultShare: number;
  /** Share of the local social audience who use the platform (0 to 1). */
  audienceShare: number;
  found: boolean;
  source: SocialSource | null;
};

export type AudiencePeople = {
  zip: string;
  /** Adults 18+ in the ZIP code, rounded to two significant figures. */
  localAdults: number;
  /** Estimated adults who use at least one of the four platforms, rounded. */
  adultsOnSocial: number;
  /** Estimated adults on social the business is probably not reaching, rounded. */
  peopleMissed: number;
};

/** A modeled estimate. Never a reading of anyone's account analytics. */
export type AudienceEstimate = {
  /** Headline number: whole percent, rounded to the nearest 5. */
  missingPct: number;
  /** 100 - missingPct. */
  reachPct: number;
  /** Unrounded shares (0 to 1), after the floor and ceiling. */
  missingShare: number;
  reachShare: number;
  coverageShare: number;
  coverageBasis: CoverageBasis;
  activityFactor: number;
  formatFactor: number;
  /** Share of adults who use at least one of the four platforms. */
  socialShareOfAdults: number;
  confidence: "standard" | "lower";
  /** Inputs we did not have. Copy uses this to say so plainly. */
  unknowns: AudienceUnknown[];
  platforms: AudiencePlatform[];
  /** Only when a ZIP code and Census figure were available. */
  people: AudiencePeople | null;
  /** Plain-language lines for the "How we estimated this" note. */
  assumptions: string[];
};

export type Scores = {
  overall: number;
  grade: string;
  platformCoverage: number;
  postingConsistency: number;
  shortFormVideo: number;
  /** "Turning views into customers". */
  conversion: number;
};

export type WeakPoint = {
  weakPoint: string;
  impact: string;
  fix: string;
  /** Which of the four Breek services the fix belongs to. */
  service: ServiceId;
};

export type ReportCopy = {
  headline: string;
  momentum: string;
  weakPoints: WeakPoint[];
};

/** Everything the copy writer (model or fallback) is allowed to draw on. */
export type ReportFacts = {
  businessName: string;
  place: PlaceResult | null;
  social: SocialPresence;
  audience: AudienceEstimate;
  scores: Scores;
  postingFrequency?: PostingFrequencyId;
  videoHabit?: VideoHabitId;
};
