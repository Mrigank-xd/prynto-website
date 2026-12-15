import Image from "next/image";
import { ArrowIcon } from "@/components/Icons";
import { stats } from "@/lib/config";

// Five blocks in one grid: two big words, copy, photo and stats.
// Below 1024px they stack in source order. On desktop they form three columns.
export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="mx-auto grid max-w-[1360px] grid-cols-2 gap-x-4 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:pb-20 lg:pt-14"
    >
      <div className="flex flex-col justify-end lg:col-start-1 lg:row-start-1 lg:items-end lg:pt-6 lg:text-right">
        <p className="label">Meet Prynto</p>
        <p className="hero-word mt-2">Scan.</p>
      </div>

      <div className="flex flex-col justify-end lg:col-start-3 lg:row-start-1 lg:pt-6">
        <p className="label">Your instant printing kiosk</p>
        <p className="hero-word mt-2 text-blue">Print.</p>
      </div>

      <div className="col-span-2 mt-8 max-w-xl lg:col-span-1 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end">
        <h1 className="text-2xl font-semibold leading-snug tracking-tight md:text-[26px]">
          Walk up, scan and collect. <span className="text-blue">Upload. Pay. Print.</span> No queue, no counter, no
          pen drive.
        </h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#how" className="btn-yellow">
            How to print <ArrowIcon />
          </a>
          <a href="#partner" className="btn-outline">
            Partner with us <ArrowIcon />
          </a>
        </div>
      </div>

      <div className="col-span-2 mx-auto mt-8 w-full max-w-[500px] lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <Image
          src="/kiosk.jpg"
          width={1122}
          height={1402}
          priority
          sizes="(min-width: 1440px) 500px, (min-width: 1024px) 38vw, (min-width: 540px) 500px, 92vw"
          alt="Navy and white Prynto self-service printing kiosk with a touchscreen, a print collection tray and a QR code to scan"
          className="kiosk-blend h-auto w-full"
        />
      </div>

      <ul className="col-span-2 mt-8 grid gap-6 sm:grid-cols-3 lg:col-span-1 lg:col-start-3 lg:row-start-2 lg:mt-0 lg:grid-cols-1 lg:self-end lg:justify-self-end">
        {stats.map((stat) => (
          <li key={stat.caption} className="border-l-[3px] border-navy pl-4">
            <p className="font-heading text-3xl font-bold tracking-tight lg:text-4xl">{stat.value}</p>
            <p className="label mt-1">{stat.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
