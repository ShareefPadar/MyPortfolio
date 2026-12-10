import type { Metadata } from "next";
import Script from 'next/script';
import { Geist, Geist_Mono, Silkscreen } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChromeGate from "@/components/ChromeGate";
import PixelCursor from "@/components/px/PixelCursor";
import PixelGuide from "@/components/px/PixelGuide";
import EraRail from "@/components/px/EraRail";
import EraSwitch from "@/components/px/EraSwitch";
import { INTRO_SCRIPT } from "@/components/px/useEraIntro";
import site from "@/era-system/content/site.json";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";


/* ── 8-bit design system faces (spec §2) ──────────────────────────
   Three faces, gated by what a string IS, not by heading level:
     sentence  → Geist        (even a 40px H1)
     label     → Geist Mono   (tags, meta, eyebrows, nav, timestamps)
     statement → Silkscreen   (max 5 words: hero, page titles, buttons)

   Geist Mono stands in for Departure Mono, which the spec names but which
   is not on Google Fonts. Swapping it later is one @font-face change.

   Silkscreen uses display:'block', not 'swap': its metrics are unlike any
   fallback, so swapping mid-load throws the hero around violently. */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "block",
  variable: "--font-silkscreen",
});

const SHARE_ALT = "Time Machine: Shareef Padar's portfolio. A figure walks into a glowing time portal. Product designer, marketplaces.";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.shareefpadar.com'),
  title: 'Shareef Padar | Marketplace Product Designer, Dubai',
  description: 'Senior Product Designer specialising in marketplaces and transactional B2B: trust, onboarding, booking and payments. Based in Dubai.',
  icons: {
    icon: "/assets/logo.svg",
  },
  openGraph: {
    title: 'Shareef Padar | Marketplace Product Designer',
    description: 'Seven years designing marketplaces and B2B products, from research to shipped interfaces.',
    url: 'https://www.shareefpadar.com', 
    siteName: 'Shareef Padar Portfolio',
    locale: 'en_US',
    type: 'website',
    /* The Time Machine card (Shareef's design). Case studies keep their own cards. */
    images: [{ url: '/og/time-machine.jpg', width: 1200, height: 630, alt: SHARE_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shareef Padar | Marketplace Product Designer',
    description: 'Seven years designing marketplaces and B2B products, from research to shipped interfaces.',
    images: [{ url: '/og/time-machine.jpg', alt: SHARE_ALT }],
  },
};

// Structured data — helps search engines understand who this is.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shareef Padar",
  jobTitle: "Senior Product Designer",
  url: "https://www.shareefpadar.com",
  email: "mailto:shareefpadar@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: [
    "https://www.linkedin.com/in/shareef-padar/",
    "https://www.behance.net/shareefpadar",
    "https://medium.com/@shareefpadar167",
  ],
  knowsAbout: [
    "Product Design",
    "UX Research",
    "Design Systems",
    "Marketplace UX",
    "Two-sided marketplaces",
    "B2B SaaS",
    "React",
    "Tailwind CSS",
  ],
};

/* The time machine's years and label, from the era system's shared content.
   Read here on the server so only these few strings reach the client. */
const eras = { label: site.eras.label, items: site.eras.items.map(({ id, year, name }) => ({ id, year, name })) };

/* Arriving from another era: a one-shot scanline wipe (the class is set before
   paint, removed after the wipe). Same flag every era uses. */
const arriveScript = "try{if(sessionStorage.getItem('era-arrive')){sessionStorage.removeItem('era-arrive');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('era-arrive');setTimeout(function(){document.documentElement.classList.remove('era-arrive')},1600)}}catch(e){}";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      /* The has-js script below adds a class to <html> before React hydrates,
         so server and client markup differ by design. This suppresses the
         mismatch for this element's attributes only — it does not extend to
         the tree beneath it. */
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${silkscreen.variable}`}
    >
      <head>
        {/* Gates the scroll-reveal hidden state on JS being available, and runs
            before paint so there is no flash of visible-then-hidden content.
            Without JS every .reveal stays visible and readable. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('has-js')",
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: arriveScript }} />
        {/* First visit: flag the time-machine intro before paint, so Clippy waits for it. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body id="top" className="flex min-h-screen flex-col bg-paper font-sans text-ink">
        {/* Skip link must be the first focusable element on every page (§11). */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-16 focus:top-16 focus:z-[100] focus:bg-blue focus:px-16 focus:py-12 focus:font-pix focus:text-[11px] focus:text-lime"
        >
          SKIP TO CONTENT
        </a>
        <div className="arrive" aria-hidden="true" />
        <ChromeGate
          navbar={<Navbar />}
          rail={<EraRail label={eras.label} items={eras.items} intro={site.eras.intro} />}
          eraSwitch={<EraSwitch label={eras.label} items={eras.items} shake={site.eras.shake} intro={site.eras.intro} />}
          cursor={<PixelCursor />}
          guide={<PixelGuide />}
          footer={<Footer />}
        >
          {children}
        </ChromeGate>
        {/* Google Analytics (Manually Deferred) */}
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-FH9B5ZDHV0" 
          strategy="lazyOnload" 
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FH9B5ZDHV0', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <Analytics />
        <SpeedInsights />
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "vxyc83cupo");
          `}
        </Script>
      </body>
    </html>
  );
}

