"use client";

import * as m from "framer-motion/m";
import { distance, duration, easeOut, stagger } from "@/lib/motion";

type Props = { children: React.ReactNode; className?: string };

/** A list whose <StaggerItem> children appear one after another. */
export function Stagger({
  children,
  className,
  as = "ul",
  gap = stagger.grid,
}: Props & { as?: "ul" | "ol" | "div"; gap?: number }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ shown: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "li",
  y = distance.reveal,
}: Props & { as?: "li" | "div"; y?: number }) {
  const Tag = m[as];
  return (
    <Tag
      data-reveal
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        shown: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease: easeOut } },
      }}
    >
      {children}
    </Tag>
  );
}
