import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Local marketing FAQ — pricing, GEO vs SEO, dashboard & timelines",
  description:
    "Answers to the most common questions about working with Breek Innovations: pricing tiers, setup fee, how long results take, Generative Engine Optimization (GEO) vs traditional SEO, and what the operations dashboard actually shows.",
  keywords: [
    "local SEO FAQ",
    "GEO vs SEO",
    "Generative Engine Optimization explained",
    "small business marketing agency pricing",
    "Google Business Profile management FAQ",
    "AI visibility report",
  ],
  alternates: {
    canonical: "https://breek-innovations.com/faq/",
  },
  openGraph: {
    title:
      "Local marketing FAQ — pricing, GEO vs SEO, dashboard & timelines | Breek Innovations",
    description:
      "Pricing, timelines, GEO vs SEO, dashboard, and support — the questions most local business owners ask before they book.",
    url: "https://breek-innovations.com/faq/",
    type: "website",
  },
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[920px] px-5 pt-14 md:px-7 md:pt-20">
          <h1
            className="m-0 font-display font-bold text-[#13201A]"
            style={{
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Local marketing FAQ — pricing, timelines, GEO vs SEO.
          </h1>
          <p className="mt-5 max-w-[680px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            Common questions about our local SEO, Google Business Profile
            management, Generative Engine Optimization (GEO), paid ads, and the
            operations dashboard that ties them together. Don&apos;t see
            yours? A senior strategist replies within 24 hours.
          </p>
        </section>
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
