"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { StaggerItem } from "@/components/motion/Stagger";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

// Loaded separately, so the animations don't slow down the first page load.
const scenes = {
  scan: dynamic(() => import("@/components/steps/StepScan")),
  upload: dynamic(() => import("@/components/steps/StepUpload")),
  pay: dynamic(() => import("@/components/steps/StepPay")),
  collect: dynamic(() => import("@/components/steps/StepCollect")),
};

type Props = { number: number; title: string; text: string; scene: keyof typeof scenes };

/** Plays its animation whenever it is on screen. */
export default function StepCard({ number, title, text, scene }: Props) {
  const screen = useRef<HTMLDivElement>(null);
  const inView = useInView(screen, { amount: 0.5 });
  const reduced = useReducedMotion();
  const playing = inView && !reduced;
  const Scene = scenes[scene];

  return (
    <StaggerItem className="group bg-ink transition-colors duration-300 hover:bg-ink-card">
      <div
        ref={screen}
        aria-hidden="true"
        className={`flex h-80 items-end justify-center overflow-hidden bg-ink-card text-[11px] font-medium text-ink transition-colors duration-300 group-hover:bg-signal ${
          playing ? "is-playing" : ""
        }`}
      >
        <div className="relative h-72 w-60">
          <Scene />
        </div>
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-x-5 p-6 pb-8">
        <span aria-hidden="true" className="font-dot text-6xl font-black leading-[0.8] text-signal">
          {number}
        </span>
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="mt-2 leading-relaxed text-[#b9bec8]">{text}</p>
        </div>
      </div>
    </StaggerItem>
  );
}
