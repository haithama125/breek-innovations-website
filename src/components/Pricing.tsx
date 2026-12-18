"use client";

import { useReportModal } from "./ReportModal";
import {
  COMPARE_ROWS,
  PLANS,
  PLANS_ARE_PLACEHOLDER,
  SETUP_FEE,
  SETUP_FEE_NOTE,
  type Plan,
} from "@/lib/plans";
import { REPORT_CTA_LABEL_LONG } from "@/lib/site";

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
            className="m-0 text-balance font-display font-bold"
            style={{
              fontSize: "clamp(34px, 4.6vw, 60px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Pick how much you want off your plate.
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            Each plan is a different mix of the same work: short-form video, posting and
            replying on your pages, ads on Instagram and Facebook, and a clear report on
            what it brought in.
          </p>
          {PLANS_ARE_PLACEHOLDER && (
            <p className="mt-6 inline-flex flex-col items-center gap-y-0.5 rounded-2xl border border-[#DCE3DA] bg-[#F1F5EF] px-4 py-1.5 font-mono text-[11px] uppercase leading-[1.6] tracking-[0.14em] text-[#2E6B47] sm:flex-row sm:gap-x-2 sm:rounded-full">
              {/* Two parts: stacked on phones so it never breaks mid-phrase, one pill from sm up. */}
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C8A62]" />
                Draft pricing.
              </span>{" "}
              <span className="whitespace-nowrap">Final packages coming soon.</span>
            </p>
          )}
        </div>

        {SETUP_FEE !== null && (
          <div
            data-reveal="100"
            className="mx-auto mb-10 flex max-w-[680px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#DCE3DA] bg-[#F1F5EF] px-6 py-4 text-center"
          >
            <p className="text-[15.5px] font-semibold text-[#13201A]">
              One-time setup: ${SETUP_FEE}
            </p>
            <p className="text-[13.5px] leading-[1.55] text-[#4D5A51]">{SETUP_FEE_NOTE}</p>
          </div>
        )}

        {/* 1 column on phones, 2 on tablets (the odd last card spans both), 3 side by side on desktop. */}
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              revealDelay={i * 100}
              className={
                i === PLANS.length - 1 && PLANS.length % 2 === 1 ? "md:col-span-2 lg:col-span-1" : ""
              }
              onClick={() => report.open({ source: `pricing-${plan.id}` })}
            />
          ))}
        </div>

        <p
          data-reveal="200"
          className="mx-auto mt-7 max-w-[720px] text-center text-[13.5px] leading-[1.6] text-[#6B776F]"
        >
          3-month minimum on all plans, then month-to-month with 30 days notice. You own
          your accounts and your content. Ad spend is separate and paid by you directly.
        </p>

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

function PlanCard({
  plan,
  revealDelay,
  className = "",
  onClick,
}: {
  plan: Plan;
  revealDelay: number;
  className?: string;
  onClick: () => void;
}) {
  const isGreen = plan.tone === "green";
  const isDark = plan.tone === "dark";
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
      className={`flex min-w-0 flex-col rounded-3xl px-6 py-7 md:px-7 md:py-8 ${bg} ${textMain} ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[26px] font-bold tracking-[-0.025em]">{plan.name}</h3>
        {plan.badge && (
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-[3px] text-[11px] font-bold uppercase tracking-wider ${badgeBg}`}
          >
            {plan.badge}
          </span>
        )}
      </div>
      {/* Between lg and xl the cards are narrow enough that a tagline can take two lines;
          reserve the space so the prices stay level across the three cards. */}
      <p className={`mt-1.5 text-[14.5px] leading-[1.5] lg:max-xl:min-h-[44px] ${textMuted}`}>
        {plan.tagline}
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-x-1">
        <span
          className="font-display font-bold leading-none"
          style={{ fontSize: "clamp(44px, 4.5vw, 56px)", letterSpacing: "-0.04em" }}
        >
          ${plan.price}
        </span>
        <span className={`pb-1.5 text-[16px] ${textMuted}`}>/month</span>
      </div>

      <ul className="mt-7 flex-1 space-y-3.5">
        {plan.features.map((feature, i) => (
          <li key={`${i}-${feature}`} className="flex gap-2.5 text-[14.5px] leading-[1.5]">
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
            <span className="min-w-0 [overflow-wrap:anywhere]">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onClick}
        className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3.5 text-[15px] font-bold transition-colors ${ctaClass}`}
      >
        {REPORT_CTA_LABEL_LONG}
      </button>
    </article>
  );
}

function planAccent(plan: Plan) {
  return plan.tone === "green" ? "text-[#2E6B47]" : "text-[#13201A]";
}

function ComparisonTable() {
  const headerBase =
    "px-5 py-4 text-left align-middle font-display text-[16px] font-bold tracking-[-0.02em]";
  const colWidth = `${Math.floor(78 / PLANS.length)}%`;

  return (
    <>
      {/* Phones: one block per row, plans stacked, so nothing scrolls sideways. */}
      <div className="overflow-hidden rounded-3xl border border-[#DCE3DA] bg-white md:hidden">
        <div
          className="grid gap-x-3 border-b border-[#DCE3DA] bg-[#F5F6F0] px-5 py-4"
          style={{ gridTemplateColumns: `repeat(${PLANS.length}, minmax(0, 1fr))` }}
        >
          {PLANS.map((plan) => (
            <p key={plan.id} className="m-0 min-w-0">
              <span
                className={`block truncate font-display text-[14.5px] font-bold tracking-[-0.02em] ${planAccent(plan)}`}
              >
                {plan.name}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[11.5px] text-[#6B776F]">
                ${plan.price}
              </span>
            </p>
          ))}
        </div>
        {COMPARE_ROWS.map((row, i) => (
          <div
            key={row.label}
            className={`px-5 py-5 ${i < COMPARE_ROWS.length - 1 ? "border-b border-[#EDF1EC]" : ""}`}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
              {row.label}
            </p>
            <dl className="mt-3 space-y-2.5">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-3 text-[14.5px] leading-[1.5]"
                >
                  <dt className={`font-semibold ${planAccent(plan)}`}>{plan.name}</dt>
                  <dd className="m-0 text-[#4D5A51] [overflow-wrap:anywhere]">{row[plan.id]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {/* Tablets and up: the full table. */}
      <div className="hidden overflow-x-auto rounded-3xl border border-[#DCE3DA] bg-white md:block">
        <table className="w-full min-w-[680px] table-fixed border-collapse text-[14.5px]">
          <colgroup>
            <col />
            {PLANS.map((plan) => (
              <col key={plan.id} style={{ width: colWidth }} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-[#DCE3DA] bg-[#F5F6F0]">
              <th scope="col" className={`${headerBase} text-[#6B776F]`}>
                <span className="sr-only">What is included</span>
              </th>
              {PLANS.map((plan) => (
                <th key={plan.id} scope="col" className={`${headerBase} ${planAccent(plan)}`}>
                  <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span>{plan.name}</span>{" "}
                    <span className="whitespace-nowrap font-mono text-[12px] font-normal tracking-normal text-[#6B776F]">
                      ${plan.price}
                    </span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row, i) => (
              <tr
                key={row.label}
                className={i < COMPARE_ROWS.length - 1 ? "border-b border-[#EDF1EC]" : ""}
              >
                <th
                  scope="row"
                  className="px-5 py-5 text-left align-top font-semibold text-[#13201A]"
                >
                  {row.label}
                </th>
                {PLANS.map((plan) => (
                  <td key={plan.id} className="px-5 py-5 align-top text-[#4D5A51]">
                    {row[plan.id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
