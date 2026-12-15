"use client";

import * as m from "framer-motion/m";
import { duration, stagger } from "@/lib/motion";

/** Words rise one by one. The highlighted word then gets a colour sweep. */
export default function Headline({ text, highlight }: { text: string; highlight?: string }) {
  const words = text.split(" ");
  return (
    <m.span initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.6 }} variants={{ shown: { transition: { staggerChildren: stagger.grid } } }}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <m.span
            data-reveal
            className="relative inline-block"
            variants={{ hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0 } }}
          >
            {word}
            {word === highlight && (
              <m.span
                data-sweep
                className="absolute inset-0 text-accent"
                variants={{
                  hidden: { clipPath: "inset(-10% 100% -10% 0%)" },
                  shown: {
                    clipPath: "inset(-10% -5% -10% 0%)",
                    transition: { delay: words.length * stagger.grid + 0.1, duration: duration.reveal },
                  },
                }}
              >
                {word}
              </m.span>
            )}
          </m.span>{" "}
        </span>
      ))}
    </m.span>
  );
}
