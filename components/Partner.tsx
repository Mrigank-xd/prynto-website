import { ArrowIcon } from "@/components/Icons";
import Headline from "@/components/motion/Headline";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/lib/config";

const cards = [
  {
    title: "Colleges, hostels & offices",
    text: "Put a self-service printing kiosk where your people already are, so they can print without leaving the building.",
    action: "Request a kiosk",
    className: "btn-signal relative overflow-hidden",
    from: "left",
    tint: "bg-ink-card",
    shine: true,
  },
  {
    title: "Xerox & print shop owners",
    text: `Run a ${site.name} kiosk as a franchise partner and let customers print for themselves, even when the counter is closed.`,
    action: "Become a partner",
    className: "btn-ink",
    from: "right",
    tint: "bg-signal text-ink",
    shine: false,
  },
] as const;

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" data-loop-zone className="section on-dark overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1376px]">
        <h2 id="partner-title" className="section-title max-w-4xl">
          <Headline text={`Put a ${site.name} where people need paper`} />
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <Reveal key={card.title} from={card.from} className={`flex min-h-[340px] flex-col items-start rounded-panel p-7 md:p-10 ${card.tint}`}>
              <h3 className="max-w-sm text-3xl font-semibold tracking-tight md:text-4xl">{card.title}</h3>
              <p className="mb-10 mt-5 max-w-md text-lg leading-relaxed">{card.text}</p>
              <a href="#contact" className={`${card.className} mt-auto`}>
                {card.action} <ArrowIcon />
                {card.shine && <span aria-hidden="true" className="shine loop" />}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
