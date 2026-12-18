// Plans shown in the Pricing section.
//
// PLACEHOLDER DATA. Prices and deliverables are stand-ins until the real
// packages are decided. Fill in `price`, replace each bracketed feature with
// the real deliverable, set SETUP_FEE (or leave it null to hide the setup
// box), then flip PLANS_ARE_PLACEHOLDER to false. While it is true:
//   - the Pricing section shows a "draft pricing" notice,
//   - no prices are written into structured data or page metadata.
// Do not quote these numbers anywhere else on the site; import them from here.

export const PLANS_ARE_PLACEHOLDER = true;

export type PlanId = "essentials" | "growth" | "powerhouse";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  /** Monthly price without the dollar sign, e.g. "1,200". */
  price: string;
  badge?: string;
  tone: "light" | "green" | "dark";
  features: string[];
};

/** One-time setup fee without the dollar sign, or null to hide the setup box. */
export const SETUP_FEE: string | null = "XXX";

/** Shown under the setup fee. Placeholder. */
export const SETUP_FEE_NOTE =
  "[What setup covers: brand and content strategy, account clean-up, first shoot day]";

export const PLANS: Plan[] = [
  {
    id: "essentials",
    name: "Essentials",
    tagline: "Stay active and look the part.",
    price: "X,XXX",
    tone: "light",
    features: [
      "[#] posts a month",
      "[#] Reels / TikToks a month",
      "[Platforms covered]",
      "[Community management scope]",
      "[Reporting and strategy cadence]",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "More content, more reach, paid behind it.",
    price: "X,XXX",
    badge: "Most popular",
    tone: "green",
    features: [
      "[#] posts a month",
      "[#] Reels / TikToks a month",
      "[Platforms covered]",
      "[Paid social scope]",
      "[Community management scope]",
      "[Reporting and strategy cadence]",
    ],
  },
  {
    id: "powerhouse",
    name: "Powerhouse",
    tagline: "A full content team for your business.",
    price: "X,XXX",
    badge: "Next level",
    tone: "dark",
    features: [
      "[#] posts a month",
      "[#] Reels / TikToks a month",
      "[On-site shoot days]",
      "[Platforms covered]",
      "[Paid social scope]",
      "[Reporting and strategy cadence]",
    ],
  },
];

export type CompareRow = { label: string } & Record<PlanId, string>;

/** Rows for the compare table. Placeholder values. */
export const COMPARE_ROWS: CompareRow[] = [
  {
    label: "Posts",
    essentials: "[#] a month",
    growth: "[#] a month",
    powerhouse: "[#] a month",
  },
  {
    label: "Short-form video",
    essentials: "[#] Reels / TikToks",
    growth: "[#] Reels / TikToks",
    powerhouse: "[#] Reels / TikToks",
  },
  {
    label: "Content shoots",
    essentials: "[Scope]",
    growth: "[Scope]",
    powerhouse: "[Scope]",
  },
  {
    label: "Community management",
    essentials: "[Scope]",
    growth: "[Scope]",
    powerhouse: "[Scope]",
  },
  {
    label: "Paid social",
    essentials: "[Scope]",
    growth: "[Scope]",
    powerhouse: "[Scope]",
  },
  {
    label: "Strategy and reporting",
    essentials: "[Cadence]",
    growth: "[Cadence]",
    powerhouse: "[Cadence]",
  },
];
