"use client";

import { animate, useInView, useMotionValue, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { duration, easeOut } from "@/lib/motion";

type Props = {
  /** Text such as "24/7", "~60s" or "₹2". The first number in it counts up from 0. */
  text: string;
  delay?: number;
  /** Hero use: also wait for the first-visit intro. */
  afterIntro?: boolean;
};

export default function CountUp({ text, delay = 0, afterIntro = false }: Props) {
  const [, prefix, digits, suffix] = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(text) ?? [];
  if (!digits) return <>{text}</>; // words and [PLACEHOLDERS] have nothing to count
  return <Counter {...{ text, prefix, digits, suffix, delay, afterIntro }} />;
}

type CounterProps = Required<Props> & { prefix: string; digits: string; suffix: string };

function Counter({ text, prefix, digits, suffix, delay, afterIntro }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const target = Number(digits);
  const decimals = digits.split(".")[1]?.length ?? 0;
  const value = useMotionValue(target);
  const shown = useTransform(value, (v) => v.toFixed(decimals));
  const suffixOpacity = useMotionValue(1);

  useEffect(() => {
    if (!inView || reduced) return;
    const wait = delay + (afterIntro && "intro" in document.documentElement.dataset ? duration.intro : 0);
    value.set(0);
    suffixOpacity.set(0);
    const count = animate(value, target, { duration: duration.count, delay: wait, ease: easeOut });
    const after = animate(suffixOpacity, 1, { duration: duration.quick, delay: wait + duration.count * 0.8 });
    return () => {
      count.stop();
      after.stop();
      value.set(target);
      suffixOpacity.set(1);
    };
  }, [inView, reduced, target, delay, afterIntro, value, suffixOpacity]);

  // The hidden copy reserves the final width, so nothing shifts while counting.
  return (
    <span ref={ref} className="inline-grid tabular-nums">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {prefix}
        <m.span>{shown}</m.span>
        <m.span style={{ opacity: suffixOpacity }}>{suffix}</m.span>
      </span>
    </span>
  );
}
