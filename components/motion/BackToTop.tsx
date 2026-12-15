"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import { UpIcon } from "@/components/Icons";
import { duration } from "@/lib/motion";

export default function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight));

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0 })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: duration.nav }}
          className="group fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-btn border border-[#4A4F5C] bg-ink text-signal shadow-bar"
        >
          <UpIcon className="h-5 w-5 transition-transform motion-safe:group-hover:-translate-y-1" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
