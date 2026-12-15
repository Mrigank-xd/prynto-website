import { CheckIcon } from "@/components/Icons";
import Headline from "@/components/motion/Headline";
import Receipt from "@/components/motion/Receipt";
import Reveal from "@/components/motion/Reveal";
import { priceGroups, priceNotes, priceSmallPrint, site } from "@/lib/config";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section bg-steel">
      <div className="mx-auto grid max-w-[1376px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="pricing-title" className="section-title">
            <Headline text="Know the bill before you pay it" />
          </h2>
          <Reveal>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              The kiosk shows your exact total first. All prices are for A4 paper and include paper and ink.
            </p>
            <ul className="mt-8 space-y-3 text-lg font-medium">
              {priceNotes.map((note) => (
                <li key={note} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-[4px] bg-ink text-signal">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {note}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Receipt>
          <p className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-5">
            <span className="font-dot text-4xl font-black tracking-tight">{site.name}</span>
            <span className="font-medium">Price list</span>
          </p>
          {priceGroups.map((group) => (
            <div key={group.title} className="mt-8">
              <h3 className="w-fit rounded-[4px] bg-ink px-2.5 py-1 text-base font-semibold text-white">{group.title}</h3>
              <dl className="mt-2">
                {group.rows.map((row) => (
                  <div key={row.name} className="flex items-end gap-3 py-2.5">
                    <dt className="max-w-[68%]">
                      <span className="block text-lg font-semibold leading-snug">{row.name}</span>
                      <span className="block text-sm text-muted">{row.detail}</span>
                    </dt>
                    <span aria-hidden="true" className="mb-1.5 min-w-3 flex-1 border-b-2 border-dotted border-line" />
                    <dd className="whitespace-nowrap">
                      <span className="font-heading text-2xl font-bold tracking-tight">₹{row.price}</span>
                      {row.unit && <span className="text-sm text-muted"> / {row.unit}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="mt-8 border-t-2 border-ink pt-5 text-sm text-muted">{priceSmallPrint}</p>
        </Receipt>
      </div>
    </section>
  );
}
