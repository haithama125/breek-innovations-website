const quotes = [
  {
    quote:
      "They shipped exactly what was scoped, on the date on the contract. Made me back triple what I spent.",
    name: "Yousef Ahmad",
    role: "VP Engineering · Intake.IQ",
    delay: 0,
  },
  {
    quote:
      "They were easy to work with and improved sales by 175% for my media company.",
    name: "Zack Hakim",
    role: "CEO · Bluum Media",
    delay: 120,
  },
];

export function Testimonials() {
  return (
    <section className="bg-[#123222] text-[#F0F4EF]">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
        <h2
          data-reveal="0"
          className="mb-8 text-balance font-display font-bold md:mb-11"
          style={{
            fontSize: "clamp(34px, 4.2vw, 56px)",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          Don&apos;t take our word for it
        </h2>
        <div
          className="grid gap-x-12 gap-y-10"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          }}
        >
          {quotes.map((q) => (
            <div
              key={q.name}
              data-reveal={String(q.delay)}
              className="flex flex-col justify-between gap-7 border-t border-[#3B6B4E] pt-7 md:gap-10 md:pt-9"
            >
              <p
                className="m-0 font-display font-medium text-pretty"
                style={{
                  fontSize: "clamp(24px, 2.4vw, 32px)",
                  lineHeight: 1.25,
                  letterSpacing: "-0.02em",
                }}
              >
                “{q.quote}”
              </p>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-base font-semibold">{q.name}</div>
                  <div className="text-sm text-[#9FB8A7]">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
