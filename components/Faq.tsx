"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import { PlusIcon } from "@/components/Icons";
import Headline from "@/components/motion/Headline";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { faqs } from "@/lib/config";
import { duration, easeOut } from "@/lib/motion";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-page">
      <div className="mx-auto grid max-w-[1376px] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <h2 id="faq-title" className="section-title lg:sticky lg:top-28 lg:self-start">
          <Headline text="Questions, answered" />
        </h2>
        <Stagger as="div" className="border-t-2 border-ink">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem as="div" key={faq.question} className="border-b-2 border-ink">
                <h3>
                  <button
                    type="button"
                    id={`faq-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={isOpen ? `faq-${i}-answer` : undefined}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left text-xl md:text-2xl font-semibold"
                  >
                    {faq.question}
                    <PlusIcon
                      className={`h-7 w-7 shrink-0 text-accent transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={`faq-${i}-answer`}
                      role="region"
                      aria-labelledby={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: duration.nav, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted">{faq.answer}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
