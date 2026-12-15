import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Social media marketing FAQ: pricing, posts, ads and timelines",
  description:
    "Answers to common questions about the Breek Innovations social media plan: pricing, posts, the optional Meta ads add-on and how long results take.",
  keywords: [
    "social media marketing FAQ",
    "social media management pricing",
    "Meta ads management FAQ",
    "small business social media agency",
  ],
  alternates: {
    canonical: "https://breek-innovations.com/faq/",
  },
  openGraph: {
    title:
      "Social media marketing FAQ: pricing, posts, ads and timelines | Breek Innovations",
    description:
      "Pricing, posts, Meta ads and timelines: what owners ask before they start.",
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
            Social media marketing FAQ
          </h1>
          <p className="mt-5 max-w-[680px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            Pricing, posts, Meta ads and timelines: what owners ask before they start.
          </p>
        </section>
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
