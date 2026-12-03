"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ReportSearchBar } from "./ReportSearchBar";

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
          build a distribution system that covers{" "}
          <span
            ref={slotRef}
            className="relative inline-block align-baseline"
            style={{
              color: "#2E6B47",
              minWidth: "6ch",
            }}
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
              {ROTATING_WORDS.reduce((a, b) => (a.length > b.length ? a : b))}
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

function LaptopFrame() {
  return (
    <div className="laptop-scene" aria-hidden="false">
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
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M8 3L4 6L8 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M4 3L8 6L4 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="browser-tab">
                      <span className="tab-favicon" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1 5a4 4 0 1 1 8 0a4 4 0 0 1-8 0Z" stroke="#9FB8A7" strokeWidth="1.2" />
                          <path d="M5 1v8M1 5h8" stroke="#9FB8A7" strokeWidth="1.2" />
                        </svg>
                      </span>
                      <span className="tab-label">app.breek.io/dashboard</span>
                    </div>
                    <div className="browser-trailing" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M4 5h6M4 7h6M4 9h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="browser-content">
                    <Image
                      src="/atelier-dashboard.png"
                      alt="Operations dashboard — ads, bookings, revenue and AI visibility in one view"
                      width={2400}
                      height={3360}
                      priority
                      sizes="(max-width: 1100px) 100vw, 1080px"
                      className="block h-full w-full"
                      style={{ objectFit: "cover", objectPosition: "top center" }}
                    />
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
          background: #ffffff;
        }
        .browser-chrome {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: linear-gradient(180deg, #ececec 0%, #e3e3e3 100%);
          border-bottom: 1px solid #d4d4d4;
          flex-shrink: 0;
        }
        .traffic-lights {
          display: flex;
          align-items: center;
          gap: 7px;
          padding-right: 4px;
        }
        .traffic-lights span {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.12);
        }
        .browser-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #8a8a8a;
          padding: 0 6px;
        }
        .browser-tab {
          flex: 0 1 300px;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          background: #ffffff;
          border-radius: 7px;
          box-shadow:
            inset 0 0 0 0.5px rgba(0, 0, 0, 0.08),
            0 1px 2px rgba(0, 0, 0, 0.04);
          min-width: 0;
        }
        .tab-favicon {
          display: inline-flex;
          flex-shrink: 0;
        }
        .tab-label {
          font-family: var(--font-sans);
          font-size: 12px;
          color: #3c4a41;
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
          padding: 0 6px;
        }
        .browser-content {
          flex: 1 1 auto;
          min-height: 0;
          overflow: hidden;
          background: #f5f5f1;
        }
        .browser-content :global(img) {
          display: block;
          width: 100%;
          height: 100%;
        }
        @container dash (max-width: 620px) {
          .browser-chrome {
            padding: 7px 9px;
            gap: 7px;
          }
          .traffic-lights span {
            width: 8px;
            height: 8px;
          }
          .browser-tab {
            padding: 4px 8px;
          }
          .tab-label {
            font-size: 10px;
          }
        }
      `}</style>
    </div>
  );
}
