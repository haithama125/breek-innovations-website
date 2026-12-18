"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SOCIAL_PLATFORMS, type SocialPlatformId } from "@/lib/report/contract";
import { REPORT_NAME } from "@/lib/site";

export type GenerationPlace = {
  id: string;
  name: string;
  address: string;
  rating: number | null;
  reviewCount: number | null;
  website: string | null;
  phone: string | null;
  primaryType: string | null;
  mapsUrl: string;
};

const STAGE_COUNT = 5;
const STAGE_DURATION_MS = 2600;
const EXIT_MS = 420;
export const MIN_GENERATION_MS = STAGE_DURATION_MS * STAGE_COUNT;

// This screen plays BEFORE the form. At this point we have looked up the
// business and nothing else: no account has been read and nothing is scored.
// Every stage below says what the report will cover, never what it found.
const STAGE_TITLES: string[] = [
  "Finding your business",
  "Lining up the four platforms",
  "Sizing your local audience",
  "Setting up your scorecard",
  "Preparing your report",
];

/** The four sub-scores, named the way the report names them. */
const SUB_SCORES = [
  "Platform coverage",
  "Posting consistency",
  "Short-form video",
  "Turning views into customers",
] as const;

const REPORT_CONTENTS = [
  "How much of your local audience you may be missing",
  "Your score and letter grade",
  "Four sub-scores",
  "What is already working",
  "Your top 3 fixes",
] as const;

