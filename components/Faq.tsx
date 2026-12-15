import { PlusIcon } from "@/components/Icons";
import { faqs } from "@/lib/config";

// Native <details> gives keyboard and screen reader support without JavaScript.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="mx-auto max-w-[840px]">
        <h2 id="faq-title" className="section-title reveal">
          Questions, answered
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="reveal group rounded-card border border-line bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card p-5 font-heading text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <PlusIcon className="h-5 w-5 shrink-0 text-blue transition-transform group-open:rotate-45 motion-reduce:transition-none" />
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
