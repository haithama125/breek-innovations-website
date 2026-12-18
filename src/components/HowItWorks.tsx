import { REPORT_NAME } from "@/lib/site";

const steps = [
  {
    label: "01 · TODAY",
    title: "Get your free report",
    body: `Enter your business name. In about 5 minutes we email your ${REPORT_NAME}: an estimate of how much of your local audience you are missing, your score, and the top 3 fixes.`,
    delay: 0,
  },
  {
    label: "02 · FIRST CALL",
    title: "Pick your plan",
    body: "We walk through your report together, agree what to post and where, and you choose the plan that fits. Your accounts and your content stay yours.",
    delay: 100,
  },
  {
    label: "03 · FIRST MONTH",
    title: "We plan and film",
    body: "We build your content calendar, come to your business to shoot, then edit and caption your first posts and short-form videos. You approve the calendar before anything goes out.",
    delay: 200,
  },
  {
    label: "04 · EVERY MONTH",
    title: "We post and report",
    body: "Content goes out every week and we reply to comments and messages. Each month you get a clear report on views, reach, followers and enquiries, and a call to plan what comes next.",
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