export function ReportGenerationOverlay({
  businessName,
  place,
  onComplete,
}: {
  businessName: string;
  place: GenerationPlace | null;
  onComplete?: () => void;
}) {
  const [stageIndex, setStageIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // The parent hands over a new function on every render, and it re-renders
  // when the business lookup comes back. Keeping the latest one in a ref lets
  // the stage timers below be set once. If they depended on the function they
  // would restart mid-way, and a slow lookup would send the stages backwards.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const timeouts: number[] = [];
    for (let i = 1; i < STAGE_COUNT; i++) {
      timeouts.push(
        window.setTimeout(() => setStageIndex(i), STAGE_DURATION_MS * i),
      );
    }
    const exitStartId = window.setTimeout(() => {
      setIsExiting(true);
    }, STAGE_DURATION_MS * STAGE_COUNT);
    const completeId = window.setTimeout(() => {
      onCompleteRef.current?.();
    }, STAGE_DURATION_MS * STAGE_COUNT + EXIT_MS);
    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(exitStartId);
      window.clearTimeout(completeId);
    };
  }, []);

  // Take focus so a screen reader announces the screen and the page behind
  // it is not what the keyboard is acting on.
  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  const displayName = place?.name || businessName || "your business";
  const currentTitle = STAGE_TITLES[stageIndex];

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Preparing your ${REPORT_NAME}`}
      tabIndex={-1}
      className={`generation-root fixed inset-0 z-[110] flex flex-col bg-[#F5F6F0] outline-none ${
        isExiting ? "is-exiting" : ""
      }`}
    >
      <div className="flex-shrink-0 border-b border-[#DCE3DA] bg-white/85 px-5 py-4 backdrop-blur md:px-10 md:py-5">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3.5">
          <span
            className="font-display text-[16px] font-bold tracking-[-0.02em] text-[#13201A] md:text-[18px]"
          >
            breek
          </span>
          <StageProgress index={stageIndex} />
        </div>
      </div>

      {/* The pictures repeat what the title below says, so they are hidden
          from assistive tech. Only the title is announced, once per stage. */}
      <div
        aria-hidden="true"
        className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-6 md:px-10 md:py-10"
      >
        <div
          key={stageIndex}
          className="generation-stage-enter relative mx-auto w-full max-w-[760px]"
        >
          {stageIndex === 0 && <ProfileStage displayName={displayName} place={place} />}
          {stageIndex === 1 && <PlatformsStage />}
          {stageIndex === 2 && <AudienceStage displayName={displayName} />}
          {stageIndex === 3 && <ScorecardStage />}
          {stageIndex === 4 && <ReportStage />}
        </div>
      </div>

      <div className="flex-shrink-0 border-t border-[#DCE3DA] bg-white px-5 py-5 md:px-10 md:py-6">
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mx-auto max-w-[1240px]"
        >
          <p className="m-0 mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E6B47]">
            Step {stageIndex + 1} of {STAGE_COUNT}
          </p>
          <h2 className="m-0 font-display text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#13201A] md:text-[26px]">
            {currentTitle}
          </h2>
        </div>
      </div>

      <style jsx>{`
        .generation-stage-enter {
          animation: stageEnter 540ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes stageEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        .generation-root {
          transition:
            background-color ${EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1),
            backdrop-filter ${EXIT_MS}ms ease;
        }
        .generation-root > * {
          transition:
            opacity 320ms ease,
            transform ${EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .generation-root.is-exiting {
          background-color: rgba(10, 20, 14, 0.52);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .generation-root.is-exiting > * {
          opacity: 0;
          transform: translateY(6px);
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .generation-stage-enter {
            animation: none;
          }
          .generation-root,
          .generation-root > * {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}

function StageProgress({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: STAGE_COUNT }).map((_, i) => {
        const past = i < index;
        const current = i === index;
        return (
          <div
            key={i}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E6EBE4]"
          >
            <div
              className="generation-bar-fill h-full rounded-full bg-[#2E6B47]"
              data-state={past ? "past" : current ? "current" : "future"}
            />
          </div>
        );
      })}

      <style jsx>{`
        .generation-bar-fill {
          width: 0%;
        }
        .generation-bar-fill[data-state="past"] {
          width: 100%;
        }
        .generation-bar-fill[data-state="current"] {
          animation: barFill ${STAGE_DURATION_MS}ms linear forwards;
        }
        @keyframes barFill {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .generation-bar-fill[data-state="current"] {
            animation: none;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

function StageCard({
  children,
  className = "",
  bodyClassName = "relative z-[1] p-7 md:p-10",
}: {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-[#DCE3DA] bg-white shadow-[0_24px_60px_-28px_rgba(18,50,34,0.3)] ${className}`}
    >
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

function StageEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E6B47]">
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 1: the business we matched                                           */
/* -------------------------------------------------------------------------- */

function ProfileStage({
  displayName,
  place,
}: {
  displayName: string;
  place: GenerationPlace | null;
}) {
  const hasDetails = !!(place?.address || place?.phone);
  return (
    <StageCard>
      <h3
        className="m-0 font-display font-bold leading-[1.02] tracking-[-0.03em] text-[#13201A]"
        style={{ fontSize: "clamp(28px, 5.5vw, 48px)" }}
      >
        {displayName}
      </h3>
      {place?.primaryType && (
        <span className="mt-4 inline-flex rounded-full bg-[#E3EEE4] px-3 py-1 text-[12px] font-semibold uppercase tracking-wide text-[#2E6B47]">
          {place.primaryType}
        </span>
      )}
      <div className="mt-6 grid gap-3">
        {place?.address && <DetailRow icon="pin" value={place.address} />}
        {place?.phone && <DetailRow icon="phone" value={place.phone} />}
        {!hasDetails && (
          <p className="m-0 text-[14.5px] leading-[1.5] text-[#4D5A51]">
            Matching the name to the right business.
          </p>
        )}
      </div>

      <div className="generation-scan pointer-events-none" aria-hidden="true" />

      <style jsx>{`
        .generation-scan {
          position: absolute;
          left: 0;
          right: 0;
          top: -90px;
          height: 90px;
          background: linear-gradient(
            180deg,
            rgba(46, 107, 71, 0) 0%,
            rgba(46, 107, 71, 0.08) 45%,
            rgba(46, 107, 71, 0.22) 50%,
            rgba(46, 107, 71, 0.08) 55%,
            rgba(46, 107, 71, 0) 100%
          );
          animation: scanSweep 2.4s ease-in-out infinite;
          z-index: 0;
        }
        @keyframes scanSweep {
          0% {
            top: -90px;
          }
          100% {
            top: 100%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .generation-scan {
            animation: none;
          }
        }
      `}</style>
    </StageCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 2: the four platforms, as a row of reel tiles                        */
/* -------------------------------------------------------------------------- */

const PLATFORM_FORMATS: Record<SocialPlatformId, string> = {
  instagram: "Reels and posts",
  facebook: "Posts and Reels",
  tiktok: "TikToks",
  youtube: "Shorts",
};

const PLATFORM_TILE_BG: Record<SocialPlatformId, string> = {
  instagram: "linear-gradient(160deg, #2E6B47 0%, #123222 100%)",
  facebook: "linear-gradient(160deg, #245638 0%, #123222 100%)",
  tiktok: "linear-gradient(160deg, #4C8A62 0%, #1A402C 100%)",
  youtube: "linear-gradient(160deg, #1A402C 0%, #123222 100%)",
};

function PlatformsStage() {
  return (
    <StageCard>
      <StageEyebrow>Where local people scroll</StageEyebrow>
      <div className="mx-auto mt-5 grid max-w-[520px] grid-cols-4 gap-2.5 md:mt-6 md:gap-4">
        {SOCIAL_PLATFORMS.map((platform, i) => (
          <PlatformTile
            key={platform.id}
            id={platform.id}
            label={platform.label}
            delaySec={0.15 + i * 0.3}
          />
        ))}
      </div>
      <p className="m-0 mt-5 text-[14.5px] leading-[1.5] text-[#4D5A51] md:mt-6 md:text-center">
        The four places your report is built around.
      </p>
    </StageCard>
  );
}

function PlatformTile({
  id,
  label,
  delaySec,
}: {
  id: SocialPlatformId;
  label: string;
  delaySec: number;
}) {
  return (
    <div className="platform-tile" style={{ animationDelay: `${delaySec}s` }}>
      <div
        className="relative aspect-[9/16] overflow-hidden rounded-[14px] shadow-[0_14px_28px_-16px_rgba(18,50,34,0.55)] md:rounded-[20px]"
        style={{ background: PLATFORM_TILE_BG[id] }}
      >
        <span className="platform-sheen" />
        <span className="absolute inset-0 flex items-center justify-center text-white">
          <PlatformGlyph id={id} />
        </span>
        {/* Where a view count sits on a real reel. Left blank on purpose:
            nothing has been counted yet. There is no tick on the tile
            either: a tick beside a platform name would read as "we found
            you there", and no account has been looked at. */}
        <span className="absolute bottom-[9%] left-[11%] flex items-center gap-1 text-white/85">
          <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 md:h-3.5 md:w-3.5">
            <path
              d="M4.2 2.9v10.2a.6.6 0 0 0 .92.5l8-5.1a.6.6 0 0 0 0-1L5.12 2.4a.6.6 0 0 0-.92.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="h-1 w-5 rounded-full bg-white/40 md:w-8" />
        </span>
      </div>
      <p className="m-0 mt-2 text-center text-[12px] font-semibold leading-tight text-[#13201A] md:mt-3 md:text-[14.5px]">
        {label}
      </p>
      <p className="m-0 mt-0.5 hidden text-center text-[12.5px] text-[#6B776F] md:block">
        {PLATFORM_FORMATS[id]}
      </p>

      <style jsx>{`
        .platform-tile {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
          animation: tileIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes tileIn {
          to {
            opacity: 1;
            transform: none;
          }
        }
        .platform-sheen {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.16) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          transform: translateX(-100%);
          animation: tileSheen 1.8s ease-in-out infinite;
        }
        @keyframes tileSheen {
          to {
            transform: translateX(100%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .platform-tile {
            opacity: 1;
            transform: none;
            animation: none;
          }
          .platform-sheen {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

/** Plain line glyphs that hint at each platform. Not the brand logos. */
function PlatformGlyph({ id }: { id: SocialPlatformId }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    className: "h-6 w-6 md:h-9 md:w-9",
  };
  if (id === "instagram") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.6" cy="7.4" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (id === "facebook") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M13 20v-7h2.2l.4-2.6H13V8.9c0-.8.4-1.3 1.4-1.3h1.3V5.3c-.4-.1-1.1-.2-1.9-.2-2 0-3.3 1.2-3.3 3.4v1.9H8.4V13h2.1v7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === "tiktok") {
    return (
      <svg {...common}>
        <path
          d="M13.5 4v10.6a3.4 3.4 0 1 1-3.4-3.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M13.5 4c.3 2.5 1.9 4.2 4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="6" width="18" height="12" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M10.4 9.7v4.6a.4.4 0 0 0 .6.35l3.9-2.3a.4.4 0 0 0 0-.7L11 9.35a.4.4 0 0 0-.6.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 3: the local audience, as a field of dots around the business        */
/* -------------------------------------------------------------------------- */

type AudienceDot = { x: number; y: number; r: number; delay: number; fill: string };

const AUDIENCE_VIEW = { width: 480, height: 270 };

/** A fixed, slightly uneven grid of dots. Decorative: it is not a head count. */
const AUDIENCE_DOTS: AudienceDot[] = (() => {
  const dots: AudienceDot[] = [];
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const step = 30;
  const cx = AUDIENCE_VIEW.width / 2;
  const cy = AUDIENCE_VIEW.height / 2;
  for (let y = step / 2; y < AUDIENCE_VIEW.height; y += step) {
    for (let x = step / 2; x < AUDIENCE_VIEW.width; x += step) {
      const px = x + (rand() - 0.5) * 14;
      const py = y + (rand() - 0.5) * 14;
      const tone = rand();
      const size = 3 + rand() * 2.2;
      const dist = Math.hypot(px - cx, py - cy);
      if (dist < 44) continue; // room for the business marker
      dots.push({
        x: Number(px.toFixed(1)),
        y: Number(py.toFixed(1)),
        r: Number(size.toFixed(1)),
        // Dots appear from the business outwards, like a ripple.
        delay: Number((0.15 + (dist / 280) * 1.5).toFixed(2)),
        fill: tone > 0.82 ? "#4C8A62" : tone > 0.5 ? "#7BC395" : "#9FD0AE",
      });
    }
  }
  return dots;
})();

function AudienceStage({ displayName }: { displayName: string }) {
  return (
    <StageCard bodyClassName="relative z-[1]">
      <div className="relative h-[220px] w-full overflow-hidden bg-gradient-to-br from-[#E3EEE4] via-[#F1F5EF] to-[#DCE3DA] md:h-[300px]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${AUDIENCE_VIEW.width} ${AUDIENCE_VIEW.height}`}
          preserveAspectRatio="xMidYMid slice"
        >
          {AUDIENCE_DOTS.map((dot, i) => (
            <circle
              key={i}
              className="audience-dot"
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={dot.fill}
              style={{ animationDelay: `${dot.delay}s` }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <span className="audience-ring audience-ring-1" />
            <span className="audience-ring audience-ring-2" />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6B47] text-white shadow-[0_12px_28px_rgba(18,50,34,0.3)]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 10.5V19a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-8.5M3 9.5l1.7-4.8A1 1 0 0 1 5.64 4h12.72a1 1 0 0 1 .94.7L21 9.5M10 20v-5h4v5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 9.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="p-7 md:p-10">
        <p className="m-0 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#13201A] md:text-[26px]">
          Local people on social near {displayName}
        </p>
        <p className="m-0 mt-3 text-[14.5px] leading-[1.5] text-[#4D5A51]">
          Your report estimates how many of them your posts may be missing.
        </p>
      </div>

      <style jsx>{`
        .audience-dot {
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          transform: scale(0.3);
          animation: audienceDotIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes audienceDotIn {
          to {
            opacity: 1;
            transform: none;
          }
        }
        .audience-ring {
          position: absolute;
          inset: 0;
          width: 48px;
          height: 48px;
          border-radius: 9999px;
          border: 2px solid rgba(46, 107, 71, 0.45);
          animation: audiencePulse 2s ease-out infinite;
        }
        .audience-ring-2 {
          animation-delay: 0.7s;
          border-color: rgba(46, 107, 71, 0.3);
        }
        @keyframes audiencePulse {
          0% {
            transform: scale(1);
            opacity: 0.9;
          }
          100% {
            transform: scale(3.6);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .audience-dot {
            opacity: 1;
            transform: none;
            animation: none;
          }
          .audience-ring {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>
    </StageCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 4: the score card, empty until the form is answered                  */
/* -------------------------------------------------------------------------- */

function ScorecardStage() {
  return (
    <StageCard>
      <StageEyebrow>Social visibility score</StageEyebrow>
      <h3
        className="m-0 mt-3 font-display font-bold leading-tight tracking-[-0.025em] text-[#13201A]"
        style={{ fontSize: "clamp(22px, 3vw, 28px)" }}
      >
        Four things make up your score
      </h3>
      <div className="mt-5 grid gap-2.5">
        {SUB_SCORES.map((label, i) => (
          <ScoreRow key={label} label={label} delaySec={0.15 + i * 0.35} />
        ))}
      </div>
      <p className="m-0 mt-5 text-[13.5px] leading-[1.5] text-[#6B776F]">
        Scored from your answers on the next screen. We never ask for a login.
      </p>
    </StageCard>
  );
}

function ScoreRow({ label, delaySec }: { label: string; delaySec: number }) {
  return (
    <div
      className="score-row flex items-center justify-between gap-4 rounded-xl border border-[#E6EBE4] bg-[#F9FAF7] px-4 py-3"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <span className="text-[14px] font-semibold text-[#13201A] md:text-[14.5px]">
        {label}
      </span>
      {/* An empty track, not a value: the score does not exist yet. */}
      <span className="relative h-2 w-16 flex-shrink-0 overflow-hidden rounded-full bg-[#E3EEE4] sm:w-28">
        <span className="score-shimmer" />
      </span>

      <style jsx>{`
        .score-row {
          opacity: 0;
          transform: translateY(6px);
          animation: scoreRowIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes scoreRowIn {
          to {
            opacity: 1;
            transform: none;
          }
        }
        .score-shimmer {
          position: absolute;
          inset: 0;
          width: 45%;
          border-radius: 9999px;
          background: linear-gradient(
            90deg,
            rgba(123, 195, 149, 0) 0%,
            rgba(123, 195, 149, 0.9) 50%,
            rgba(123, 195, 149, 0) 100%
          );
          transform: translateX(-110%);
          animation: scoreShimmer 1.3s ease-in-out infinite;
        }
        @keyframes scoreShimmer {
          to {
            transform: translateX(240%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .score-row {
            opacity: 1;
            transform: none;
            animation: none;
          }
          .score-shimmer {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Stage 5: what the report will contain                                      */
/* -------------------------------------------------------------------------- */

function ReportStage() {
  const progress = useCountUp(100, 2200, 0);

  return (
    <StageCard>
      <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10">
        <ReportRing progress={progress} />
        <div className="w-full flex-1">
          <h3
            className="m-0 font-display font-bold leading-tight tracking-[-0.025em] text-[#13201A]"
            style={{ fontSize: "clamp(22px, 3vw, 28px)" }}
          >
            Your report will include
          </h3>
          <div className="mt-4 grid gap-2">
            {REPORT_CONTENTS.map((t, i) => (
              <AnimatedCheck key={t} label={t} delaySec={0.1 + i * 0.3} />
            ))}
          </div>
          <p className="m-0 mt-4 text-[13.5px] leading-[1.5] text-[#6B776F]">
            A few quick questions next, then it is on its way.
          </p>
        </div>
      </div>
    </StageCard>
  );
}

function DetailRow({
  icon,
  value,
}: {
  icon: "pin" | "phone";
  value: string;
}) {
  return (
    // min-w-0: this row is a grid item, and without it a long address pushes
    // the row wider than the card instead of wrapping.
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E6EBE4] bg-[#F9FAF7] px-4 py-3">
      <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
        {icon === "pin" && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
        {icon === "phone" && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <p className="m-0 min-w-0 flex-1 text-[14.5px] leading-[1.4] text-[#13201A] [overflow-wrap:anywhere]">
        {value}
      </p>
    </div>
  );
}

function AnimatedCheck({ label, delaySec }: { label: string; delaySec: number }) {
  return (
    <div
      className="generation-check flex items-start gap-2.5"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <span className="mt-px inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M2 6.5L5 9.5L10 3.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[14px] leading-[1.4] text-[#4D5A51] md:text-[14.5px]">{label}</span>

      <style jsx>{`
        .generation-check {
          opacity: 0;
          transform: translateY(6px);
          animation: checkIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes checkIn {
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .generation-check {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

function ReportRing({ progress }: { progress: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(100, Math.max(0, progress)) / 100);
  return (
    <div className="relative flex h-28 w-28 flex-shrink-0 items-center justify-center md:h-36 md:w-36">
      <svg
        viewBox="0 0 128 128"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="#E6EBE4"
          strokeWidth="10"
          fill="none"
        />
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="#2E6B47"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 120ms linear" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-display font-bold text-[#13201A]"
          style={{ fontSize: "30px", letterSpacing: "-0.03em" }}
        >
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}

function useCountUp(target: number, durationMs: number, decimals: number) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || target === 0) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = target * eased;
      setValue(Number(v.toFixed(decimals)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, decimals]);
  return value;
}
