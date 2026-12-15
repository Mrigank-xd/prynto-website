"use client";

import * as m from "framer-motion/m";
import { CheckIcon } from "@/components/Icons";
import { comparison, site } from "@/lib/config";
import { stagger } from "@/lib/motion";

const row = { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } };
const check = {
  hidden: { scale: 0 },
  shown: { scale: 1, transition: { type: "spring", stiffness: 420, damping: 16, delay: 0.2 } },
} as const;

export default function ComparisonTable() {
  return (
    <div
      role="region"
      aria-label="Comparison table"
      tabIndex={0}
      className="overflow-x-auto rounded-panel border border-line bg-white"
    >
      <table className="w-full min-w-[680px] border-collapse text-left">
        <thead>
          <tr className="font-heading">
            <td className="w-[24%] p-5" />
            <th scope="col" className="w-[38%] bg-ink p-5 text-lg font-semibold text-signal">
              {site.name} kiosk
            </th>
            <th scope="col" className="p-5 text-lg font-semibold">
              Traditional print shop
            </th>
          </tr>
        </thead>
        <m.tbody
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ shown: { transition: { staggerChildren: stagger.rows } } }}
        >
          {comparison.map((item) => (
            <m.tr key={item.topic} data-reveal variants={row} className="border-t border-line">
              <th scope="row" className="p-5 font-medium text-muted">
                {item.topic}
              </th>
              <td className="bg-page p-5 font-semibold">
                <span className="flex items-start gap-3">
                  <m.span data-reveal variants={check} className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[4px] bg-signal text-ink">
                    <CheckIcon className="h-3 w-3" />
                  </m.span>
                  {item.kiosk}
                </span>
              </td>
              <td className="p-5 text-muted">{item.shop}</td>
            </m.tr>
          ))}
        </m.tbody>
      </table>
    </div>
  );
}
