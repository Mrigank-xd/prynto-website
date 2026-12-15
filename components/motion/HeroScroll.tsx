"use client";

import { useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { distance } from "@/lib/motion";

/** Moves its content up a little faster than the page while scrolling away. */
export default function HeroScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const y = useTransform(scrollY, [0, 900], [0, distance.kioskScroll]);
  return (
    <m.div className={className} style={{ y: reduced ? 0 : y }}>
      {children}
    </m.div>
  );
}
