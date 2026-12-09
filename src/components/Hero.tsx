"use client";

import Image from "next/image";
import { Lexend, Newsreader } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { ReportSearchBar } from "./ReportSearchBar";

// Typefaces used inside the laptop demo only, chosen to match the dashboard
// screenshot so the coded views sit seamlessly beside it.
const dashSans = Lexend({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-dash-sans",
  display: "swap",
  preload: false,
});
const dashSerif = Newsreader({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-dash-serif",
  display: "swap",
  preload: false,
});

const ROTATING_WORDS = [
  "Facebook",
  "Instagram",
  "TikTok",
  "AI agents",
  "ChatGPT",
  "Claude",
  "Gemini",
  "Google",
];
const ROTATE_INTERVAL_MS = 2200;

export function Hero() {
  const [index, setIndex] = useState(0);
  const slotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative mx-auto max-w-[1240px] px-5 pt-10 pb-4 md:px-7 md:pt-24 md:pb-8">
      <div className="mx-auto max-w-[1040px] text-center">
        <h1
          className="hero-heading font-display font-bold m-0 text-balance"
          style={{
            fontSize: "clamp(36px, 7.5vw, 96px)",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
          }}
        >
          build a distribution system that covers
          <br />
          <span
            ref={slotRef}
            className="relative inline-block align-baseline"
            style={{ color: "#2E6B47" }}
          >
            {ROTATING_WORDS.map((word, i) => (
              <span
                key={word}
                aria-hidden={i !== index}
                className="rotating-word"
                data-active={i === index ? "true" : "false"}
              >
                {word}
              </span>
            ))}
            <span className="invisible" aria-hidden="true">
              {ROTATING_WORDS[index]}
            </span>
          </span>
          <span aria-live="polite" className="sr-only">
            {ROTATING_WORDS[index]}
          </span>
        </h1>

        <div className="hero-cta mt-7 md:mt-9">
          <ReportSearchBar source="hero" />
          <p className="mx-auto mt-3 max-w-[480px] px-2 text-[13px] text-[#6B776F] md:text-[13.5px]">
            See how customers find you on Google, Maps and AI — arrives in your inbox in 5 minutes.
          </p>
        </div>
      </div>

      <div className="mt-10 md:mt-20">
        <LaptopFrame />
      </div>

      <style jsx>{`
        .rotating-word {
          position: absolute;
          inset: 0;
          display: inline-flex;
          align-items: baseline;
          justify-content: center;
          opacity: 0;
          transform: translateY(100%);
          transition:
            opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          white-space: nowrap;
        }
        .rotating-word[data-active="true"] {
          opacity: 1;
          transform: translateY(0);
        }
        .rotating-word[data-active="false"] {
          transform: translateY(-100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .rotating-word {
            transition: none;
          }
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </section>
  );
}


// ---------------------------------------------------------------------------
// Laptop + animated dashboard demo
//
// Everything inside the browser window is sized in `em`, where 1em equals 16px
// of the original 1440px-wide dashboard (the screenshot is a 2x capture of
// it). That keeps the coded sidebar and views pixel-aligned with the
// screenshot at every laptop size.
// ---------------------------------------------------------------------------

type DashView = "ads" | "assistant" | "inbox" | "calendar" | "insights";

type DashState = {
  view: DashView;
  scroll: number; // 0..1
  cursorX: number; // em from the left of the page
  cursorY: number; // em from the top of the page
  clicking: boolean;
};

const NAV_ITEMS: { label: string; target?: DashView; badge?: string }[] = [
  { label: "Today" },
  { label: "Assistant", target: "assistant" },
  { label: "Inbox", target: "inbox", badge: "7" },
  { label: "Events" },
  { label: "Clients" },
  { label: "Calendar", target: "calendar" },
  { label: "Tasks" },
  { label: "Staff" },
  { label: "Quotes" },
  { label: "Marketing" },
  { label: "Ads", target: "ads" },
  { label: "Money" },
  { label: "Insights", target: "insights" },
  { label: "Settings" },
];

// Sidebar geometry in em, measured from the screenshot.
const NAV_TOP = 6.3125;
const NAV_ITEM_HEIGHT = 2.75;
const NAV_PITCH = 3;
const NAV_CURSOR_X = 5.5;

function navCursorY(view: DashView) {
  const i = NAV_ITEMS.findIndex((item) => item.target === view);
  return NAV_TOP + i * NAV_PITCH + NAV_ITEM_HEIGHT / 2 + 0.2;
}

const INITIAL_STATE: DashState = {
  view: "ads",
  scroll: 0,
  cursorX: 50,
  cursorY: 20,
  clicking: false,
};

type Step = { at: number; patch: Partial<DashState> };

// Act 1 — scroll through the Ads view, then back to the top.
const SCROLL_STEPS: Step[] = [
  { at: 0, patch: { view: "ads", scroll: 0, cursorX: 50, cursorY: 20, clicking: false } },
  { at: 1800, patch: { scroll: 0.22, cursorX: 46, cursorY: 25 } },
  { at: 3600, patch: { scroll: 0.44, cursorX: 50, cursorY: 28 } },
  { at: 5400, patch: { scroll: 0.68, cursorX: 44, cursorY: 26 } },
  { at: 7200, patch: { scroll: 0.92, cursorX: 42, cursorY: 28 } },
  { at: 9000, patch: { scroll: 0, cursorX: 38, cursorY: 23 } },
];

// Then click through the sidebar; the cursor rests at (x, y) on each page.
const TOUR: { view: DashView; x: number; y: number; dwell: number }[] = [
  { view: "assistant", x: 36, y: 23, dwell: 7000 },
  { view: "inbox", x: 50, y: 27, dwell: 5400 },
  { view: "calendar", x: 54, y: 28, dwell: 5400 },
  { view: "insights", x: 50, y: 30, dwell: 5400 },
  { view: "ads", x: 50, y: 20, dwell: 4500 },
];
const TOUR_START_MS = 10800;

function buildTimeline() {
  const steps = [...SCROLL_STEPS];
  let t = TOUR_START_MS;
  for (const { view, x, y, dwell } of TOUR) {
    steps.push(
      { at: t, patch: { cursorX: NAV_CURSOR_X, cursorY: navCursorY(view) } },
      { at: t + 900, patch: { clicking: true } },
      { at: t + 1080, patch: { clicking: false, view } },
      { at: t + 3000, patch: { cursorX: x, cursorY: y } },
    );
    t += dwell;
  }
  return { steps, length: t };
}

const { steps: TIMELINE, length: LOOP_LENGTH_MS } = buildTimeline();

function LaptopFrame() {
  const [state, setState] = useState<DashState>(INITIAL_STATE);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAnimated(true);

    let cancelled = false;
    let timeouts: number[] = [];

    const run = () => {
      if (cancelled) return;
      timeouts = TIMELINE.map(({ at, patch }) =>
        window.setTimeout(() => setState((prev) => ({ ...prev, ...patch })), at),
      );
      timeouts.push(window.setTimeout(run, LOOP_LENGTH_MS));
    };

    run();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className="laptop-scene">
      <div className="laptop-wrap">
        <div className="laptop-shadow" />
        <div className="laptop-body">
          <div className="laptop-lid">
            <div className="laptop-bezel">
              <span className="laptop-notch" />
              <div className="laptop-screen">
                <div className="browser-window">
                  <div className="browser-chrome">
                    <div className="traffic-lights" aria-hidden="true">
                      <span style={{ backgroundColor: "#FF5F57" }} />
                      <span style={{ backgroundColor: "#FEBC2E" }} />
                      <span style={{ backgroundColor: "#28C840" }} />
                    </div>
                    <div className="browser-nav" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none">
                        <path d="M8 3L4 6L8 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg viewBox="0 0 12 12" fill="none">
                        <path d="M4 3L8 6L4 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="browser-tab">
                      <svg className="tab-favicon" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M1 5a4 4 0 1 1 8 0a4 4 0 0 1-8 0Z" stroke="#8a8a8a" strokeWidth="1.2" />
                        <path d="M5 1v8M1 5h8" stroke="#8a8a8a" strokeWidth="1.2" />
                      </svg>
                      <span className="tab-label">app.breek.io/dashboard</span>
                    </div>
                    <div className="browser-trailing" aria-hidden="true">
                      <svg viewBox="0 0 14 14" fill="none">
                        <path d="M4 5h6M4 7h6M4 9h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="browser-content">
                    <DashViewport state={state} cursorVisible={animated} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="laptop-hinge" />
          <div className="laptop-base">
            <span className="laptop-slot" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .browser-window {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          background: #f0eee5;
          /* 1em = 16px of the 1440px-wide dashboard, at any laptop size */
          font-size: calc(100cqw / 90);
        }
        .browser-chrome {
          display: flex;
          align-items: center;
          gap: 0.85em;
          padding: 0.8em 1em;
          background: linear-gradient(180deg, #ececec 0%, #e3e3e3 100%);
          border-bottom: 1px solid #d4d4d4;
          flex-shrink: 0;
        }
        .traffic-lights {
          display: flex;
          align-items: center;
          gap: 0.6em;
          padding-right: 0.35em;
        }
        .traffic-lights span {
          width: 0.95em;
          height: 0.95em;
          border-radius: 50%;
          box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.12);
        }
        .browser-nav {
          display: flex;
          align-items: center;
          gap: 0.35em;
          color: #8a8a8a;
          padding: 0 0.5em;
        }
        .browser-nav svg {
          width: 1em;
          height: 1em;
        }
        .browser-tab {
          flex: 0 1 26em;
          display: flex;
          align-items: center;
          gap: 0.6em;
          padding: 0.5em 1em;
          background: #ffffff;
          border-radius: 0.6em;
          box-shadow:
            inset 0 0 0 0.5px rgba(0, 0, 0, 0.08),
            0 1px 2px rgba(0, 0, 0, 0.04);
          min-width: 0;
        }
        .tab-favicon {
          width: 0.85em;
          height: 0.85em;
          flex-shrink: 0;
        }
        .tab-label {
          font-family: var(--font-sans);
          font-size: 1em;
          line-height: 1.2;
          color: #3c3c3c;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }
        .browser-trailing {
          display: flex;
          align-items: center;
          color: #8a8a8a;
          margin-left: auto;
          padding: 0 0.5em;
        }
        .browser-trailing svg {
          width: 1.2em;
          height: 1.2em;
        }
        .browser-content {
          flex: 1 1 auto;
          min-height: 0;
          overflow: hidden;
          background: #f0eee5;
        }
      `}</style>
    </div>
  );
}

