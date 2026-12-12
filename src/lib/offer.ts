// The one place the social media offer's numbers live.
// Every value in [BRACKETS] is a placeholder waiting on the real number.
// Pricing, the FAQ, How it works and the home page's structured data all read from here.

export const OFFER = {
  name: "Social Media Management",
  /** Monthly price, digits only with commas, e.g. "800". */
  monthlyPrice: "[PRICE]",
  /** Posts per month, e.g. "12". */
  postsPerMonth: "[POSTS]",
  /** Platforms the posts go out on. */
  platforms: "Instagram & Facebook",
  /** Optional Meta ads management add-on, monthly service fee, digits only. */
  metaAdsPrice: "[META ADS PRICE]",
  /** One-time setup fee, or "" for none. */
  setupFee: "[SETUP FEE]",
  /** Minimum commitment, or "" for month-to-month from day one. */
  minimumTerm: "[MINIMUM TERM, e.g. 3-month minimum]",
} as const;

/** True once every placeholder above has a real value. */
export const OFFER_IS_FINAL = !Object.values(OFFER).some((v) => v.includes("["));
