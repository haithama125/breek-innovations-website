import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { FinalCTA } from "@/components/FinalCTA";
import { RevealObserver } from "@/components/RevealObserver";
import { CONTACT_EMAIL } from "@/lib/config";
import {
  PLANS,
  PLANS_ARE_PLACEHOLDER,
  PLANS_FROM_PRICE,
  PLAN_TERMS,
  planPriceNumber,
} from "@/lib/plans";
import { REPORT_NAME, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/pricing/`;
const PAGE_TITLE = "Social media marketing pricing: three monthly plans";
const PAGE_DESCRIPTION = PLANS_ARE_PLACEHOLDER
  ? "Three monthly social media plans for local businesses: short-form video, posting, ads management and strategy calls."
  : `Three monthly social media plans for local businesses, from ${PLANS_FROM_PRICE} a month: short-form video, editing, posting, ads management, ideas and strategy calls.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "social media marketing pricing",
    "social media management packages",
    "social media agency cost for small business",
    "short-form video package",
    "Instagram Reels package for local business",
    "social media ads management pricing",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: `${SITE_NAME}: ${SITE_TAGLINE}` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
    images: ["/og.png"],
  },
};

const growth = PLANS.find((plan) => plan.id === "growth") ?? PLANS[0];

const EVERY_PLAN = [
  {
    title: "We make the content",
    body: "Ideas, filming, editing, captions and cover frames. You do not need to script anything or learn an editing app.",
  },
  {
    title: "You approve before it posts",
    body: "You see the month's content before it goes out. Approving it takes a few minutes.",
  },
  {
    title: "One point of contact",
    body: "The same person plans your content, answers your questions and runs your calls.",
  },
  {
    title: "A report you can read",
    body: "Each month: views, reach, followers and enquiries, in plain words, with what we will change next.",
  },
];

const PRICING_FAQS = [
  {
    q: "Which plan should I pick?",
    a: `Most local businesses start on ${growth.name}. ${growth.videos} videos a month is enough to post two or three times a week, and it is the first plan that includes ads management, so your best videos get in front of people near you. Pick Essentials if you want to stay active without ads. Pick Powerhouse if you want to post most days or run several offers at once.`,
  },
  {
    q: "Is ad spend included in the price?",
    a: "No. The plan covers our work. What you spend on Instagram and Facebook ads is separate: you set the budget and pay Meta directly, so you always see exactly where it went.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. The monthly price is the price.",
  },
  {
    q: "Is there a contract?",
    a: PLAN_TERMS,
  },
  {
    q: "Can I change plans later?",
    a: "Yes. You can move up or down from the start of your next month. Email us and we will change it.",
  },
  {
    q: "What happens to my accounts and videos if I leave?",
    a: "They are yours. You keep your accounts, your logins and every video we made for you.",
  },
];

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Social media marketing plans",
      description: PAGE_DESCRIPTION,
      serviceType: "Social media marketing",
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "United States" },
      ...(PLANS_ARE_PLACEHOLDER
        ? {}
        : {
            offers: PLANS.map((plan) => ({
              "@type": "Offer",
              name: `${plan.name} plan`,
              description: plan.features.join(". "),
              url: PAGE_URL,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: planPriceNumber(plan),
                priceCurrency: "USD",
                unitText: "MONTH",
              },
            })),
          }),
    },
    {
      "@type": "FAQPage",
      mainEntity: PRICING_FAQS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Pricing", item: PAGE_URL },
      ],
    },
  ],
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[920px] px-5 pb-12 pt-14 text-center md:px-7 md:pb-16 md:pt-20">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
            Pricing
          </p>
          <h1
            className="m-0 text-balance font-display font-bold"
            style={{
              fontSize: "clamp(36px, 5.4vw, 64px)",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Three plans. One flat monthly price.
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-[1.6] text-[#4D5A51]">
            Every plan is the same team doing the same work: we plan, film, edit and post
            your short-form video. The plans differ in how many videos you get and how much
            else we take on. No setup fee, and no price hidden behind a call.
          </p>
        </section>

        <Pricing />

        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
          <h2
            data-reveal="0"
            className="m-0 mb-9 max-w-[720px] text-balance font-display font-bold md:mb-12"
            style={{
              fontSize: "clamp(30px, 3.8vw, 48px)",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
            }}
          >
            What comes with every plan.
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {EVERY_PLAN.map((item, i) => (
              <article
                key={item.title}
                data-reveal={String(i * 100)}
                className="rounded-2xl border border-[#DCE3DA] bg-white p-6 md:p-7"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#4A8A61]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="mt-3 font-display text-[22px] font-bold leading-[1.15]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4D5A51]">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#E6EBE4] bg-white">
          <div className="mx-auto max-w-[920px] px-5 py-16 md:px-7 md:py-24">
            <h2
              className="m-0 mb-9 font-display font-bold md:mb-12"
              style={{
                fontSize: "clamp(30px, 3.8vw, 48px)",
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
              }}
            >
              Pricing questions.
            </h2>
            <div className="divide-y divide-[#DCE3DA] border-y border-[#DCE3DA]">
              {PRICING_FAQS.map((item, i) => (
                <details key={item.q} className="group py-6" {...(i === 0 ? { open: true } : {})}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <h3 className="m-0 flex-1 font-display text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] md:text-[20px]">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DCE3DA] text-[#4C8A62] transition-transform duration-200 group-open:rotate-45"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M6 1v10M1 6h10"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="m-0 mt-4 max-w-[760px] text-[15.5px] leading-[1.65] text-[#4D5A51]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
            <p className="mt-10 text-[14px] text-[#6B776F]">
              Not sure which plan fits? Start with the free {REPORT_NAME}, or email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#2E6B47] underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              . More answers are in the{" "}
              <a href="/faq/" className="text-[#2E6B47] underline-offset-2 hover:underline">
                FAQ
              </a>
              .
            </p>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSONLD).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
