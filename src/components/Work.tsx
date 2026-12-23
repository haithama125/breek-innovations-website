import Image from "next/image";
import { REELS } from "@/lib/reels";
import { ReelCard } from "./ReelCard";

export function Work() {
  // True while any tile is stand-in footage (see src/lib/reels.ts). The note
  // under the row disappears by itself once every reel is a real clip.
  const hasPlaceholders = REELS.some((reel) => reel.placeholder);

  return (
    <section id="work" className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
      <div
        data-reveal="0"
        className="mb-8 md:mb-11 lg:flex lg:items-end lg:justify-between lg:gap-12"
      >
        <div className="max-w-[720px]">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
            Our work
          </p>
          <h2
            className="m-0 text-balance font-display font-bold"
            style={{
              fontSize: "clamp(34px, 4.2vw, 56px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Content people stop and watch.
          </h2>
        </div>
        <p className="mb-0 mt-5 max-w-[600px] text-[17px] leading-[1.55] text-[#4D5A51] lg:mb-1.5 lg:mt-0 lg:max-w-[400px]">
          Cuts from ads we wrote, produced and edited for Breek &amp; Co. Fine
          Jewelry. The same team plans, films and edits yours.
        </p>
      </div>

      {/*
        Phones and tablets: one swipeable row that runs to the screen edges,
        with the next tile peeking in. Wide screens: all six across, every
        second tile dropped a little so the row reads as a set.
        The row scrolls inside itself, so the page never scrolls sideways.
        Its bottom padding leaves room for the tile shadows (a scrolling box
        clips them otherwise); the negative margin gives that space back.
      */}
      <div data-reveal="100" className="-mx-5 -mb-8 md:-mx-7 lg:mx-0 lg:mb-0">
        <ul
          aria-label="Short-form videos"
          className="m-0 flex list-none snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-14 pt-1 [scrollbar-width:none] md:scroll-px-7 md:px-7 lg:grid lg:snap-none lg:grid-cols-6 lg:items-start lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-0 [&::-webkit-scrollbar]:hidden"
        >
          {REELS.map((reel) => (
            <li
              key={reel.id}
              className="w-[56vw] max-w-[230px] flex-none snap-start lg:w-auto lg:max-w-none lg:even:mt-8"
            >
              <ReelCard reel={reel} showLabel />
            </li>
          ))}
        </ul>
      </div>

      {hasPlaceholders && (
        <p className="relative m-0 font-mono text-[11px] uppercase leading-[1.6] tracking-[0.14em] text-[#6B776F] lg:mt-5">
          Sample clips for now. Client videos are on the way.
        </p>
      )}

      <article
        data-reveal="0"
        className="work-card mt-8 overflow-hidden rounded-3xl border border-[#DCE3DA] bg-white md:mt-12 md:flex md:items-stretch"
      >
        <div className="flex h-[150px] items-center justify-center bg-[#EDF3EC] md:h-auto md:w-[300px] md:flex-none">
          <Image
            src="/youtube-logo.png"
            alt="YouTube"
            width={300}
            height={220}
            className="block h-auto w-[130px] md:w-[150px]"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center p-5 md:px-10 md:py-9">
          <div className="mb-2.5 font-mono text-xs text-[#2E6B47]">
            CONTENT CREATION
          </div>
          <h3
            className="m-0 mb-2 text-balance font-display text-2xl font-bold md:text-[34px] md:leading-[1.08]"
            style={{ letterSpacing: "-0.025em" }}
          >
            Over 8 Million Views On YouTube
          </h3>
          <p className="m-0 max-w-[520px] text-[15px] leading-[1.55] text-[#4D5A51] md:text-base">
            Content with brand promotions that goes viral and makes sales.
          </p>
        </div>
      </article>
    </section>
  );
}
