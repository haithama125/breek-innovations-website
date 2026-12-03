"use client";

import { useEffect, useMemo, useState } from "react";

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
export const MIN_GENERATION_MS = STAGE_DURATION_MS * STAGE_COUNT;

const STAGE_META: { eyebrow: string; title: string; sub: string }[] = [
  {
    eyebrow: "Step 1 of 5",
    title: "Scanning your Google Business Profile",
    sub: "Pulling the listing exactly as customers see it.",
  },
  {
    eyebrow: "Step 2 of 5",
    title: "Reading your reviews",
    sub: "Weighing rating, volume and recency.",
  },
  {
    eyebrow: "Step 3 of 5",
    title: "Mapping your local presence",
    sub: "Checking how often you appear in nearby Maps searches.",
  },
  {
    eyebrow: "Step 4 of 5",
    title: "Testing AI search",
    sub: "Querying ChatGPT, Perplexity, Gemini and Claude.",
  },
  {
    eyebrow: "Step 5 of 5",
    title: "Building your personalized report",
    sub: "Scoring visibility and your top 3 fixes.",
  },
];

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

  useEffect(() => {
    const timeouts: number[] = [];
    for (let i = 1; i < STAGE_COUNT; i++) {
      timeouts.push(
        window.setTimeout(() => setStageIndex(i), STAGE_DURATION_MS * i),
      );
    }
    const completeId = window.setTimeout(() => {
      onComplete?.();
    }, STAGE_DURATION_MS * STAGE_COUNT);
    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(completeId);
    };
  }, [onComplete]);

  const displayName = place?.name || businessName || "your business";
  const current = STAGE_META[stageIndex];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Generating your AI visibility report"
      className="fixed inset-0 z-[110] flex flex-col bg-[#F5F6F0]"
    >
      <header className="flex-shrink-0 border-b border-[#DCE3DA] bg-white/85 px-5 py-4 backdrop-blur md:px-10 md:py-5">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3.5">
          <div className="flex items-center justify-between gap-4">
            <span
              className="font-display text-[16px] font-bold tracking-[-0.02em] text-[#13201A] md:text-[18px]"
            >
              breek
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E6B47]">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#2E6B47]/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E6B47]" />
              </span>
              Generating report
            </span>
          </div>
          <StageProgress index={stageIndex} />
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-6 md:px-10 md:py-10">
        <div
          key={stageIndex}
          className="generation-stage-enter relative mx-auto w-full max-w-[760px]"
        >
          {stageIndex === 0 && <ProfileStage displayName={displayName} place={place} />}
          {stageIndex === 1 && <ReviewsStage displayName={displayName} place={place} />}
          {stageIndex === 2 && <MapsStage displayName={displayName} place={place} />}
          {stageIndex === 3 && <AIStage displayName={displayName} place={place} />}
          {stageIndex === 4 && <ReportStage displayName={displayName} />}
        </div>
      </main>

      <footer className="flex-shrink-0 border-t border-[#DCE3DA] bg-white px-5 py-5 md:px-10 md:py-6">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E6B47]">
            {current.eyebrow}
          </p>
          <h2 className="m-0 font-display text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#13201A] md:text-[26px]">
            {current.title}
          </h2>
          <p className="m-0 text-[14px] leading-[1.55] text-[#4D5A51] md:text-[14.5px]">
            {current.sub}
          </p>
        </div>
      </footer>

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
        @media (prefers-reduced-motion: reduce) {
          .generation-stage-enter {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

function StageProgress({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-1.5">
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
  tagColor = "#2E6B47",
  tag,
  children,
  className = "",
}: {
  tagColor?: string;
  tag: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-[#DCE3DA] bg-white shadow-[0_24px_60px_-28px_rgba(18,50,34,0.3)] ${className}`}
    >
      <div className="relative z-[1] p-7 md:p-10">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex h-2 w-2 rounded-full"
            style={{ background: tagColor }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
            {tag}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

function ProfileStage({
  displayName,
  place,
}: {
  displayName: string;
  place: GenerationPlace | null;
}) {
  return (
    <StageCard tag="Google Business Profile">
      <h3
        className="mt-4 font-display font-bold leading-[1.02] tracking-[-0.03em] text-[#13201A]"
        style={{ fontSize: "clamp(28px, 5.5vw, 48px)" }}
      >
        {displayName}
      </h3>
      {place?.primaryType && (
        <span className="mt-4 inline-flex rounded-full bg-[#E3EEE4] px-3 py-1 text-[12px] font-semibold uppercase tracking-wide text-[#2E6B47]">
          {place.primaryType}
        </span>
      )}
      <div className="mt-6 grid gap-3.5">
        {place?.address && <DetailRow icon="pin" label="Address" value={place.address} />}
        {place?.phone && <DetailRow icon="phone" label="Phone" value={place.phone} />}
        {place?.website && (
          <DetailRow icon="site" label="Website" value={formatWebsite(place.website)} />
        )}
        {!place && (
          <p className="text-[14.5px] text-[#4D5A51]">
            Building your public profile from what you entered.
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

function ReviewsStage({
  displayName,
  place,
}: {
  displayName: string;
  place: GenerationPlace | null;
}) {
  const rating = place?.rating ?? null;
  const count = place?.reviewCount ?? null;
  const displayRating = useCountUp(rating ?? 0, 1200, 1);
  const displayCount = useCountUp(count ?? 0, 1400, 0);

  const fillPercent = rating !== null ? Math.min(100, (rating / 5) * 100) : 0;

  return (
    <StageCard tag="Reviews" tagColor="#F4B942">
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <div
            className="font-display font-bold leading-none text-[#13201A]"
            style={{ fontSize: "clamp(56px, 11vw, 104px)", letterSpacing: "-0.04em" }}
          >
            {rating !== null ? displayRating.toFixed(1) : "—"}
          </div>
          <div className="mt-3">
            <StarRow fillPercent={fillPercent} />
          </div>
          <p className="mt-3 text-[14.5px] text-[#4D5A51]">
            {count !== null
              ? `Across ${displayCount.toLocaleString()} customer reviews`
              : `Scanning reviews for ${displayName}`}
          </p>
        </div>

        <div className="grid gap-2">
          {["Recent reviews ingested", "Sentiment classified", "Review topics extracted"].map(
            (t, i) => (
              <AnimatedCheck key={t} label={t} delaySec={0.25 + i * 0.5} />
            ),
          )}
        </div>
      </div>
    </StageCard>
  );
}

function MapsStage({
  displayName,
  place,
}: {
  displayName: string;
  place: GenerationPlace | null;
}) {
  return (
    <StageCard tag="Google Maps" className="!p-0">
      <div className="relative h-[220px] w-full overflow-hidden bg-gradient-to-br from-[#E3EEE4] via-[#F1F5EF] to-[#DCE3DA] md:h-[300px]">
        <MapGrid />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <span className="map-ring map-ring-1" aria-hidden="true" />
            <span className="map-ring map-ring-2" aria-hidden="true" />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2E6B47] text-white shadow-[0_12px_28px_rgba(18,50,34,0.3)]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="p-7 md:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
          Local listing
        </p>
        <p className="mt-2 font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#13201A] md:text-[26px]">
          {displayName}
        </p>
        <div className="mt-3 grid gap-2 text-[14.5px] text-[#4D5A51]">
          {place?.address && <p className="m-0">{place.address}</p>}
          {place?.phone && <p className="m-0">{place.phone}</p>}
          {!place?.address && !place?.phone && (
            <p className="m-0">Tracing your nearest-neighbor Maps footprint.</p>
          )}
        </div>
      </div>

      <style jsx>{`
        .map-ring {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 2px solid rgba(46, 107, 71, 0.45);
          animation: mapPulse 2s ease-out infinite;
        }
        .map-ring-1 {
          width: 48px;
          height: 48px;
        }
        .map-ring-2 {
          width: 48px;
          height: 48px;
          animation-delay: 0.7s;
          border-color: rgba(46, 107, 71, 0.3);
        }
        @keyframes mapPulse {
          0% {
            transform: scale(1);
            opacity: 0.9;
          }
          100% {
            transform: scale(3.2);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .map-ring {
            animation: none;
          }
        }
      `}</style>
    </StageCard>
  );
}

function AIStage({
  displayName,
  place,
}: {
  displayName: string;
  place: GenerationPlace | null;
}) {
  const kind = humanizePrimaryType(place?.primaryType) || "local business";
  const query = useMemo(() => `Best ${kind} near me?`, [kind]);

  const tools: { name: string; color: string }[] = [
    { name: "ChatGPT", color: "#10A37F" },
    { name: "Perplexity", color: "#20808D" },
    { name: "Gemini", color: "#4C8BF5" },
    { name: "Claude", color: "#CC785C" },
  ];

  return (
    <StageCard tag="AI search">
      <div className="mt-5 rounded-2xl bg-[#F5F6F0] p-4 md:p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B776F]">
          User asks
        </p>
        <p className="mt-1 font-display text-[18px] font-semibold leading-snug tracking-[-0.015em] text-[#13201A] md:text-[22px]">
          &ldquo;{query}&rdquo;
        </p>
      </div>

      <div className="mt-5 grid gap-2.5">
        {tools.map((tool, i) => (
          <AIToolRow
            key={tool.name}
            name={tool.name}
            color={tool.color}
            delaySec={0.15 + i * 0.4}
            businessName={displayName}
          />
        ))}
      </div>
    </StageCard>
  );
}

function ReportStage({ displayName }: { displayName: string }) {
  const progress = useCountUp(100, 2200, 0);

  return (
    <StageCard tag={`Report · ${displayName}`}>
      <div className="mt-6 flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-10">
        <ReportRing progress={progress} />
        <div className="flex-1">
          <h3
            className="font-display font-bold leading-tight tracking-[-0.025em] text-[#13201A]"
            style={{ fontSize: "clamp(22px, 3vw, 28px)" }}
          >
            Compiling your visibility score
          </h3>
          <div className="mt-4 grid gap-2">
            {[
              "Overall visibility grade",
              "Google + Maps breakdown",
              "AI search citation rate",
              "Competitor benchmark",
              "Top 3 fixes we'd make first",
            ].map((t, i) => (
              <AnimatedCheck key={t} label={t} delaySec={0.1 + i * 0.35} />
            ))}
          </div>
        </div>
      </div>
    </StageCard>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: "pin" | "phone" | "site";
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E6EBE4] bg-[#F9FAF7] px-4 py-3">
      <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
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
        {icon === "site" && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6B776F]">
          {label}
        </p>
        <p className="mt-0.5 truncate text-[14.5px] text-[#13201A]">{value}</p>
      </div>
    </div>
  );
}

function StarRow({ fillPercent }: { fillPercent: number }) {
  return (
    <div className="relative inline-flex">
      <StarIcons color="rgba(19,32,26,0.1)" />
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${fillPercent}%` }}
      >
        <StarIcons color="#F4B942" />
      </div>
    </div>
  );
}

function StarIcons({ color }: { color: string }) {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="28" height="28" viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 2l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.77l-6.18 3.24L7 14.13l-5-4.87 6.91-1z" />
        </svg>
      ))}
    </div>
  );
}

function AnimatedCheck({ label, delaySec }: { label: string; delaySec: number }) {
  return (
    <div
      className="generation-check flex items-center gap-2.5"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#E3EEE4] text-[#2E6B47]">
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
      <span className="text-[14px] text-[#4D5A51] md:text-[14.5px]">{label}</span>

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

function AIToolRow({
  name,
  color,
  delaySec,
  businessName,
}: {
  name: string;
  color: string;
  delaySec: number;
  businessName: string;
}) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), (delaySec + 0.8) * 1000);
    return () => window.clearTimeout(id);
  }, [delaySec]);

  return (
    <div
      className="generation-ai-row flex items-center justify-between gap-3 rounded-xl border border-[#E6EBE4] bg-[#F9FAF7] px-4 py-3"
      style={{ animationDelay: `${delaySec}s` }}
    >
      <div className="flex items-center gap-3">
        <span
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white"
          style={{ background: color }}
        >
          {name[0]}
        </span>
        <span className="text-[14px] font-semibold text-[#13201A] md:text-[14.5px]">
          {name}
        </span>
      </div>

      {done ? (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#2E6B47]">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M2 6.5L5 9.5L10 3.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Queried for {businessName.length > 18 ? "your business" : businessName}
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6B776F]">
          <span className="generation-ai-dot inline-flex h-1.5 w-1.5 rounded-full bg-[#2E6B47]" />
          Querying…
        </span>
      )}

      <style jsx>{`
        .generation-ai-row {
          opacity: 0;
          transform: translateY(6px);
          animation: aiRowIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes aiRowIn {
          to {
            opacity: 1;
            transform: none;
          }
        }
        .generation-ai-dot {
          animation: aiDotPulse 1.1s ease-in-out infinite;
        }
        @keyframes aiDotPulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.35;
            transform: scale(0.65);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .generation-ai-row {
            opacity: 1;
            transform: none;
            animation: none;
          }
          .generation-ai-dot {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

function MapGrid() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="rgba(18,50,34,0.08)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#map-grid)" />
      <path
        d="M-20 200 Q 100 140 200 170 T 420 180"
        stroke="rgba(46,107,71,0.22)"
        strokeWidth="6"
        fill="none"
      />
      <path
        d="M-20 80 Q 150 160 300 110 T 420 60"
        stroke="rgba(46,107,71,0.18)"
        strokeWidth="4"
        fill="none"
      />
      <path
        d="M80 -20 Q 120 100 160 180 T 220 320"
        stroke="rgba(46,107,71,0.12)"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}

function ReportRing({ progress }: { progress: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(100, Math.max(0, progress)) / 100);
  return (
    <div className="relative flex h-32 w-32 items-center justify-center md:h-36 md:w-36">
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
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-display font-bold text-[#13201A]"
          style={{ fontSize: "28px", letterSpacing: "-0.03em" }}
        >
          {Math.round(progress)}%
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B776F]">
          Compiling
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

function humanizePrimaryType(raw: string | null | undefined): string | null {
  if (!raw) return null;
  return raw
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toLowerCase())
    .trim();
}

function formatWebsite(url: string): string {
  try {
    const u = new URL(url);
    return u.host.replace(/^www\./, "") + (u.pathname === "/" ? "" : u.pathname);
  } catch {
    return url;
  }
}