function DashViewport({ state, cursorVisible }: { state: DashState; cursorVisible: boolean }) {
  const { view, scroll, cursorX, cursorY, clicking } = state;

  return (
    <div className={`dash-viewport ${dashSans.variable} ${dashSerif.variable}`}>
      <div
        className="dash-image"
        style={{ transform: `translate3d(0, -${scroll * 57}%, 0)` }}
      >
        <Image
          src="/atelier-dashboard.png"
          alt="Operations dashboard — ads, bookings, revenue and AI visibility in one view"
          width={2880}
          height={4160}
          priority
          sizes="(max-width: 1100px) 100vw, 1080px"
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </div>

      <div className="dash-overlay" data-show={view !== "ads"} aria-hidden="true">
        <div className="dash-pane" data-active={view === "assistant"}>
          <AssistantMock />
        </div>
        <div className="dash-pane" data-active={view === "inbox"}>
          <InboxMock />
        </div>
        <div className="dash-pane" data-active={view === "calendar"}>
          <CalendarMock />
        </div>
        <div className="dash-pane" data-active={view === "insights"}>
          <InsightsMock />
        </div>
      </div>

      <MockSidebar active={view} />

      {cursorVisible && (
        <DashCursor x={cursorX} y={cursorY} clicking={clicking} />
      )}

      <style jsx>{`
        .dash-viewport {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #f0eee5;
          font-family: var(--font-dash-sans), var(--font-sans);
          color: #141617;
          line-height: 1.4;
        }
        .dash-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          transition: transform 1.5s cubic-bezier(0.45, 0, 0.2, 1);
          will-change: transform;
        }
        .dash-overlay {
          position: absolute;
          top: 0;
          left: 14.5em;
          right: 0;
          bottom: 0;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        .dash-overlay[data-show="true"] {
          opacity: 1;
        }
        /* The incoming page fades in over the outgoing one, which only
           disappears once it is fully covered, so nothing shows through. */
        .dash-pane {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0s linear 0.3s;
        }
        .dash-pane[data-active="true"] {
          opacity: 1;
          z-index: 1;
          transition: opacity 0.3s ease;
        }
      `}</style>
      <DashPageStyles />
    </div>
  );
}

