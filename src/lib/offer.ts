// The one place the social media offer's numbers live.
// Pricing, the FAQ, How it works and the home page's structured data all read from here.

export const OFFER = {
  name: "Social Media Management",
  /** Monthly price, digits only with commas. */
  monthlyPrice: "600",
  /** Posts per month. */
  postsPerMonth: "8",
  /** Platforms the posts go out on. */
  platforms: "Instagram & Facebook",
  /** Optional Meta ads management add-on, monthly service fee, digits only. */
  metaAdsPrice: "400",
  /** One-time setup fee, or "" for none. */
  setupFee: "" as string,
  /** Minimum commitment, or "" for month-to-month from day one. */
  minimumTerm: "3-month minimum" as string,
} as const;

/**
 * True while the numbers above are a suggestion awaiting approval.
 * Shows a "suggested pricing" banner above the plans. Set to false once confirmed.
 */
export const OFFER_IS_SUGGESTION = true;
