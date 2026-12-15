"use client";

import { useState } from "react";

/** Pauses or resumes every endless animation on the page. */
export default function MotionToggle({ className = "" }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.toggleAttribute("data-paused", !paused);
        setPaused(!paused);
      }}
      aria-label={paused ? "Play animations" : "Pause animations"}
      className={`grid h-11 w-11 place-items-center rounded-btn bg-ink text-white transition-colors hover:bg-ink-card motion-reduce:hidden ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d={paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
      </svg>
    </button>
  );
}
