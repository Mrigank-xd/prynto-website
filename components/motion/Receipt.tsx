"use client";

import { steps } from "framer-motion";
import * as m from "framer-motion/m";
import { duration } from "@/lib/motion";

/** Paper that prints out of a slot, line by line, the first time it is seen. */
export default function Receipt({ children }: { children: React.ReactNode }) {
  return (
    <m.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.1 }}>
      <div className="relative z-10 h-7 rounded-btn bg-ink p-2.5">
        <div className="h-full rounded-full bg-signal" />
      </div>
      <div className="-mt-3.5 overflow-hidden px-4 pb-6 sm:px-8">
        <m.div
          data-reveal
          variants={{ hidden: { y: "-100%" }, shown: { y: 0, transition: { duration: duration.receipt, ease: steps(22, "end") } } }}
          className="receipt bg-white px-5 pb-12 pt-10 sm:px-9"
        >
          {children}
        </m.div>
      </div>
    </m.div>
  );
}
