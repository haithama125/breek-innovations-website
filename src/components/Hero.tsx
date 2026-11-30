import { BookACall } from "./BookACall";
import { LaptopVisual } from "./LaptopVisual";
import { ContactTrigger } from "./ContactFormModal";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1240px] px-7 pt-14 pb-4 md:pt-24 md:pb-8">
      <div className="mx-auto max-w-[1000px] text-center">
        <h1
          className="hero-heading font-display font-bold m-0 text-balance"
          style={{
            fontSize: "clamp(52px, 8vw, 108px)",
            lineHeight: 0.98,
            letterSpacing: "-0.045em",
          }}
        >
          An investment into your own{" "}
          <span style={{ color: "#2E6B47" }}>business.</span>
        </h1>
        <div className="hero-cta mt-9 flex flex-wrap justify-center gap-3">
          <BookACall className="text-base px-[30px] py-4">
            Book a call
          </BookACall>
          <ContactTrigger
            source="hero"
            className="pill-outline inline-flex items-center justify-center rounded-full px-[30px] py-4 text-base font-semibold"
          >
            Get in touch
          </ContactTrigger>
        </div>
      </div>
      <div className="mt-14 md:mt-20">
        <LaptopVisual />
      </div>
    </section>
  );
}
