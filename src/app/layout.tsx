import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ReportModalProvider } from "@/components/ReportModal";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://breek-innovations.com";
const SITE_NAME = "Breek Innovations";
const TITLE =
  "Breek Innovations | Social media marketing for local businesses";
const DESCRIPTION =
  "Social media marketing for owner-run local businesses: a set number of posts every month, made and scheduled for you, with optional Instagram and Facebook ads management.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Breek Innovations",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Breek Innovations LLC", url: SITE_URL }],
  creator: "Breek Innovations LLC",
  publisher: "Breek Innovations LLC",
  keywords: [
    "local SEO agency",
    "Google Business Profile management",
    "Google Business Profile optimization",
    "generative engine optimization",
    "GEO agency",
    "AI search optimization",
    "ChatGPT SEO",
    "Perplexity optimization",
    "Google AI Overviews optimization",
    "answer engine optimization",
    "AEO",
    "AI visibility for small business",
    "AI visibility report",
    "local business marketing agency",
    "small business marketing dashboard",
    "Google Maps marketing",
    "small business marketing analytics",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [{ url: "/favicon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Breek Innovations — websites, apps, and AI automation for small businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2E6B47",
};

const META_PIXEL_ID = "1700865632041267";

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Breek Innovations LLC",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-green.png`,
  email: "hello@breek-innovations.com",
  description: DESCRIPTION,
  areaServed: "US",
  knowsAbout: [
    "Local search engine optimization",
    "Google Business Profile management",
    "Generative Engine Optimization",
    "AI search visibility",
    "Paid social advertising",
    "Marketing analytics dashboards for small business",
  ],
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${bricolage.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <div id="page-loader" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-green.png" alt="" width={96} height={96} />
        </div>
        <Script id="page-loader-hide" strategy="afterInteractive">
          {`
            (function(){
              var el = document.getElementById('page-loader');
              if (!el) return;
              var hide = function(){ el.classList.add('is-loaded'); };
              if (document.readyState === 'complete') { hide(); }
              else { window.addEventListener('load', hide, { once: true }); }
              setTimeout(hide, 3500);
            })();
          `}
        </Script>
        <ReportModalProvider>{children}</ReportModalProvider>
        <Script
          id="ld-organization"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSONLD) }}
        />
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}
