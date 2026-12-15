import Image from "next/image";
import { ArrowIcon } from "@/components/Icons";
import JobPanel from "@/components/JobPanel";
import KioskScreen from "@/components/KioskScreen";
import CountUp from "@/components/motion/CountUp";
import Halftone from "@/components/motion/Halftone";
import HeroScroll from "@/components/motion/HeroScroll";
import { site, stats } from "@/lib/config";
import { heroStart, stagger } from "@/lib/motion";

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

const headline = ["Phone to", "paper in", "60 seconds"];

// Files that fly into the kiosk. Start position, then how far they travel.
const files = [
  { name: "PDF", at: "left-[-38%] top-[58%]", x: "260%", y: "-420%" },
  { name: "DOCX", at: "left-[-30%] top-[80%]", x: "230%", y: "-620%" },
  { name: "JPG", at: "left-[-44%] top-[88%]", x: "290%", y: "-700%" },
  { name: "PNG", at: "left-[-26%] top-[66%]", x: "210%", y: "-490%" },
];

export default function Hero() {
  return (
    // "isolate" keeps the dots (z -1) inside the hero.
    // --kiosk is the kiosk's width on desktop. It shrinks with the window height, so
    // the whole machine and the strip below it fit on the first screen.
    <section
      data-loop-zone
      aria-label="Introduction"
      className="[--kiosk:clamp(150px,min(19vw,calc((100svh-200px)/2.8)),215px)] relative isolate overflow-hidden bg-signal pt-16"
    >
      <Halftone />
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-x-5 px-5 pt-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_var(--kiosk)_min(21vw,300px)] lg:min-h-[min(calc(100svh-150px),860px)] lg:content-center lg:gap-x-16 lg:pt-8">
        <div className="col-span-2 lg:col-span-1 lg:self-center">
          <h1 className="font-dot text-[clamp(3rem,16.8vw,7rem)] lg:text-[clamp(4.5rem,7.5vw,7.2rem)] font-black leading-[0.96] tracking-[-0.04em] [word-spacing:-0.28em]">
            {headline.map((line, i) => (
              <span key={line} className="print-line" style={order(i)}>
                <span className="whitespace-nowrap">{line} </span>
                <i aria-hidden="true" />
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[30rem] text-lg font-medium leading-relaxed md:text-xl">
            {site.name} is a printing kiosk you run from your phone. Scan, upload, pay with UPI and take your pages. No queue, no pen
            drive, no app.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <span className="hero-rise" style={order(0)}>
              <a href="#how" className="btn-ink">
                See how it works <ArrowIcon />
              </a>
            </span>
            <span className="hero-rise" style={order(1)}>
              <a href="#partner" className="btn-white">
                Get a kiosk <ArrowIcon />
              </a>
            </span>
          </div>
        </div>

        {/* The photo has empty space on both sides, so it is drawn wider than its column. */}
        <div className="relative mt-16 lg:mt-0 lg:self-center">
          <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
            {files.map((file, i) => (
              <span
                key={file.name}
                style={{ ...order(i), "--x": file.x, "--y": file.y } as React.CSSProperties}
                className={`file-flight loop absolute grid h-14 w-12 place-items-end rounded-[4px] bg-white p-1.5 text-[11px] font-bold shadow-bar ${file.at}`}
              >
                {file.name}
              </span>
            ))}
          </div>
          <HeroScroll className="relative -ml-[60%] w-[220%]">
            <div aria-hidden="true" className="kiosk-shadow loop" />
            <div className="kiosk-power [rotate:-5deg]">
              <div className="kiosk-float loop relative">
                <Image
                  src="/prynto-kiosk.webp"
                  width={1683}
                  height={2103}
                  priority
                  sizes="(min-width: 1440px) 620px, (min-width: 1024px) 43vw, 92vw"
                  alt={`${site.name} self-service printing kiosk with a light-up name, a large touchscreen, a paper slot and a QR code to scan`}
                  className="h-auto w-full"
                />
                <KioskScreen />
              </div>
            </div>
          </HeroScroll>
        </div>

        <div className="hero-rise mt-16 self-center lg:mt-0" style={order(2)}>
          <JobPanel />
        </div>
      </div>

      <ul className="relative mt-10 grid border-t-2 border-ink bg-signal sm:grid-cols-3 lg:mt-6">
        {stats.map((stat, i) => (
          <li key={stat.caption} className="flex items-baseline gap-4 border-ink px-5 py-4 max-sm:border-b sm:block sm:border-r-2 sm:last:border-r-0 md:px-8 lg:flex">
            <span className="whitespace-nowrap font-dot text-3xl font-black tracking-tight lg:text-2xl xl:text-3xl 2xl:text-4xl">
              <CountUp text={stat.value} delay={heroStart.stats + i * stagger.cards} afterIntro />
            </span>
            <span className="whitespace-nowrap font-medium lg:text-sm xl:text-base">{stat.caption}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
