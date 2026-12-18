"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Reel } from "@/lib/reels";

type Props = {
  reel: Reel;
  className?: string;
  style?: CSSProperties;
  /** Show the client / category label over the top of the card. */
  showLabel?: boolean;
  /** Hide the view count even if the reel has one. */
  hideViews?: boolean;
  /** Decorative cards (hero background) are hidden from assistive tech. */
  decorative?: boolean;
};

/**
 * A 9:16 reel tile: looping muted video, poster fallback, and the view count
 * bottom-left with a play glyph, the way a profile's Reels grid shows it.
 * The video only plays while the card is on screen, and never autoplays for
 * visitors who ask for reduced motion.
 */
export function ReelCard({
  reel,
  className = "",
  style,
  showLabel = false,
  hideViews = false,
  decorative = false,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // play() rejects if the browser blocks autoplay; the poster stays.
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const views = hideViews ? undefined : reel.views;
  const label = views
    ? `${reel.client} reel, ${views} views`
    : `${reel.client} reel`;

  return (
    <figure
      className={`reel-card ${className}`}
      style={style}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : label}
      role={decorative ? undefined : "img"}
    >
      <video
        ref={videoRef}
        className="reel-card-media"
        src={reel.src}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="reel-card-scrim" aria-hidden="true" />
      {showLabel && (
        <span className="reel-card-label" aria-hidden="true">
          {reel.category}
        </span>
      )}
      {views && (
        <span className="reel-card-views" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none">
            <path
              d="M4.2 2.9v10.2a.6.6 0 0 0 .92.5l8-5.1a.6.6 0 0 0 0-1L5.12 2.4a.6.6 0 0 0-.92.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          {views}
        </span>
      )}
    </figure>
  );
}
