"use client";

import { useScroll } from "framer-motion";
import * as m from "framer-motion/m";

/** Thin lilac line at the top that follows page scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-signal"
    />
  );
}
