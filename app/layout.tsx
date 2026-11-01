import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant, Pacifico, Special_Elite, DM_Sans } from "next/font/google";
import "./globals.css";
import { Masthead } from "@/components/magazine";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
  display: "swap",
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-special-elite",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shareefpadar.com"),
  title: "Shareef Padar | Design that actually ships.",
  description:
    "Most designers hand off to developers. I do both — fewer assumptions, faster iterations, products built the way they were drawn.",
  icons: {
    icon: "/assets/logo.svg",
  },
  openGraph: {
    title: "Shareef Padar | The Portfolio Edition",
    description:
      "Vol. VI · Issue Nº06 — A vintage editorial portfolio where every project is a magazine feature.",
    url: "https://www.shareefpadar.com",
    siteName: "Shareef Padar",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shareef Padar | The Portfolio Edition",
    description: "Design that actually ships. Every project, a magazine feature.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${pacifico.variable} ${specialElite.variable} ${dmSans.variable}`}
    >
      <body className="flex flex-col min-h-screen font-sans">
        <Masthead />
        <main className="flex-grow relative z-10">{children}</main>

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
