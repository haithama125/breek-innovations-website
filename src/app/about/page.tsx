import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FinalCTA } from "@/components/FinalCTA";
import { ReelCard } from "@/components/ReelCard";
import { RevealObserver } from "@/components/RevealObserver";
import { REELS } from "@/lib/reels";
import { SERVICES } from "@/lib/services";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/about/`;
const PAGE_TITLE = "About Breek: a social media team for local businesses";
const PAGE_DESCRIPTION =
  "Breek Innovations is a Virginia social media marketing agency for local, owner-run businesses. One team plans, films, edits and posts your content, runs your ads and reports on it.";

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

const PRINCIPLES = [
  {
    title: "Your accounts stay yours",
    body: "We work inside your pages with the access you give us. If we ever part ways you keep the accounts, the logins and every video.",
  },
  {
    title: "Nothing posts without your yes",
    body: "You see the month's content before it goes out. It is your name on the door, so you get the last word.",
  },
  {
    title: "Honest numbers",
    body: "We report what the platforms report: views, reach, followers and enquiries. When something is an estimate we say so, and we do not promise results we cannot control.",
  },
  {
    title: "Prices in the open",
    body: "Three flat monthly plans, listed on the site. Ad spend is yours and goes straight to the platform, not through us.",
  },
];

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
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
        { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
      ],
    },
  ],
};

export default function AboutPage() {
  const clips = REELS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#13201A]">
      <Header />
      <main>
        <section className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-16 pt-14 md:px-7 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
              About Breek
            </p>
            <h1
              className="m-0 text-balance font-display font-bold"
              style={{
                fontSize: "clamp(36px, 5.2vw, 64px)",
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
              }}
            >
              The social media team for businesses that are busy running the business.
            </h1>
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.65] text-[#4D5A51]">
              Breek Innovations is a social media marketing agency based in Virginia. We
              work with local, owner-run businesses: restaurants, salons, med spas,
              practices, studios, shops and home services.
            </p>
            <p className="mt-4 max-w-[600px] text-[17px] leading-[1.65] text-[#4D5A51]">
              Most owners know they should be posting short-form video. Very few have the
              hours to plan it, film it, edit it and keep it going every week. That is the
              whole job we take on, so your pages stay active and local people keep
              seeing you.
            </p>
          </div>

          <ul
            aria-label="Recent work"
            className="m-0 grid list-none grid-cols-3 items-start gap-3 p-0 md:gap-4"
          >
            {clips.map((reel, i) => (
              <li key={reel.id} className={i === 1 ? "mt-8" : ""}>
                <ReelCard reel={reel} />
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#123222] text-[#F0F4EF]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9FD0AE]">
              How we work
            </p>
            <h2
              data-reveal="0"
              className="m-0 mb-9 max-w-[760px] text-balance font-display font-bold md:mb-12"
              style={{
                fontSize: "clamp(30px, 4vw, 52px)",
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
              }}
            >
              Four rules we do not bend.
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PRINCIPLES.map((item, i) => (
                <article
                  key={item.title}
                  data-reveal={String((i % 2) * 100)}
                  className="rounded-3xl bg-[#1A402C] p-7 md:p-9"
                >
                  <h3
                    className="m-0 font-display text-[24px] font-bold leading-[1.15] md:text-[28px]"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {item.title}
                  </h3>
                  <p className="m-0 mt-3 text-[15.5px] leading-[1.65] text-[#C9D6CD]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-7 md:py-24">
          <div className="lg:grid lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-16">
            <div data-reveal="0">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#2E6B47]">
                What we do
              </p>
              <h2
                className="m-0 text-balance font-display font-bold"
                style={{
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  lineHeight: 1.04,
                  letterSpacing: "-0.035em",
                }}
              >
                One team, four jobs.
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.6] text-[#4D5A51]">
                Social media only. We do not build websites or sell software, so all of our
                time goes into content, pages and ads.
              </p>
              <a
                href="/pricing/"
                className="pill-dark mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-[15px] font-semibold"
              >
                See plans and prices
              </a>
            </div>
            <dl className="m-0 mt-10 divide-y divide-[#DCE3DA] border-y border-[#DCE3DA] lg:mt-0">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="grid gap-2 py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8"
                >
                  <dt
                    className="font-display text-[20px] font-bold"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {service.name}
                  </dt>
                  <dd className="m-0 text-[15.5px] leading-[1.65] text-[#4D5A51]">
                    {service.body}
                  </dd>
                </div>
              ))}
            </dl>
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
