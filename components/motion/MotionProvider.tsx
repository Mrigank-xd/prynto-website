"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { duration, easeOut } from "@/lib/motion";

// The animation engine downloads after the page is visible.
const loadFeatures = () => import("@/components/motion/features").then((module) => module.default);

/**
 * Sets the default easing, and pauses endless CSS animations when their
 * [data-loop-zone] is off screen or the browser tab is hidden.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const onVisibility = () => root.toggleAttribute("data-tab-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    document.querySelectorAll("[data-loop-zone]").forEach((zone) => observer.observe(zone));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: duration.base, ease: easeOut }}>
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
