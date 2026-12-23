import type { ReactNode } from "react";
import Image from "next/image";
import { SOCIAL_PLATFORMS } from "@/lib/report/contract";
import { SERVICES, type ServiceId } from "@/lib/services";

const ICONS: Record<ServiceId, ReactNode> = {
  // A phone-shaped frame with a play button.
  "short-form-video": (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="7.5" y="3.5" width="13" height="21" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12.2 10.9v6.2a.5.5 0 0 0 .77.42l4.7-3.1a.5.5 0 0 0 0-.84l-4.7-3.1a.5.5 0 0 0-.77.42Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // A calendar with a tick: planned and posted.
  "social-management": (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="4.5" y="6" width="19" height="17.5" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4.5 11.5h19M9.5 3.8v4M18.5 3.8v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M10.3 17.2l2.6 2.5 4.8-4.9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  // A megaphone.
  "paid-social": (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.6v4.8a1.4 1.4 0 0 0 1.4 1.4h3.4l8.5 4.3a.8.8 0 0 0 1.2-.7V6.6a.8.8 0 0 0-1.2-.7l-8.5 4.3H5.9a1.4 1.4 0 0 0-1.4 1.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 10.2v7.6M22.4 11.2a4.2 4.2 0 0 1 0 5.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  // Bars with a line climbing over them.
  "strategy-reporting": (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M4.5 23.5h19M8 23.5v-5M14 23.5v-8.5M20 23.5V12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 12.5l5-4.2 4 2.4 7-6.2M18 4.5h4v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function WhatYouGet() {
  return (
    <section id="services" className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
      <div data-reveal="0" className="mb-10 max-w-[760px] md:mb-14">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
          What we do
        </p>
        <h2
          className="m-0 text-balance font-display font-bold"
          style={{
            fontSize: "clamp(34px, 4.4vw, 56px)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          Your social media, planned, filmed and posted for you.
        </h2>
        <p className="mt-5 max-w-[620px] text-[17px] leading-[1.55] text-[#4D5A51]">
          One team does all four, so your pages stay busy and bring in local
          customers while you run the business.
        </p>
      </div>

      {/* 1 column on phones, 2x2 on tablets, 4 across on wide screens. */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((service, i) => (
          <article
            key={service.id}
            data-reveal={String(i * 100)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3DA] bg-white transition hover:border-[#2E6B47] hover:shadow-[0_18px_40px_rgba(19,32,26,0.08)]"
          >
            {/* Decorative illustration, generated for the brand. The heading
                below says what the service is, so it carries no alt text. */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#DCEBDD] sm:aspect-[16/10] xl:aspect-[4/3]">
              <Image
                src={`/services/${service.id}.jpg`}
                alt=""
                fill
                sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-7 xl:p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3EEE4] text-[#2E6B47]">
                {ICONS[service.id]}
              </div>
              <span
                className="font-mono text-[11px] tracking-[0.14em] text-[#9FB8A7]"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
              {service.tag}
            </div>
            <h3
              className="mt-2 text-balance font-display text-[24px] font-bold leading-[1.12] text-[#13201A] xl:text-[22px]"
              style={{ letterSpacing: "-0.02em" }}
            >
              {service.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">
              {service.body}
            </p>
            </div>
          </article>
        ))}
      </div>

      <div
        data-reveal="0"
        className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-8"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B776F]">
          Where we post
        </span>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {SOCIAL_PLATFORMS.map((platform) => (
            <li
              key={platform.id}
              className="rounded-full border border-[#DCE3DA] bg-[#F1F5EF] px-3 py-1.5 text-[13px] font-medium text-[#13201A] sm:px-3.5 sm:text-[13.5px]"
            >
              {platform.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
