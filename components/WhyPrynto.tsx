import { ReasonIcon } from "@/components/Icons";
import Headline from "@/components/motion/Headline";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { reasons, site } from "@/lib/config";

export default function WhyPrynto() {
  return (
    <section id="why" aria-labelledby="why-title" className="section bg-white">
      <div className="mx-auto max-w-[1376px]">
        <h2 id="why-title" className="section-title max-w-4xl">
          <Headline text={`Why students choose ${site.name}`} highlight={site.name} />
        </h2>
        <Stagger className="mt-12 border-t-2 border-ink">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title} className="group relative overflow-hidden border-b-2 border-ink">
              {/* Orange runs across the row like a print head. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <div className="relative grid items-center gap-x-8 gap-y-3 py-7 transition-[padding] duration-500 md:grid-cols-[auto_1fr_1.1fr] md:py-9 motion-safe:md:group-hover:px-8">
                <ReasonIcon name={reason.icon} className="h-9 w-9 md:h-11 md:w-11" />
                <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">{reason.title}</h3>
                <p className="max-w-lg text-lg leading-relaxed text-muted transition-colors group-hover:text-ink">{reason.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
