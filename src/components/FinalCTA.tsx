"use client";

import { REPORT_NAME } from "@/lib/site";
import { ReportSearchBar } from "./ReportSearchBar";

export function FinalCTA() {
  return (
    <section id="contact" className="px-5 pb-6 pt-4 md:px-7 md:pb-7 md:pt-6">
      <div
        data-reveal="0"
        className="relative mx-auto max-w-[1240px] overflow-hidden px-6 py-16 text-center text-[#F0F4EF] md:px-8 md:py-[110px]"
        style={{
          borderRadius: "28px",
          background:
            "radial-gradient(90% 120% at 50% 100%, #4A8A61 0%, #245638 45%, #123222 100%)",
        }}
      >
        <h2
          className="mx-auto mb-4 max-w-[900px] text-balance font-display font-bold md:mb-5"
          style={{
            fontSize: "clamp(32px, 5.6vw, 72px)",
            lineHeight: 1.03,
            letterSpacing: "-0.04em",
          }}
        >
          See how much of your local audience you&apos;re missing.
        </h2>
        <p className="mx-auto mb-7 mt-0 max-w-[560px] text-pretty text-[15.5px] leading-[1.5] text-[#C9D6CD] md:mb-9 md:text-lg">
          Your free {REPORT_NAME}, in your inbox in 5 minutes.
        </p>
        <div className="mx-auto max-w-[560px]">
          <ReportSearchBar source="final-cta" />
        </div>
        <p className="mx-auto mb-0 mt-5 max-w-[470px] text-pretty text-[13px] leading-[1.55] text-[#9FB8A7] md:mt-6">
          It is an estimate, worked out from which platforms you are on, how
          often you post and whether you post short-form video. No logins
          needed.
        </p>
      </div>
    </section>
  );
}
