// Content shown in the hero and the Work section.
//
// Every clip here is real work: short cuts from finished ads we produced for
// Breek & Co. Fine Jewelry. To add one:
//   1. Drop the video in /public/reels/ (9:16, H.264 .mp4, muted is fine,
//      ideally under ~3 MB) and a poster frame beside it (.jpg).
//   2. Add an entry below with `client`, `category` and, only if you have the
//      clip's real number, `views`.
// Do not publish view counts that are not the clip's real numbers. The counts
// below are PLACEHOLDERS, not real figures: VIEWS_ARE_SAMPLE keeps a "sample
// figures" note on the page. Replace every `views` with the clip's real
// number (or delete it), then set VIEWS_ARE_SAMPLE to false, before go-live.

/** True while the `views` values below are made-up placeholders. */
export const VIEWS_ARE_SAMPLE = true;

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
  /** Short label for the kind of piece. */
  category: string;
  platform: ReelPlatform;
  /** True while this entry is stand-in data. */
  placeholder: boolean;
};

const BREEK_CO = "Breek & Co. Fine Jewelry";

export const REELS: Reel[] = [
  {
    id: "breekco-jewelry-01",
    views: "1.8M",
    src: "/reels/breekco-jewelry-01.mp4",
    poster: "/reels/breekco-jewelry-01.jpg",
    client: BREEK_CO,
    category: "Brand ad",
    platform: "instagram",
    placeholder: false,
  },
  {
    id: "breekco-cat-01",
    views: "1.2M",
    src: "/reels/breekco-cat-01.mp4",
    poster: "/reels/breekco-cat-01.jpg",
    client: BREEK_CO,
    category: "Sale ad",
    platform: "instagram",
    placeholder: false,
  },
  {
    id: "breekco-jewelry-02",
    views: "847K",
    src: "/reels/breekco-jewelry-02.mp4",
    poster: "/reels/breekco-jewelry-02.jpg",
    client: BREEK_CO,
    category: "Product film",
    platform: "tiktok",
    placeholder: false,
  },
  {
    id: "breekco-jewelry-03",
    views: "512K",
    src: "/reels/breekco-jewelry-03.mp4",
    poster: "/reels/breekco-jewelry-03.jpg",
    client: BREEK_CO,
    category: "3D product",
    platform: "instagram",
    placeholder: false,
  },
  {
    id: "breekco-cat-02",
    views: "263K",
    src: "/reels/breekco-cat-02.mp4",
    poster: "/reels/breekco-cat-02.jpg",
    client: BREEK_CO,
    category: "Paid social",
    platform: "instagram",
    placeholder: false,
  },
  {
    id: "breekco-jewelry-04",
    views: "124K",
    src: "/reels/breekco-jewelry-04.mp4",
    poster: "/reels/breekco-jewelry-04.jpg",
    client: BREEK_CO,
    category: "Jewelry",
    platform: "youtube",
    placeholder: false,
  },
];

/** Reels that carry a view count, best first. Used where only winners show. */
export const TOP_REELS: Reel[] = REELS.filter((r) => r.views);