function MockSidebar({ active }: { active: DashView }) {
  return (
    <aside className="mock-sidebar" aria-hidden="true">
      <div className="sb-logo">atelier</div>
      <div className="sb-sub">Operations</div>
      <nav className="sb-nav">
        {NAV_ITEMS.map((item) => (
          <div
            key={item.label}
            className="sb-item"
            data-active={item.target === active}
          >
            <span>{item.label}</span>
            {item.badge && <span className="sb-badge">{item.badge}</span>}
          </div>
        ))}
      </nav>
      <style jsx>{`
        .mock-sidebar {
          position: absolute;
          top: 0;
          left: 0;
          width: 14.5em;
          height: 100%;
          background: #000079;
          color: #c7cbeb;
          overflow: hidden;
          z-index: 2;
        }
        .sb-logo {
          position: absolute;
          top: 0.78em;
          left: 0.9em;
          font-family: var(--font-dash-serif), Georgia, serif;
          font-weight: 500;
          font-size: 2em;
          line-height: 1;
          letter-spacing: -0.01em;
          color: #ffffff;
        }
        .sb-sub {
          position: absolute;
          top: 5.75em;
          left: 2.55em;
          font-size: 0.6875em;
          line-height: 1;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }
        .sb-nav {
          position: absolute;
          top: ${NAV_TOP}em;
          left: 1em;
          right: 1em;
          display: flex;
          flex-direction: column;
          gap: ${NAV_PITCH - NAV_ITEM_HEIGHT}em;
        }
        .sb-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: ${NAV_ITEM_HEIGHT}em;
          padding: 0 0.75em;
          border-radius: 0.6em;
          white-space: nowrap;
          transition:
            background-color 0.2s ease,
            color 0.2s ease;
        }
        .sb-item[data-active="true"] {
          background: #2a2a99;
          color: #ffffff;
        }
        .sb-badge {
          min-width: 2em;
          padding: 0.1em 0;
          border-radius: 999px;
          background: #74bff0;
          color: #000079;
          font-size: 0.72em;
          font-weight: 600;
          text-align: center;
        }
      `}</style>
    </aside>
  );
}

