const PILLARS = [
  {
    tag: "LOCAL SEARCH",
    title: "Get found on Google & Maps",
    body: "Google Business Profile, listings synced everywhere, local SEO fixes, and review growth — so you show up when nearby customers search.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 25c6-6.5 9-11 9-14.5A9 9 0 0 0 5 10.5C5 14 8 18.5 14 25Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    delay: 0,
  },
  {
    tag: "AI ANSWERS",
    title: "Get named by ChatGPT & AI search",
    body: "Your site made AI-readable, structured entity data, and local articles that get you cited by ChatGPT, Perplexity, Gemini and Google AI Overviews.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 4v4M14 20v4M4 14h4M20 14h4M7 7l3 3M18 18l3 3M21 7l-3 3M10 18l-3 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
    delay: 100,
  },
  {
    tag: "OPERATIONS",
    title: "See what's actually working",
    body: "A dashboard that shows ad spend vs revenue, which campaigns bring in quote requests, and where your money is being wasted. No more agency reports with no answers.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="20" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 17l3-4 3 2 4-6 2 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    delay: 200,
  },
];

export function WhatYouGet() {
  return (
    <section id="services" className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
      <div data-reveal="0" className="mb-10 max-w-[720px] md:mb-14">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
          One service. Three ways to grow.
        </p>
        <h2
          className="m-0 text-balance font-display font-bold"
          style={{
            fontSize: "clamp(34px, 4.4vw, 56px)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          Get found on Google, Maps and AI — and see what's working in one dashboard.
        </h2>
        <p className="mt-5 max-w-[620px] text-[17px] leading-[1.55] text-[#4D5A51]">
          Every plan covers all three. Pick the tier that matches how much growth you're
          ready to drive.
        </p>
      </div>

      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
      >
        {PILLARS.map((p) => (
          <article
            key={p.tag}
            data-reveal={String(p.delay)}
            className="group flex flex-col rounded-2xl border border-[#DCE3DA] bg-white p-6 transition hover:border-[#2E6B47] hover:shadow-[0_18px_40px_rgba(19,32,26,0.08)] md:p-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E3EEE4] text-[#2E6B47]">
              {p.icon}
            </div>
            <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E6B47]">
              {p.tag}
            </div>
            <h3
              className="mt-2 font-display text-[24px] font-bold text-[#13201A]"
              style={{ letterSpacing: "-0.02em" }}
            >
              {p.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
