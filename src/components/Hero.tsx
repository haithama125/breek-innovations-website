"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ReelCard } from "@/components/ReelCard";
import { ReportSearchBar } from "@/components/ReportSearchBar";
import { REELS, type Reel, VIEWS_ARE_SAMPLE } from "@/lib/reels";
import { REPORT_PROMISE } from "@/lib/site";
import "./hero.css";

// Hero attempt A, "constellation": six reels float in a loose ring around the
// centered headline, three per side, at three depths. All geometry lives in
// hero.css; this file only decides which reel sits in which slot.

const ROTATING_WORDS = [
  "Instagram",
  "TikTok",
  "Facebook",
  "YouTube",
  "Reels",
  "Shorts",
];
const ROTATE_INTERVAL_MS = 2200;

type Depth = "near" | "mid" | "far";
type Side = "left" | "right";

type Slot = {
  /** Matches the [data-slot] geometry rules in hero.css. */
  key: string;
  side: Side;
  depth: Depth;
};

// Listed best seat first. Reels are dealt into these in order, so the clips
// with the biggest view counts land on the two near (largest, sharpest) cards.
const SLOTS: Slot[] = [
  { key: "l2", side: "left", depth: "near" },
  { key: "r2", side: "right", depth: "near" },
  { key: "l3", side: "left", depth: "mid" },
  { key: "r1", side: "right", depth: "mid" },
  { key: "l1", side: "left", depth: "far" },
  { key: "r3", side: "right", depth: "far" },
];

// Top-to-bottom paint order inside each side column.
const DOM_ORDER = ["l1", "l2", "l3", "r1", "r2", "r3"];

type Seat = Slot & { reel: Reel; index: number };

/** Reels with a view count first (they are listed best first), then the rest. */
function seatReels(): Seat[] {
  const ranked = [
    ...REELS.filter((r) => r.views),
    ...REELS.filter((r) => !r.views),
  ];
  const seats: Seat[] = [];
  SLOTS.forEach((slot, i) => {
    const reel = ranked[i];
    if (reel) seats.push({ ...slot, reel, index: i });
  });
  return seats.sort(
    (a, b) => DOM_ORDER.indexOf(a.key) - DOM_ORDER.indexOf(b.key),
  );
}

const SEATS = seatReels();

function FloatingReel({ seat }: { seat: Seat }) {
  return (
    <div
      className="ha-slot"
      data-slot={seat.key}
      data-depth={seat.depth}
      style={{ "--ha-i": seat.index } as CSSProperties}
    >
      <div className="ha-bob">
        <div className="ha-sway">
          {/* Far cards are small and soft, so a count there would be
              unreadable: only near and mid cards show their views. */}
          <ReelCard
            reel={seat.reel}
            decorative
            hideViews={VIEWS_ARE_SAMPLE || seat.depth === "far"}
          />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // The word changes for everyone. Visitors who ask for reduced motion get
    // a plain swap: hero.css turns the slide transition off for them.
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  // Pointer parallax for the ring: the hero publishes the pointer position as
  // two numbers from -1 to 1 and the stylesheet shifts each card by its depth.
  // Mouse only, and never for visitors who ask for reduced motion.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      hero.style.setProperty("--ha-px", x.toFixed(3));
      hero.style.setProperty("--ha-py", y.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    const onMove = (e: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      if (!box.width || !box.height) return;
      x = clamp(((e.clientX - box.left) / box.width - 0.5) * 2);
      y = clamp(((e.clientY - box.top) / box.height - 0.5) * 2);
      schedule();
    };
    const onLeave = () => {
      x = 0;
      y = 0;
      schedule();
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const leaving =
    (index - 1 + ROTATING_WORDS.length) % ROTATING_WORDS.length;

  return (
    <section ref={heroRef} className="ha-hero">
      <div className="ha-copy">
        <h1 className="hero-heading ha-title font-display font-bold">
          {/* Three phrases: stacked one per line on phones, free to wrap as
              one sentence everywhere else. */}
          <span className="ha-line">content that gets</span>{" "}
          <span className="ha-line">your business</span>{" "}
          <span className="ha-line">seen on</span>
          <br className="ha-br" />
          {/* The visible words are presentation only. The live region below
              carries the current word for assistive tech. */}
          <span className="ha-word-slot" aria-hidden="true">
            {ROTATING_WORDS.map((word, i) => (
              <span
                key={word}
                className="ha-word"
                data-state={
                  i === index ? "active" : i === leaving ? "leaving" : "idle"
                }
              >
                {word}
              </span>
            ))}
            <span className="ha-word-sizer">{ROTATING_WORDS[index]}</span>
          </span>
          <span aria-live="polite" className="ha-sr-only">
            {ROTATING_WORDS[index]}
          </span>
        </h1>

        <div className="hero-cta ha-cta">
          <ReportSearchBar source="hero" />
          <p className="ha-caption">{REPORT_PROMISE}</p>
        </div>
      </div>

      {/* Decorative: the reels never take focus, clicks or a place in the
          accessibility tree. */}
      <div className="ha-clip" aria-hidden="true">
        <div className="ha-field">
          <div className="ha-zone ha-zone-left">
            {SEATS.filter((s) => s.side === "left").map((seat) => (
              <FloatingReel key={seat.key} seat={seat} />
            ))}
          </div>
          <div className="ha-zone ha-zone-right">
            {SEATS.filter((s) => s.side === "right").map((seat) => (
              <FloatingReel key={seat.key} seat={seat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
