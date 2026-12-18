// Content shown in the hero and the Work section.
//
// PLACEHOLDER DATA. Every entry below is a stand-in until the real clips
// arrive. To swap one in:
//   1. Drop the video in /public/reels/ (9:16, H.264 .mp4, muted is fine,
//      ideally under ~3 MB) and a poster frame beside it (.jpg).
//   2. Point `src` and `poster` at the new files.
//   3. Set `client`, `category` and the real `views` figure, or remove
//      `views` to hide the count on that card.
//   4. Set `placeholder: false`.
// Do not publish view counts that are not the clip's real numbers.

export type ReelPlatform = "instagram" | "tiktok" | "youtube";

export type Reel = {
  id: string;
  /** Video path under /public. */
  src: string;
  /** Poster frame shown before the video loads and when motion is reduced. */
  poster: string;
  /**
   * View count, formatted the way the Reels grid shows it ("1.2M", "847K").
   * Shown bottom-left with a play icon. Leave undefined to show no count.
   */
  views?: string;
  /** Who the content was made for. */
  client: string;
  /** Short label for the kind of business. */
  category: string;
  platform: ReelPlatform;
  /** True while this entry is stand-in data. */
  placeholder: boolean;
};

export const REELS: Reel[] = [
  {
    id: "reel-01",
    src: "/reels/placeholder-01.mp4",
    poster: "/reels/placeholder-01.jpg",
    views: "1.2M",
    client: "Local restaurant",
    category: "Restaurant",
    platform: "instagram",
    placeholder: true,
  },
  {
    id: "reel-02",
    src: "/reels/placeholder-02.mp4",
    poster: "/reels/placeholder-02.jpg",
    views: "847K",
    client: "Coffee shop",
    category: "Cafe",
    platform: "tiktok",
    placeholder: true,
  },
  {
    id: "reel-03",
    src: "/reels/placeholder-03.mp4",
    poster: "/reels/placeholder-03.jpg",
    client: "Med spa",
    category: "Med spa",
    platform: "instagram",
    placeholder: true,
  },
  {
    id: "reel-04",
    src: "/reels/placeholder-04.mp4",
    poster: "/reels/placeholder-04.jpg",
    views: "412K",
    client: "Barbershop",
    category: "Barbershop",
    platform: "instagram",
    placeholder: true,
  },
  {
    id: "reel-05",
    src: "/reels/placeholder-05.mp4",
    poster: "/reels/placeholder-05.jpg",
    client: "Fitness studio",
    category: "Fitness",
    platform: "tiktok",
    placeholder: true,
  },
  {
    id: "reel-06",
    src: "/reels/placeholder-06.mp4",
    poster: "/reels/placeholder-06.jpg",
    views: "268K",
    client: "Food truck",
    category: "Food truck",
    platform: "youtube",
    placeholder: true,
  },
];

/** Reels that carry a view count, best first. Used where only winners show. */
export const TOP_REELS: Reel[] = REELS.filter((r) => r.views);
