"use client";

import { useReportModal } from "./ReportModal";
import { OFFER, OFFER_IS_SUGGESTION } from "@/lib/offer";

const CORE_FEATURES = [
  `${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}`,
  "Monthly content calendar you approve in a few minutes",
  "Captions, hashtags and scheduling handled for you",
  "Monthly report: reach, engagement and follower growth",
];

const ADS_FEATURES = [
  "Instagram & Facebook ad campaigns set up and run for you",
  "Targeting, creative and budget changes every month",
  "Ad results added to your monthly report",
  "You fund the ad budget directly and set the cap",
];

export function Pricing() {
  const report = useReportModal();

  return (
    <section id="pricing" className="border-t border-[#E6EBE4] bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
        <div data-reveal="0" className="mx-auto mb-10 max-w-[760px] text-center md:mb-12">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
            Pricing
          </p>
          <h2
            className="m-0 font-display font-bold"
            style={{
              fontSize: "clamp(34px, 4.6vw, 60px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            One simple plan. Add ads when you&apos;re ready.
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            A set number of posts every month, made and scheduled for you. Add Meta ads
            management if you want paid reach on top.
          </p>
        </div>

        {OFFER_IS_SUGGESTION && (
          <p className="mx-auto mb-6 max-w-[680px] rounded-2xl border border-dashed border-[#C9A227] bg-[#FFF8E1] px-5 py-3 text-center text-[13.5px] font-semibold text-[#6B5200]">
            Suggested pricing for review. Not final.
          </p>
        )}

        <div
          className="mx-auto grid max-w-[960px] items-stretch gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <PlanCard
            revealDelay={0}
            tone="green"
            name={OFFER.name}
            tagline="Stay consistent on social without lifting a finger."
            price={OFFER.monthlyPrice}
            features={CORE_FEATURES}
            cta="Get your free report"
            onClick={() => report.open({ source: "pricing-smma" })}
          />
          <PlanCard
            revealDelay={100}
            tone="light"
            name="Meta ads management"
            badge="Optional add-on"
            tagline="Paid reach on Instagram and Facebook, run for you."
            price={OFFER.metaAdsPrice}
            pricePrefix="+"
            features={ADS_FEATURES}
            cta="Ask about ads"
            onClick={() => report.open({ source: "pricing-meta-ads" })}
          />
        </div>

        {(OFFER.setupFee || OFFER.minimumTerm) && (
          <p
            data-reveal="200"
            className="mx-auto mt-8 max-w-[680px] text-center text-[13.5px] text-[#4D5A51]"
          >
            {OFFER.setupFee && <>One-time setup: ${OFFER.setupFee}. </>}
            {OFFER.minimumTerm && <>{OFFER.minimumTerm}. </>}
            Ad spend is paid directly to Meta and isn&apos;t included in the service fee.
          </p>
        )}
      </div>
    </section>
  );
}

function PlanCard({
  name,
  tagline,
  price,
  pricePrefix,
  badge,
  features,
  tone,
  cta,
  revealDelay,
  onClick,
}: {
  name: string;
  tagline: string;
  price: string;
  pricePrefix?: string;
  badge?: string;
  features: string[];
  tone: "light" | "green";
  cta: string;
  revealDelay: number;
  onClick: () => void;
}) {
  const isGreen = tone === "green";
  const bg = isGreen ? "bg-[#1A402C]" : "border border-[#DCE3DA] bg-white";
  const textMain = isGreen ? "text-[#F0F4EF]" : "text-[#13201A]";
  const textMuted = isGreen ? "text-[#C9D6CD]" : "text-[#4D5A51]";
  const bulletColor = isGreen ? "text-[#9FD0AE]" : "text-[#2E6B47]";
  const badgeBg = isGreen ? "bg-[#9FD0AE] text-[#123222]" : "bg-[#E3EEE4] text-[#123222]";
  const ctaClass = isGreen
    ? "bg-[#F0F4EF] text-[#123222] hover:bg-white"
    : "bg-[#F1F5EF] text-[#13201A] hover:bg-[#E3EEE4]";

  return (
    <article
      data-reveal={String(revealDelay)}
      className={`flex min-w-0 flex-col rounded-3xl px-6 py-7 md:px-7 md:py-8 ${bg} ${textMain}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[26px] font-bold tracking-[-0.025em]">{name}</h3>
        {badge && (
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-[3px] text-[11px] font-bold uppercase tracking-wider ${badgeBg}`}
          >
            {badge}
          </span>
        )}
      </div>
      <p className={`mt-1.5 text-[14.5px] ${textMuted}`}>{tagline}</p>

      <div className="mt-6 flex items-end gap-1">
        <span
          className="font-display font-bold leading-none"
          style={{ fontSize: "clamp(40px, 4.5vw, 56px)", letterSpacing: "-0.04em" }}
        >
          {pricePrefix}${price}
        </span>
        <span className={`pb-1.5 text-[16px] ${textMuted}`}>/month</span>
      </div>

      <ul className="mt-7 flex-1 space-y-3.5">
        {features.map((f) => (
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
        {cta}
      </button>
    </article>
  );
}
