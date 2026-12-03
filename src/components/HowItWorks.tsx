const steps = [
  {
    label: "01 · DAY 1",
    title: "Free visibility report",
    body: "Enter your business name. We send a scored report on how you show up across Google, Maps and AI, plus the top 3 fixes.",
    delay: 0,
  },
  {
    label: "02 · WEEK 1",
    title: "Pick your plan",
    body: "30-minute call to walk through your report. You pick Essentials, Growth, or Powerhouse. We kick off the $750 setup.",
    delay: 100,
  },
  {
    label: "03 · WEEKS 2–4",
    title: "We build your system",
    body: "Google Business Profile, listings cleanup, dashboard setup, AI-readable site, first month of content. You get a live dashboard.",
    delay: 200,
  },
  {
    label: "04 · ONGOING",
    title: "We run it, you see it work",
    body: "Posts, ads, reports and AI visibility handled every month. You log into the dashboard and see what's bringing in customers.",
    delay: 300,
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
      <h2
        data-reveal="0"
        className="mb-9 font-display font-bold md:mb-12"
        style={{
          fontSize: "clamp(34px, 4.2vw, 56px)",
          lineHeight: 1.02,
          letterSpacing: "-0.04em",
        }}
      >
        How it works
      </h2>
      <div
        className="grid gap-5"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        }}
      >
        {steps.map((s) => (
          <div
            key={s.title}
            data-reveal={String(s.delay)}
            className="border-t-[3px] border-[#2E6B47] pt-6"
          >
            <div className="mb-3.5 font-mono text-xs text-[#2E6B47]">
              {s.label}
            </div>
            <div
              className="mb-2.5 font-display text-2xl font-bold"
              style={{ letterSpacing: "-0.02em" }}
            >
              {s.title}
            </div>
            <div className="text-[15px] leading-[1.55] text-[#4D5A51]">
              {s.body}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
