"use client";

import * as m from "framer-motion/m";
import { distance, duration, easeOut } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  from?: "below" | "left" | "right";
};

const offsets = {
  below: { y: distance.reveal },
  left: { x: -distance.cards },
  right: { x: distance.cards },
};

/** Fades content in once, when 20% of it is visible. */
export default function Reveal({ children, className, from = "below" }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: duration.reveal, ease: easeOut }}
    >
      {children}
    </m.div>
  );
}
