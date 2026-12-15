import type { Metadata, Viewport } from "next";
import { Doto, Funnel_Display, Funnel_Sans } from "next/font/google";
import BackToTop from "@/components/motion/BackToTop";
import CustomCursor from "@/components/motion/CustomCursor";
import Intro from "@/components/motion/Intro";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollProgress from "@/components/motion/ScrollProgress";
import { site } from "@/lib/config";
import { motionCssVars } from "@/lib/motion";
import "./globals.css";
import "./motion.css";

// Dot-matrix letters for the biggest words, like an old printer.
const doto = Doto({ subsets: ["latin"], weight: "900", variable: "--font-doto" });
const funnelDisplay = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" });
const funnelSans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" });

// Link previews need the full address. It comes from site.domain in lib/config.ts,
// unless NEXT_PUBLIC_SITE_URL is set on the hosting account.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? `https://${site.domain}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FF5A1F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Motion code adds data attributes to <html>, hence suppressHydrationWarning.
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${doto.variable} ${funnelDisplay.variable} ${funnelSans.variable}`}
      style={motionCssVars}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}[data-sweep]{clip-path:none!important}"}</style>
        </noscript>
        <Intro />
        <MotionProvider>
          <ScrollProgress />
          {children}
          <BackToTop />
          <CustomCursor />
        </MotionProvider>
      </body>
    </html>
  );
}
