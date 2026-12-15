import Comparison from "@/components/Comparison";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Partner from "@/components/Partner";
import Pricing from "@/components/Pricing";
import Ticker from "@/components/Ticker";
import WhyPrynto from "@/components/WhyPrynto";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-btn focus:bg-white focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Navbar />
      <Hero />
      <main id="main">
        <Ticker />
        <HowItWorks />
        <Comparison />
        <WhyPrynto />
        <Pricing />
        <Partner />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
