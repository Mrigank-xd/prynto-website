import { existsSync } from "node:fs";
import { join } from "node:path";
import dynamic from "next/dynamic";
import Image from "next/image";
import ComparisonTable from "@/components/ComparisonTable";
import Headline from "@/components/motion/Headline";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/lib/config";
import kioskPhoto from "@/public/prynto-kiosk.webp";

const BeforeAfter = dynamic(() => import("@/components/motion/BeforeAfter"), {
  loading: () => <div className="aspect-[4/3] rounded-panel bg-steel md:aspect-video" />,
});

const hasPhoto = (file: string) => existsSync(join(process.cwd(), "public", file));
const sizes = "(min-width: 1440px) 1376px, 100vw";

const before = hasPhoto("before.jpg") ? (
  <Image src="/before.jpg" alt="Students waiting in a long queue outside a Xerox and print shop" fill sizes={sizes} draggable={false} className="object-cover object-[50%_8%]" />
) : (
  <div className="flex h-full items-center bg-[#bccbc5]">
    <p className="w-1/2 px-4 text-center text-sm text-ink md:text-base">
      <strong className="block font-heading text-lg md:text-2xl">Photo of a print-shop queue</strong>
      Add it as public/before.jpg
    </p>
  </div>
);

const after = hasPhoto("after.jpg") ? (
  <Image src="/after.jpg" alt={`Students uploading files at two ${site.name} kiosks in a bright campus hall`} fill sizes={sizes} draggable={false} className="object-cover object-[50%_48%]" />
) : (
  <div className="absolute inset-y-0 right-0 grid w-1/2 place-items-center">
    <div className="aspect-square w-[78%] rounded-full bg-signal" />
    <div className="absolute bottom-[5%] left-[27%] h-[6%] w-[46%] bg-[radial-gradient(closest-side,#0E1016,transparent)] opacity-50" />
    <Image src={kioskPhoto} alt={`The ${site.name} kiosk with nobody waiting`} fill sizes="(min-width: 1080px) 540px, 50vw" draggable={false} className="object-contain p-[4%]" />
  </div>
);

export default function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="section bg-page">
      <div className="mx-auto max-w-[1376px]">
        <h2 id="compare-title" className="section-title max-w-4xl">
          <Headline text={`${site.name} vs the usual print shop`} highlight={site.name} />
        </h2>
        <Reveal className="mt-12">
          <BeforeAfter before={before} after={after} />
        </Reveal>
        <div className="mt-6">
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
}
