"use client";

import { animate, useInView, useMotionTemplate, useMotionValue, useMotionValueEvent, useTransform, type AnimationPlaybackControls } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { duration } from "@/lib/motion";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

type Props = { before: React.ReactNode; after: React.ReactNode };

/** Drag, tap or use the arrow keys to compare two pictures. */
export default function BeforeAfter({ before, after }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<AnimationPlaybackControls | null>(null);
  const touched = useRef(false);
  const inView = useInView(box, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  const position = useMotionValue(50);
  const [now, setNow] = useState(50);
  useMotionValueEvent(position, "change", (value) => setNow(Math.round(value)));

  const hidden = useTransform(position, (value) => 100 - value);
  const clipPath = useMotionTemplate`inset(0% ${hidden}% 0% 0%)`;
  const x = useMotionTemplate`${position}%`;
  const beforeLabel = useTransform(position, [8, 28], [0, 1]);
  const afterLabel = useTransform(position, [72, 92], [1, 0]);

  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    hint.current = animate(position, [50, 30, 70, 50], { duration: duration.sliderHint, delay: 0.4, ease: "easeInOut" });
    return () => hint.current?.stop();
  }, [inView, reduced, position]);

  function moveTo(value: number) {
    touched.current = true;
    hint.current?.stop();
    position.set(clamp(value));
  }

  function moveToPointer(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    moveTo(((event.clientX - rect.left) / rect.width) * 100);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const next = { ArrowLeft: now - 5, ArrowDown: now - 5, ArrowRight: now + 5, ArrowUp: now + 5, Home: 0, End: 100 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    moveTo(next);
  }

  return (
    <div
      ref={box}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        moveToPointer(event);
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && moveToPointer(event)}
      className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-panel border border-line bg-steel md:aspect-video"
    >
      <div className="absolute inset-0">{after}</div>
      <m.div style={{ clipPath }} className="absolute inset-0">
        {before}
      </m.div>

      <m.span style={{ opacity: beforeLabel }} className="pointer-events-none font-medium absolute left-2 top-2 rounded-btn bg-ink px-2 py-1 text-xs text-white md:left-4 md:top-4 md:px-3 md:py-1.5 md:text-sm">
        Before
      </m.span>
      <m.span style={{ opacity: afterLabel }} className="pointer-events-none font-medium absolute right-2 top-2 rounded-btn bg-accent px-2 py-1 text-xs text-white md:right-4 md:top-4 md:px-3 md:py-1.5 md:text-sm">
        After
      </m.span>

      {/* As wide as the box, so moving it by N% puts its left edge at N%. */}
      <m.div style={{ x }} className="pointer-events-none absolute inset-0">
        <span className="absolute inset-y-0 left-0 -ml-px w-0.5 bg-white shadow-bar" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={now}
          aria-valuetext={`${now}% before, ${100 - now}% after`}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute left-0 top-1/2 -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-btn bg-signal text-ink shadow-bar"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
            <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />
          </svg>
        </div>
      </m.div>
    </div>
  );
}
