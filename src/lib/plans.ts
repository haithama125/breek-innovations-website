// Plans shown in the Pricing section, the /pricing/ page and structured data.
//
// Growth is the main package: $2,500 a month for 10 videos, posting, editing,
// ads management, ideation and strategy calls. Essentials and Powerhouse are
// built around it. Do not quote these numbers anywhere else on the site;
// import them from here.
//
// Set PLANS_ARE_PLACEHOLDER back to true to show a "draft pricing" notice and
// keep prices out of structured data while packages are being changed.

export const PLANS_ARE_PLACEHOLDER = false;

export type PlanId = "essentials" | "growth" | "powerhouse";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  /** Monthly price without the dollar sign, e.g. "1,200". */
  price: string;
  /** Short-form videos made each month. */
  videos: number;
  badge?: string;
  tone: "light" | "green" | "dark";
  features: string[];
};

/** One-time setup fee without the dollar sign, or null to hide the setup box. */
export const SETUP_FEE: string | null = null;

/** Shown under the setup fee when there is one. */
export const SETUP_FEE_NOTE =
  "Covers brand and content strategy, account clean-up and your first shoot.";

/** Contract terms, written once so every page says the same thing. */
export const PLAN_TERMS =
  "3-month minimum on all plans, then month-to-month with 30 days notice. You own your accounts and your content. Ad spend is separate and paid by you directly.";

export const PLANS: Plan[] = [
  {
    id: "essentials",
    name: "Essentials",
    tagline: "Stay active and look the part.",
    price: "1,500",
    videos: 6,
    tone: "light",
    features: [
      "6 short-form videos a month",
      "Editing, captions and cover frames",
      "Posting on Instagram and Facebook",
      "Content ideas planned for you each month",
      "One strategy call a month",
      "Monthly results report",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "More content, more reach, ads behind it.",
    price: "2,500",
    videos: 10,
    badge: "Recommended",
    tone: "green",
    features: [
      "10 short-form videos a month",
      "Editing, captions and cover frames",
      "Posting on Instagram, Facebook, TikTok and YouTube",
      "Ads management on Instagram and Facebook",
      "Content ideas and scripts each month",
      "Marketing strategy calls and meetings",
      "Monthly results report",
    ],
  },
  {
    id: "powerhouse",
    name: "Powerhouse",
    tagline: "A full content team for your business.",
    price: "4,500",
    videos: 20,
    tone: "dark",
    features: [
      "20 short-form videos a month",
      "Editing, captions and cover frames, with priority turnaround",
      "Posting on Instagram, Facebook, TikTok and YouTube",
      "Ads management with retargeting and monthly creative testing",
      "Content ideas, scripts and a quarterly campaign plan",
      "Weekly marketing strategy calls",
      "Monthly results report, with a mid-month check-in",
    ],
  },
];

export type CompareRow = { label: string } & Record<PlanId, string>;

/** Rows for the compare table. */
export const COMPARE_ROWS: CompareRow[] = [
  {
    label: "Short-form video",
    essentials: "6 videos a month",
    growth: "10 videos a month",
    powerhouse: "20 videos a month",
  },
  {
    label: "Editing",
    essentials: "Editing, captions and cover frames",
    growth: "Editing, captions and cover frames",
    powerhouse: "Same, with priority turnaround",
  },
  {
    label: "Posting",
    essentials: "Instagram and Facebook",
    growth: "Instagram, Facebook, TikTok and YouTube",
    powerhouse: "Instagram, Facebook, TikTok and YouTube",
  },
  {
    label: "Ads management",
    essentials: "Not included",
    growth: "Instagram and Facebook ads, managed for you",
    powerhouse: "Adds retargeting and monthly creative testing",
  },
  {
    label: "Ideation",
    essentials: "Monthly content ideas",
    growth: "Monthly ideas and scripts",
    powerhouse: "Ideas, scripts and a quarterly campaign plan",
  },
  {
    label: "Strategy calls",
    essentials: "One call a month",
    growth: "Strategy calls and meetings each month",
    powerhouse: "Weekly calls",
  },
  {
    label: "Reporting",
    essentials: "Monthly report",
    growth: "Monthly report",
    powerhouse: "Monthly report and a mid-month check-in",
  },
];

/** "1,500" -> 1500, for structured data. */
export function planPriceNumber(plan: Plan): number {
  return Number(plan.price.replace(/,/g, ""));
}

/** The lowest monthly price, formatted with the dollar sign, e.g. "$1,500". */
export const PLANS_FROM_PRICE = `$${
  PLANS.reduce((low, plan) => (planPriceNumber(plan) < planPriceNumber(low) ? plan : low)).price
}`;
