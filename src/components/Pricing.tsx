"use client";

import { useReportModal } from "./ReportModal";

type Tier = {
  id: "essentials" | "growth" | "powerhouse";
  name: string;
  tagline: string;
  price: string;
  badge?: string;
  features: string[];
  tone: "light" | "green" | "dark";
};

const TIERS: Tier[] = [
  {
    id: "essentials",
    name: "Essentials",
    tagline: "Get the basics right and stay visible.",
    price: "600",
    tone: "light",
    features: [
      "8 social posts a month",
      "Google profile upkeep, 4 Google posts, review replies",
      "Monthly AI visibility check",
      "Core dashboard: views, calls, directions, social stats",
      "Quarterly 30-minute strategy check-in",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Bring in more customers every month.",
    price: "1,200",
    badge: "Most popular",
    tone: "green",
    features: [
      "12 social posts + 2 Reels a month",
      "Get recommended by ChatGPT & Google: site fixes + 2 AI-ready local articles a month",
      "Meta ads management (Instagram & Facebook)",
      "Dashboard + ad spend vs. revenue, AI visibility score, competitor watch",
      "Monthly 45-minute strategy call",
    ],
  },
  {
    id: "powerhouse",
    name: "Powerhouse",
    tagline: "Marketing and operations, run as one system.",
    price: "2,000",
    badge: "Next level",
    tone: "dark",
    features: [
      "20 social posts + 4 Reels a month",
      "Full AI search program: 4 AI-ready local articles a month, competitor tracking, citations",
      "Meta + Google ads, monthly email/SMS campaign",
      "Full dashboard + AI assistant that knows your business, automations",
      "Calls every two weeks, quarterly growth plan, priority support",
    ],
  },
];

const COMPARE_ROWS: { label: string; essentials: string; growth: string; powerhouse: string }[] = [
  {
    label: "Social posts",
    essentials: "8 a month",
    growth: "12 a month + 2 Reels",
    powerhouse: "20 a month + 4 Reels",
  },
  {
    label: "Google & Maps",
    essentials: "Profile upkeep, 4 Google posts, review replies",
    growth: "+ listings kept in sync everywhere",
    powerhouse: "+ monthly review-growth campaign",
  },
  {
    label: "GEO (AI search)",
    essentials: "Monthly AI visibility check",
    growth: "Site fixes + 2 AI-ready local articles a month",
    powerhouse: "Full program: 4 AI-ready articles a month, competitor tracking, citations",
  },
  {
    label: "Paid ads",
    essentials: "—",
    growth: "Meta ads (Instagram & Facebook)",
    powerhouse: "Meta + Google ads, email/SMS campaign",
  },
  {
    label: "Dashboard",
    essentials: "Views, calls, directions, social stats",
    growth: "+ ad spend vs. revenue, AI visibility, competitor watch",
    powerhouse: "+ AI assistant that knows your business, automations",
  },
  {
    label: "Strategy",
    essentials: "Quarterly 30-min check-in",
    growth: "Monthly 45-min call",
    powerhouse: "Calls every 2 weeks, quarterly plan, priority support",
  },
];

export function Pricing() {
  const report = useReportModal();

  return (
    <section id="pricing" className="border-t border-[#E6EBE4] bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
        <div data-reveal="0" className="mx-auto mb-8 max-w-[760px] text-center md:mb-10">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
            Plans
          </p>
          <h2
            className="m-0 font-display font-bold"
            style={{
              fontSize: "clamp(34px, 4.6vw, 60px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            One service. Three ways to grow.
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            Every plan gets you found on Google, Maps and AI, includes your operations
            dashboard, and comes with real strategy, not just posts.
          </p>
        </div>

        <div
          data-reveal="100"
          className="mx-auto mb-10 flex max-w-[680px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#DCE3DA] bg-[#F1F5EF] px-6 py-4 text-center"
        >
          <p className="text-[15.5px] font-semibold text-[#13201A]">
            One-time setup: $750
          </p>
          <p className="text-[13.5px] text-[#4D5A51]">
            Covers initial research report, custom dashboard setup, Google Business Profile,
            listings cleanup, and making your site AI-readable. Waived on Powerhouse with a
            6-month plan · 3-month minimum on all plans.
          </p>
        </div>

        <div
          className="grid items-stretch gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          {TIERS.map((tier, i) => (
            <TierCard
              key={tier.id}
              tier={tier}
              revealDelay={i * 100}
              onClick={() => report.open({ source: `pricing-${tier.id}` })}
            />
          ))}
        </div>

        <div data-reveal="300" className="mt-16 md:mt-24">
          <h3
            className="mb-6 text-center font-display font-bold md:mb-8"
            style={{
              fontSize: "clamp(26px, 3vw, 36px)",
              letterSpacing: "-0.03em",
            }}
          >
            Compare plans
          </h3>
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
}

function TierCard({
  tier,
  revealDelay,
  onClick,
}: {
  tier: Tier;
  revealDelay: number;
  onClick: () => void;
}) {
  const isGreen = tier.tone === "green";
  const isDark = tier.tone === "dark";
  const bg = isGreen ? "bg-[#1A402C]" : isDark ? "bg-[#0A1610]" : "border border-[#DCE3DA] bg-white";
  const textMain = isGreen || isDark ? "text-[#F0F4EF]" : "text-[#13201A]";
  const textMuted = isGreen ? "text-[#C9D6CD]" : isDark ? "text-[#9FB8A7]" : "text-[#4D5A51]";
  const bulletColor = isGreen ? "text-[#9FD0AE]" : isDark ? "text-[#9FD0AE]" : "text-[#2E6B47]";
  const badgeBg = isGreen
    ? "bg-[#9FD0AE] text-[#123222]"
    : isDark
      ? "bg-[#F0F4EF] text-[#0A1610]"
      : "bg-[#E3EEE4] text-[#123222]";
  const ctaClass = isGreen
    ? "bg-[#F0F4EF] text-[#123222] hover:bg-white"
    : isDark
      ? "bg-[#F0F4EF] text-[#0A1610] hover:bg-white"
      : "bg-[#F1F5EF] text-[#13201A] hover:bg-[#E3EEE4]";

  return (
    <article
      data-reveal={String(revealDelay)}
      className={`flex min-w-0 flex-col rounded-3xl px-6 py-7 md:px-7 md:py-8 ${bg} ${textMain}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[26px] font-bold tracking-[-0.025em]">{tier.name}</h3>
        {tier.badge && (
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-[3px] text-[11px] font-bold uppercase tracking-wider ${badgeBg}`}
          >
            {tier.badge}
          </span>
        )}
      </div>
      <p className={`mt-1.5 text-[14.5px] ${textMuted}`}>{tier.tagline}</p>

      <div className="mt-6 flex items-end gap-1">
        <span
          className="font-display font-bold leading-none"
          style={{ fontSize: "clamp(44px, 4.5vw, 56px)", letterSpacing: "-0.04em" }}
        >
          ${tier.price}
        </span>
        <span className={`pb-1.5 text-[16px] ${textMuted}`}>/month</span>
      </div>

      <ul className="mt-7 flex-1 space-y-3.5">
        {tier.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-[14.5px] leading-[1.5]">
            <span className={`mt-0.5 shrink-0 ${bulletColor}`} aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8.5L6.5 12L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onClick}
        className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3.5 text-[15px] font-bold transition-colors ${ctaClass}`}
      >
        Get your free report
      </button>
    </article>
  );
}

function ComparisonTable() {
  const headerBase =
    "px-5 py-4 text-left align-middle font-display text-[16px] font-bold tracking-[-0.02em]";
  return (
    <div className="overflow-x-auto rounded-3xl border border-[#DCE3DA] bg-white">
      <table className="w-full min-w-[720px] border-collapse text-[14.5px]">
        <thead>
          <tr className="border-b border-[#DCE3DA] bg-[#F5F6F0]">
            <th className={`${headerBase} text-[#6B776F]`} />
            <th className={`${headerBase} text-[#13201A]`}>
              Essentials <span className="text-[#6B776F] font-mono text-[12px]">· $600</span>
            </th>
            <th className={`${headerBase} text-[#2E6B47]`}>
              Growth <span className="text-[#6B776F] font-mono text-[12px]">· $1,200</span>
            </th>
            <th className={`${headerBase} text-[#13201A]`}>
              Powerhouse <span className="text-[#6B776F] font-mono text-[12px]">· $2,000</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARE_ROWS.map((row, i) => (
            <tr
              key={row.label}
              className={i < COMPARE_ROWS.length - 1 ? "border-b border-[#EDF1EC]" : ""}
            >
              <td className="px-5 py-5 font-semibold text-[#13201A] align-top">{row.label}</td>
              <td className="px-5 py-5 text-[#4D5A51] align-top">{row.essentials}</td>
              <td className="px-5 py-5 text-[#4D5A51] align-top">{row.growth}</td>
              <td className="px-5 py-5 text-[#4D5A51] align-top">{row.powerhouse}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
