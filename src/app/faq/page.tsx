import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { RevealObserver } from "@/components/RevealObserver";
import { REPORT_NAME, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/faq/`;
const PAGE_TITLE = "Social media marketing FAQ: content, ads, plans and contracts";
const PAGE_DESCRIPTION = `Plain answers for local business owners: the free ${REPORT_NAME}, platforms, who makes the content, ads on Instagram and Facebook, contracts and plans.`;
const SHARE_DESCRIPTION =
  "The questions local business owners ask before they hand over their social media: the free report, platforms, content, ads, contracts and plans.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "social media marketing FAQ",
    "social media agency for local businesses",
    "social media management for small business",
    "short-form video for local business",
    "Instagram Reels for local business",
    "TikTok marketing for local business",
    "Instagram and Facebook ads for local business",
    "free social media report",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  // A page-level openGraph or twitter object replaces the one in the root
  // layout, so the site name and share image are repeated here.
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: SHARE_DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME}: ${SITE_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: SHARE_DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[920px] px-5 pt-14 md:px-7 md:pt-20">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
            FAQ
          </p>
          <h1
            className="m-0 font-display font-bold text-[#13201A]"
            style={{
              fontSize: "clamp(34px, 5vw, 56px)",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Social media marketing questions, answered plainly.
          </h1>
          <p className="mt-5 max-w-[680px] text-[16.5px] leading-[1.6] text-[#4D5A51]">
            How we work with local businesses: the free {REPORT_NAME}, the
            platforms we cover, who makes the content, ads on Instagram and
            Facebook, contracts and plans. Do not see your question? Email us
            and we will reply within 24 hours.
          </p>
        </section>
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      {/* FinalCTA fades in on scroll. Without the observer it stays invisible. */}
      <RevealObserver />
    </div>
  );
}
