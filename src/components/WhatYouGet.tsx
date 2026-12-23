import Image from "next/image";
import { SERVICES } from "@/lib/services";

export function WhatYouGet() {
  return (
    <section id="services" className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
      <h2
        data-reveal="0"
        className="m-0 mb-10 max-w-[760px] text-balance font-display font-bold md:mb-14"
        style={{
          fontSize: "clamp(34px, 4.4vw, 56px)",
          lineHeight: 1.02,
          letterSpacing: "-0.04em",
        }}
      >
        Your social media, planned, filmed and posted for you.
      </h2>

      {/* 1 column on phones, 2x2 on tablets, 4 across on wide screens. */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {SERVICES.map((service, i) => (
          <article key={service.id} data-reveal={String(i * 100)}>
            {/* Decorative illustration. The heading below says what the
                service is, so it carries no alt text. */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#DCEBDD] sm:aspect-[16/10] xl:aspect-[4/3]">
              <Image
                src={`/services/${service.id}.jpg`}
                alt=""
                fill
                sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3
              className="mt-5 text-balance font-display text-[22px] font-bold leading-[1.15] text-[#13201A]"
              style={{ letterSpacing: "-0.02em" }}
            >
              {service.title}
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4D5A51]">{service.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
