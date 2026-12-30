import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quantum Prime Profit | AI Trading And Market Analysis",
  description:
    "Quantum Prime Profit provides AI powered tools designed to help you analyse crypto markets, understand trends, and make more informed trading decisions.",
  keywords: [
    "Quantum Prime Profit",
    "quantum primeprofit",
    "AI trading",
    "AI crypto trading",
    "crypto market analysis",
    "pattern recognition",
    "trading research tools",
    "AI trade signals",
  ],
  alternates: {
    canonical: "https://quantum-primeprofit.net/",
  },
  openGraph: {
    title: "Quantum Prime Profit | AI Trading And Market Analysis",
    description:
      "AI powered tools designed to help you analyse crypto markets, understand trends, and make more informed trading decisions.",
    url: "https://quantum-primeprofit.net/",
    siteName: "Quantum Prime Profit",
    type: "website",
    images: [
      {
        url: "https://quantum-primeprofit.net/logo.webp",
        width: 350,
        height: 81,
        alt: "Quantum Prime Profit logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Quantum Prime Profit | AI Trading And Market Analysis",
    description:
      "AI powered tools designed to help you analyse crypto markets, understand trends, and make more informed trading decisions.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "vqJF-Mh1rnFHCPOXMYb3rfrcoAz6w6j_c2mpCtA7BCA",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Quantum Prime Profit",
  url: "https://quantum-primeprofit.net/",
  logo: "https://quantum-primeprofit.net/logo.webp",
  description:
    "Quantum Prime Profit is an AI-powered cryptocurrency trading platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google tag (gtag.js) — config runs immediately, library loads on idle
            so it does not block main-thread work during page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-5S10VG34MT');`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var loaded=false;var load=function(){if(loaded)return;loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-5S10VG34MT';document.head.appendChild(s);};['scroll','click','touchstart','keydown','pointerdown'].forEach(function(ev){window.addEventListener(ev,load,{passive:true,once:true});});setTimeout(load,15000);})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
