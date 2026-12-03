"use client";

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
          className="mx-auto mb-4 max-w-[820px] text-balance font-display font-bold md:mb-5"
          style={{
            fontSize: "clamp(32px, 6vw, 80px)",
            lineHeight: 1.03,
            letterSpacing: "-0.04em",
          }}
        >
          See how locals find your business.
        </h2>
        <p className="m-0 mb-7 text-[15.5px] text-[#C9D6CD] md:mb-9 md:text-lg">
          Free visibility report across Google, Maps and AI. In your inbox in 5 minutes.
        </p>
        <div className="mx-auto max-w-[560px]">
          <ReportSearchBar source="final-cta" />
        </div>
      </div>
    </section>
  );
}
