import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { RevealObserver } from "@/components/RevealObserver";
import { CONTACT_EMAIL } from "@/lib/config";
import { PLANS } from "@/lib/plans";
import { REPORT_NAME, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/contact/`;
const PAGE_TITLE = "Contact Breek";
const PAGE_DESCRIPTION =
  "Talk to Breek about social media for your local business. Email us and we reply within 24 hours, or start with a free report on how your business shows up on social.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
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

function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`;
}

const PLAN_EMAIL_BODY =
  "Business name:\nWhere you are based:\nYour Instagram or main social page:\nWhat you want social media to do for you:\n";

const NEXT_STEPS = [
  {
    label: "01",
    title: "You email us",
    body: "Tell us your business name, where you are and what you want from social media. Two lines is enough.",
  },
  {
    label: "02",
    title: "We reply within 24 hours",
    body: "A real reply from the person who would run your account, with a time for a short call.",
  },
  {
    label: "03",
    title: "We talk it through",
    body: "We look at your pages together, answer your questions and tell you plainly which plan fits, or if none does.",
  },
];

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-14 md:px-7 md:pb-24 md:pt-20">
          <div className="max-w-[820px]">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
              Contact
            </p>
            <h1
              className="m-0 text-balance font-display font-bold"
              style={{
                fontSize: "clamp(36px, 5.4vw, 64px)",
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
              }}
            >
              Tell us about your business.
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#4D5A51]">
              Email is the fastest way to reach us. We reply within 24 hours, and there is
              no sales script on the other end.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <article
              className="flex flex-col justify-between gap-10 rounded-3xl p-7 text-[#F0F4EF] md:p-10"
              style={{
                background:
                  "radial-gradient(120% 140% at 0% 100%, #4A8A61 0%, #245638 42%, #123222 100%)",
              }}
            >
              <div>
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
                  Email us
                </p>
                <a
                  href={mailto("Social media for my business", PLAN_EMAIL_BODY)}
                  className="mt-4 block font-display font-bold text-[#F0F4EF] underline-offset-4 [overflow-wrap:anywhere] hover:underline"
                  style={{
                    fontSize: "clamp(24px, 3.4vw, 40px)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {CONTACT_EMAIL}
                </a>
                <p className="m-0 mt-4 max-w-[440px] text-[15.5px] leading-[1.6] text-[#C9D6CD]">
                  Breek Innovations LLC · Virginia. We work with local businesses across
                  DC, Maryland and Virginia, and remotely elsewhere in the United States.
                </p>
              </div>
              <div>
                <p className="m-0 mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9FB8A7]">
                  Already know your plan?
                </p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {PLANS.map((plan) => (
                    <li key={plan.id}>
                      <a
                        href={mailto(`${plan.name} plan`, PLAN_EMAIL_BODY)}
                        className="inline-flex items-center rounded-full bg-[#F0F4EF] px-4 py-2.5 text-[14px] font-semibold text-[#123222] transition-colors hover:bg-white"
                      >
                        Ask about {plan.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-8 rounded-3xl border border-[#DCE3DA] bg-white p-7 md:p-10">
              <div>
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                  Not ready to talk?
                </p>
                <h2
                  className="m-0 mt-4 font-display text-[28px] font-bold leading-[1.1] md:text-[34px]"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  Start with the free {REPORT_NAME}.
                </h2>
                <p className="m-0 mt-4 text-[15.5px] leading-[1.6] text-[#4D5A51]">
                  Enter your business name and we email you a short report in about 5
                  minutes: a score, what is already working and the top 3 fixes. No logins
                  needed.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="/free-social-media-report/"
                  className="pill-primary inline-flex items-center justify-center rounded-full px-5 py-3 text-[15px] font-semibold"
                >
                  Get my free report
                </a>
                <a
                  href="/pricing/"
                  className="pill-outline inline-flex items-center justify-center rounded-full px-5 py-3 text-[15px] font-semibold"
                >
                  See pricing
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="border-t border-[#E6EBE4] bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
            <h2
              data-reveal="0"
              className="m-0 mb-9 font-display font-bold md:mb-12"
              style={{
                fontSize: "clamp(30px, 3.8vw, 48px)",
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
              }}
            >
              What happens next
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {NEXT_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  data-reveal={String(i * 100)}
                  className="border-t-[3px] border-[#2E6B47] pt-6"
                >
                  <div className="mb-3.5 font-mono text-xs text-[#2E6B47]">{step.label}</div>
                  <h3
                    className="m-0 mb-2.5 font-display text-2xl font-bold"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {step.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.55] text-[#4D5A51]">{step.body}</p>
                </div>
              ))}
            </div>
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