function DashCursor({ x, y, clicking }: { x: number; y: number; clicking: boolean }) {
  return (
    <div
      className="dash-cursor"
      style={{ transform: `translate3d(${x}em, ${y}em, 0)` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 20 22">
        <path
          d="M2 1.5 L2 16.5 L6 13.2 L8.4 19 L11.3 17.8 L8.9 12 L14.8 12 Z"
          fill="#141617"
          stroke="#ffffff"
          strokeWidth="1.1"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      {clicking && <span className="click-ring" />}
      <style jsx>{`
        .dash-cursor {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 30;
          pointer-events: none;
          transition: transform 0.9s cubic-bezier(0.3, 0.1, 0.2, 1);
          will-change: transform;
        }
        svg {
          display: block;
          width: 1.7em;
          height: 1.87em;
          margin: -0.13em 0 0 -0.17em;
          filter: drop-shadow(0 0.1em 0.15em rgba(0, 0, 0, 0.35));
        }
        .click-ring {
          position: absolute;
          left: -0.6em;
          top: -0.6em;
          width: 1.2em;
          height: 1.2em;
          border: 0.14em solid #74bff0;
          border-radius: 50%;
          animation: cursorClick 0.5s ease-out forwards;
          opacity: 0;
        }
        @keyframes cursorClick {
          0% {
            transform: scale(0.4);
            opacity: 1;
          }
          100% {
            transform: scale(2.4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// -------- Coded pages (same design language as the screenshot) --------

function PageHeader({
  label,
  title,
  desc,
  action,
  chips,
  activeChip,
  note,
}: {
  label: string;
  title: string;
  desc: string;
  action: string;
  chips: string[];
  activeChip: string;
  note: string;
}) {
  return (
    <header className="dv-head">
      <div className="dv-label">{label}</div>
      <h2 className="dv-title">{title}</h2>
      <div className="dv-head-row">
        <p className="dv-desc">{desc}</p>
        <span className="dv-btn">{action}</span>
      </div>
      <div className="dv-chips">
        {chips.map((chip) => (
          <span key={chip} className="dv-chip" data-on={chip === activeChip}>
            {chip}
          </span>
        ))}
        <span className="dv-note">{note}</span>
      </div>
    </header>
  );
}

function AssistantMock() {
  return (
    <div className="dv-page">
      <PageHeader
        label="Phase 2 · Works from your own numbers"
        title="Assistant"
        desc="Ask about anything in the business. The assistant drafts campaigns, replies and quotes, and an owner approves each one before it goes out."
        action="New chat"
        chips={["Chat", "Drafts", "History"]}
        activeChip="Chat"
        note="3 drafts waiting"
      />
      <div className="dv-card dv-fill dv-chat">
        <div className="dv-msgs">
          <div className="dv-msg" data-from="user" style={{ animationDelay: "0.35s" }}>
            Which ads have brought in bookings so far?
          </div>
          <div className="dv-msg" data-from="assistant" style={{ animationDelay: "1.2s" }}>
            <div className="dv-msg-who">✦ Assistant</div>
            Google search leads with 3 bookings from 7 quote requests, at $405 a booking.
            Instagram brought 1 booking from 4 requests.
          </div>
          <div className="dv-msg" data-from="user" style={{ animationDelay: "2.3s" }}>
            Draft a LinkedIn campaign for office managers.
          </div>
          <div className="dv-msg" data-from="assistant" style={{ animationDelay: "3.2s" }}>
            <div className="dv-msg-who">✦ Assistant</div>
            Done. It is saved as a draft and spends nothing until you launch it.
            <div className="dv-draft">
              <div className="dv-row-main">
                <div className="dv-link">Office managers: LinkedIn</div>
                <div className="dv-muted">LinkedIn ads · $30 a day · Nov 24 to Jan 4</div>
              </div>
              <span className="dv-tag">Draft</span>
              <span className="dv-btn">Review</span>
            </div>
          </div>
        </div>
        <div className="dv-input">
          <span>Ask about your business</span>
          <i>↑</i>
        </div>
      </div>
    </div>
  );
}

function InboxMock() {
  const messages = [
    { from: "Jordan Lee · Halden & Co", preview: "Can we add oat milk and a second cart for the Thursday all-hands?", tag: "Email", time: "2 min" },
    { from: "Maya Reyes", preview: "Wedding coffee bar for 120 guests on Dec 6. Are you free that day?", tag: "Website form", time: "14 min" },
    { from: "Google review · 5 stars", preview: "“Best espresso cart we have had in the office. Booking again.”", tag: "Reviews", time: "1 hr" },
    { from: "Chris Okafor", preview: "Quote looks good. Sending the deposit this afternoon.", tag: "Text", time: "2 hr" },
    { from: "Priya at Loft Eleven", preview: "Do you do weekly office coffee? We are about 40 people.", tag: "Instagram", time: "4 hr" },
    { from: "Sam Whitfield", preview: "Thanks for Saturday. Could you send the invoice to our accounts team?", tag: "Email", time: "Tue" },
  ];

  return (
    <div className="dv-page">
      <PageHeader
        label="Phase 2 · Every channel lands in one list"
        title="Inbox"
        desc="Email, texts, Instagram messages and website forms in one place. The assistant drafts each reply, and nothing sends until an owner approves it."
        action="New message"
        chips={["Needs a reply", "Waiting on client", "All"]}
        activeChip="Needs a reply"
        note="7 unread"
      />
      <div className="dv-card dv-list">
        {messages.map((m) => (
          <div key={m.from} className="dv-row">
            <div className="dv-row-main">
              <div className="dv-link">{m.from}</div>
              <div className="dv-muted dv-clip">{m.preview}</div>
            </div>
            <span className="dv-tag">{m.tag}</span>
            <span className="dv-muted dv-time">{m.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarMock() {
  const DAYS = ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15", "Sun 16"];
  // start = hour of day, len = hours
  const events = [
    { day: 0, start: 8, len: 2, title: "Office coffee: Halden & Co", tone: "navy" },
    { day: 1, start: 13, len: 1.5, title: "Tasting: Reyes wedding", tone: "tan" },
    { day: 2, start: 8, len: 2, title: "Office coffee: Loft Eleven", tone: "navy" },
    { day: 2, start: 15, len: 1.5, title: "Site visit: Pier 17", tone: "tan" },
    { day: 3, start: 9, len: 3, title: "All-hands coffee cart", tone: "blue" },
    { day: 4, start: 8, len: 2, title: "Office coffee: Halden & Co", tone: "navy" },
    { day: 5, start: 12, len: 5, title: "Wedding coffee bar", tone: "blue" },
    { day: 6, start: 10, len: 3, title: "Market pop-up", tone: "navy" },
  ];
  const START = 7;
  const END = 18;
  const SPAN = END - START;
  const HOURS = [8, 10, 12, 14, 16];

  return (
    <div className="dv-page">
      <PageHeader
        label="This week · 6 events · 2 tastings"
        title="Calendar"
        desc="Every booking, tasting and site visit in one week view. Confirmed quotes land here on their own, with staff already assigned."
        action="New event"
        chips={["Day", "Week", "Month"]}
        activeChip="Week"
        note="Nov 10 to Nov 16"
      />
      <div className="dv-card dv-fill dv-cal">
        <div className="dv-cal-hours">
          {HOURS.map((h) => (
            <span key={h} style={{ top: `${((h - START) / SPAN) * 100}%` }}>
              {h > 12 ? `${h - 12} pm` : h === 12 ? "12 pm" : `${h} am`}
            </span>
          ))}
        </div>
        {DAYS.map((d, i) => (
          <div key={d} className="dv-cal-day">
            <div className="dv-cal-head">{d}</div>
            <div className="dv-cal-body">
              {HOURS.map((h) => (
                <i key={h} style={{ top: `${((h - START) / SPAN) * 100}%` }} />
              ))}
              {events
                .filter((e) => e.day === i)
                .map((e) => (
                  <div
                    key={e.title + e.start}
                    className="dv-cal-event"
                    data-tone={e.tone}
                    style={{
                      top: `${((e.start - START) / SPAN) * 100}%`,
                      height: `${(e.len / SPAN) * 100}%`,
                    }}
                  >
                    {e.title}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightsMock() {
  // Weekly new customers by source: [Google, Maps, AI assistants]
  const WEEKS = [
    [5, 3, 1],
    [6, 3, 1],
    [5, 4, 2],
    [7, 4, 2],
    [6, 5, 2],
    [8, 5, 3],
    [8, 4, 3],
    [9, 6, 4],
    [9, 6, 4],
    [10, 6, 5],
    [11, 7, 6],
    [10, 7, 7],
    [12, 8, 7],
  ];
  const MAX = 30;
  const stats = [
    { label: "New customers", value: "147", sub: "32 more than the 90 days before" },
    { label: "From Google", value: "61%", sub: "Search and Maps together" },
    { label: "From AI assistants", value: "18%", sub: "ChatGPT, Claude and Gemini" },
    { label: "AI visibility score", value: "82", sub: "Up 11 points since October" },
    { label: "Revenue traced", value: "$24.6k", sub: "From bookings with a known source" },
  ];

  return (
    <div className="dv-page">
      <PageHeader
        label="Phase 3 · Rolling 90-day view"
        title="Insights"
        desc="Where new customers found the business, and what each channel brought in. Every number traces back to a booking."
        action="Export report"
        chips={["Last 7 days", "Last 30 days", "Last 90 days"]}
        activeChip="Last 90 days"
        note="Aug 26 to Nov 23"
      />
      <div className="dv-stats">
        {stats.map((s) => (
          <div key={s.label} className="dv-card dv-stat">
            <div className="dv-muted">{s.label}</div>
            <div className="dv-stat-value">{s.value}</div>
            <div className="dv-stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="dv-card dv-fill dv-chart">
        <div className="dv-chart-head">
          <strong>New customers per week, by where they found you</strong>
          <span className="dv-legend">
            <i style={{ background: "#000079" }} /> Google search
            <i style={{ background: "#5b8fe0" }} /> Google Maps
            <i style={{ background: "#74bff0" }} /> AI assistants
          </span>
        </div>
        <div className="dv-bars">
          {WEEKS.map(([g, m, a], i) => (
            <div key={i} className="dv-bar">
              <span style={{ height: `${(a / MAX) * 100}%`, background: "#74bff0" }} />
              <span style={{ height: `${(m / MAX) * 100}%`, background: "#5b8fe0" }} />
              <span style={{ height: `${(g / MAX) * 100}%`, background: "#000079" }} />
            </div>
          ))}
        </div>
        <div className="dv-axis">
          <span>Aug 26</span>
          <span>Sep 21</span>
          <span>Oct 17</span>
          <span>Nov 12</span>
        </div>
      </div>
    </div>
  );
}

// Colours and metrics below are sampled from /atelier-dashboard.png.
function DashPageStyles() {
  return (
    <style jsx global>{`
      .dv-page {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        padding: 2.75em 3em 2em;
        background: #f0eee5;
        overflow: hidden;
      }
      .dv-head {
        flex-shrink: 0;
        margin-bottom: 2em;
      }
      .dv-label {
        font-size: 0.72em;
        font-weight: 600;
        line-height: 1;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: #5a5750;
      }
      .dv-title {
        margin: 0.2em 0 0;
        font-family: var(--font-dash-serif), Georgia, serif;
        font-weight: 500;
        font-size: 2.75em;
        line-height: 1.1;
        letter-spacing: -0.01em;
        color: #141617;
      }
      .dv-head-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2em;
        margin-top: 0.75em;
      }
      .dv-desc {
        margin: 0;
        max-width: 44em;
        line-height: 1.45;
        color: #5a5750;
      }
      .dv-btn {
        flex-shrink: 0;
        padding: 0.7em 1.25em;
        border-radius: 999px;
        background: #000079;
        color: #ffffff;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
      }
      .dv-chips {
        display: flex;
        align-items: center;
        gap: 0.5em;
        margin-top: 1.5em;
      }
      .dv-chip {
        padding: 0.6em 1.05em;
        border: 1px solid #d8d4c7;
        border-radius: 999px;
        background: #ffffff;
        font-weight: 600;
        line-height: 1.2;
        white-space: nowrap;
      }
      .dv-chip[data-on="true"] {
        border-color: #000079;
        background: #000079;
        color: #ffffff;
      }
      .dv-note {
        margin-left: 0.5em;
        color: #5a5750;
      }
      .dv-card {
        background: #fffbf6;
        border: 1px solid #e2ded2;
        border-radius: 1.25em;
      }
      .dv-fill {
        flex: 1 1 auto;
        min-height: 0;
        overflow: hidden;
      }
      .dv-list {
        flex: 0 1 auto;
        min-height: 0;
        overflow: hidden;
      }
      .dv-muted {
        color: #5a5750;
      }
      .dv-link {
        font-weight: 600;
        color: #000079;
      }
      .dv-clip {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dv-tag {
        flex-shrink: 0;
        padding: 0.3em 0.8em;
        border-radius: 999px;
        background: #e6e3d8;
        font-size: 0.875em;
        font-weight: 600;
        white-space: nowrap;
      }

      /* Assistant */
      .dv-chat {
        display: flex;
        flex-direction: column;
        padding: 1.25em 1.5em 1.1em;
      }
      .dv-msgs {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 0.9em;
        overflow: hidden;
      }
      .dv-msg {
        flex-shrink: 0;
        max-width: 42em;
        line-height: 1.45;
        opacity: 0;
      }
      /* Messages arrive one by one each time the page is opened */
      .dash-pane[data-active="true"] .dv-msg {
        animation: dvMsgIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes dvMsgIn {
        from {
          opacity: 0;
          transform: translateY(0.6em);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .dv-msg[data-from="user"] {
        align-self: flex-end;
        padding: 0.6em 1.05em;
        border-radius: 1.1em 1.1em 0.3em 1.1em;
        background: #000079;
        color: #ffffff;
      }
      .dv-msg[data-from="assistant"] {
        align-self: flex-start;
      }
      .dv-msg-who {
        margin-bottom: 0.15em;
        font-size: 0.8em;
        font-weight: 600;
        color: #000079;
      }
      .dv-draft {
        display: flex;
        align-items: center;
        gap: 1em;
        margin-top: 0.65em;
        padding: 0.8em 0.9em 0.8em 1.1em;
        border: 1px solid #e2ded2;
        border-radius: 1em;
        background: #ffffff;
      }
      .dv-draft .dv-btn {
        padding: 0.55em 1.1em;
      }
      .dv-input {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        margin-top: 1.1em;
        padding: 0.45em 0.45em 0.45em 1.2em;
        border: 1px solid #d8d4c7;
        border-radius: 999px;
        background: #ffffff;
        color: #5a5750;
      }
      .dv-input i {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 2.1em;
        height: 2.1em;
        border-radius: 50%;
        background: #000079;
        color: #ffffff;
        font-style: normal;
        font-weight: 600;
      }

      /* Inbox */
      .dv-row {
        display: flex;
        align-items: center;
        gap: 1em;
        margin: 0 1.5em;
        padding: 1.05em 0;
        border-bottom: 1px solid #e2ded2;
      }
      .dv-row:last-child {
        border-bottom: 0;
      }
      .dv-row-main {
        flex: 1 1 auto;
        min-width: 0;
      }
      .dv-time {
        flex-shrink: 0;
        width: 3.5em;
        text-align: right;
        font-size: 0.875em;
      }

      /* Calendar */
      .dv-cal {
        display: flex;
        padding: 0.75em 1em 1em 0;
      }
      .dv-cal-hours {
        position: relative;
        flex: 0 0 4em;
        margin-top: 2.25em;
        font-size: 0.75em;
        color: #5a5750;
      }
      .dv-cal-hours span {
        position: absolute;
        right: 0.9em;
        transform: translateY(-50%);
        white-space: nowrap;
      }
      .dv-cal-day {
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        flex-direction: column;
        border-left: 1px solid #e2ded2;
      }
      .dv-cal-head {
        flex-shrink: 0;
        height: 1.95em;
        font-size: 0.875em;
        font-weight: 600;
        text-align: center;
      }
      .dv-cal-body {
        position: relative;
        flex: 1 1 auto;
      }
      .dv-cal-body i {
        position: absolute;
        left: 0;
        right: 0;
        border-top: 1px solid #ece8dd;
      }
      .dv-cal-event {
        position: absolute;
        left: 0.3em;
        right: 0.3em;
        padding: 0.4em 0.6em;
        border-radius: 0.5em;
        font-size: 0.8em;
        font-weight: 600;
        line-height: 1.25;
        overflow: hidden;
      }
      .dv-cal-event[data-tone="navy"] {
        background: #000079;
        color: #ffffff;
      }
      .dv-cal-event[data-tone="blue"] {
        background: #cde2fb;
        color: #000079;
      }
      .dv-cal-event[data-tone="tan"] {
        background: #e6e3d8;
        color: #141617;
      }

      /* Insights */
      .dv-stats {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 1em;
        margin-bottom: 2em;
        flex-shrink: 0;
      }
      .dv-stat {
        padding: 1.25em 1.3em 1.3em;
        min-width: 0;
      }
      .dv-stat-value {
        margin: 0.1em 0 0.15em;
        font-size: 1.6em;
        font-weight: 600;
        line-height: 1.3;
        color: #000079;
      }
      .dv-stat-sub {
        font-size: 0.8em;
        line-height: 1.35;
        color: #5a5750;
      }
      .dv-chart {
        display: flex;
        flex-direction: column;
        padding: 1.25em 1.5em 1em;
      }
      .dv-chart-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1em;
        flex-shrink: 0;
      }
      .dv-chart-head strong {
        font-weight: 600;
      }
      .dv-legend {
        display: flex;
        align-items: center;
        font-size: 0.8em;
        color: #5a5750;
        white-space: nowrap;
      }
      .dv-legend i {
        width: 0.7em;
        height: 0.7em;
        margin: 0 0.45em 0 1.2em;
        border-radius: 50%;
      }
      .dv-bars {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        gap: 1.6em;
        margin-top: 1em;
        padding: 0 1em;
        border-bottom: 1px solid #d8d4c7;
        background: repeating-linear-gradient(
          to top,
          transparent 0,
          transparent calc(33.333% - 1px),
          #ece8dd calc(33.333% - 1px),
          #ece8dd 33.333%
        );
      }
      .dv-bar {
        flex: 1 1 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
      }
      .dv-bar span {
        display: block;
      }
      .dv-bar span:first-child {
        border-radius: 0.25em 0.25em 0 0;
      }
      .dv-axis {
        display: flex;
        justify-content: space-between;
        flex-shrink: 0;
        margin-top: 0.5em;
        padding: 0 1em;
        font-size: 0.75em;
        color: #5a5750;
      }
    `}</style>
  );
}
