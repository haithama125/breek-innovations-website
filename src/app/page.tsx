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
import { OFFER } from "@/lib/offer";

const SITE_URL = "https://breek-innovations.com";

const monthlyOffer = (name: string, price: string, description: string) => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "USD",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "USD",
    referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
  },
  description,
  itemOffered: { "@type": "Service", name },
});

const PROFESSIONAL_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "Breek Innovations",
  url: SITE_URL,
  description:
    "Social media marketing for owner-run local businesses: a set number of posts every month, made and scheduled for you, with optional Meta (Instagram & Facebook) ads management.",
  areaServed: { "@type": "Country", name: "United States" },
  priceRange: `$${OFFER.monthlyPrice}/mo`,
  provider: { "@id": `${SITE_URL}/#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Social Media Marketing",
    itemListElement: [
      monthlyOffer(
        OFFER.name,
        OFFER.monthlyPrice.replace(/,/g, ""),
        `${OFFER.postsPerMonth} posts a month on ${OFFER.platforms}, a monthly content calendar, scheduling and a monthly report.`,
      ),
      monthlyOffer(
        "Meta ads management (add-on)",
        OFFER.metaAdsPrice.replace(/,/g, ""),
        "Instagram and Facebook ad campaigns set up and managed monthly. Ad spend is paid directly to Meta.",
      ),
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
