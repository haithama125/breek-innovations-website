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
import { SERVICES } from "@/lib/services";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Services only, no prices: plan pricing is not final (see src/lib/plans.ts),
// so nothing here may carry a price, a price range or a setup fee.
const PROFESSIONAL_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  areaServed: { "@type": "Country", name: "United States" },
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Social media marketing services",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.body,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    })),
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
