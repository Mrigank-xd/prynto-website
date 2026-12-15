"use client";

import { useMotionValue, useSpring } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useState } from "react";
import { useCanHover, useReducedMotion } from "@/components/motion/useReducedMotion";
import { features } from "@/lib/motion";

/** Optional. Turn it on with features.customCursor in lib/motion.ts. */
export default function CustomCursor() {
  const canHover = useCanHover();
  const reduced = useReducedMotion();
  const enabled = canHover && !reduced;
  return features.customCursor && enabled ? <Cursor /> : null;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 250, damping: 24 });
  const ringY = useSpring(y, { stiffness: 250, damping: 24 });
  const [overLink, setOverLink] = useState(false);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setOverLink(event.target instanceof Element && Boolean(event.target.closest("a, button, [role=slider]")));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <m.div style={{ x, y }} className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full bg-ink ring-1 ring-white" />
      <m.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: overLink ? 1.6 : 1 }}
        className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-accent"
      />
    </div>
  );
}
