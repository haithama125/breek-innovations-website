import Script from "next/script";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ResultsMarquee } from "@/components/ResultsMarquee";
import { WhatYouGet } from "@/components/WhatYouGet";
import { Work } from "@/components/Work";
import { Testimonials } from "@/components/Testimonials";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";

const SITE_URL = "https://breek-innovations.com";

const PROFESSIONAL_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Breek Innovations",
  url: SITE_URL,
  description:
    "Local marketing system for owner-run businesses — get found on Google, Google Maps and AI search (ChatGPT, Perplexity, Gemini, Google AI Overviews), run paid campaigns, and see revenue in one operations dashboard.",
  areaServed: { "@type": "Country", name: "United States" },
  priceRange: "$600–$2,000/mo",
  provider: { "@id": `${SITE_URL}/#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Local Visibility Package",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Essentials",
        price: "600",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "600",
          priceCurrency: "USD",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
        },
        description:
          "Google Business Profile upkeep, 8 monthly social posts, monthly AI visibility check, and a core operations dashboard.",
        itemOffered: {
          "@type": "Service",
          name: "Essentials local visibility plan",
        },
      },
      {
        "@type": "Offer",
        name: "Growth",
        price: "1200",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "1200",
          priceCurrency: "USD",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
        },
        description:
          "Everything in Essentials plus Meta ads management, AI-ready local articles, competitor watch, and a monthly 45-minute strategy call.",
        itemOffered: {
          "@type": "Service",
          name: "Growth local marketing plan",
        },
      },
      {
        "@type": "Offer",
        name: "Powerhouse",
        price: "2000",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "2000",
          priceCurrency: "USD",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
        },
        description:
          "Everything in Growth plus Google ads, email/SMS campaigns, a quarterly growth plan, and an AI assistant that knows your business.",
        itemOffered: {
          "@type": "Service",
          name: "Powerhouse marketing + operations plan",
        },
      },
    ],
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <Hero />
        <ResultsMarquee />
        <WhatYouGet />
        <Work />
        <Testimonials />
        <HowItWorks />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
      <RevealObserver />
      <Script
        id="ld-professional-service"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROFESSIONAL_SERVICE_JSONLD),
        }}
      />
    </div>
  );
}
