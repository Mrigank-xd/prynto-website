"use client";

import { useEffect, useRef } from "react";

const GAP = 22; // space between dots, in pixels
const FRAME = 1000 / 30;

/** A print halftone: a grid of square dots that swell in waves and near the cursor. */
export default function Halftone() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const zone = canvas?.parentElement;
    if (!canvas || !context || !zone) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let width = 0;
    let height = 0;
    let cursor = { x: -999, y: -999 };
    let visible = true;
    let frame = 0;
    let last = 0;
    let time = 0;

    function draw() {
      context!.clearRect(0, 0, width, height);
      context!.beginPath();
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const wave = Math.sin(x * 0.011 + time) * Math.sin(y * 0.013 - time * 0.7) + 1;
          const near = Math.max(0, 1 - Math.hypot(x - cursor.x, y - cursor.y) / 170);
          const size = 2 + wave * 3.5 + near * 9;
          context!.rect(x - size / 2, y - size / 2, size, size);
        }
      }
      context!.fill();
    }

    function resize() {
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      const ratio = Math.min(2, devicePixelRatio);
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      context!.scale(ratio, ratio);
      context!.fillStyle = "rgba(14, 16, 22, 0.2)";
      draw();
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < FRAME || root.hasAttribute("data-paused")) return;
      last = now;
      time += 0.035;
      draw();
    }

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      cursor = { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const onLeave = () => (cursor = { x: -999, y: -999 });

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    sizes.observe(canvas);
    views.observe(canvas);
    if (!still) {
      zone.addEventListener("pointermove", onMove);
      zone.addEventListener("pointerleave", onLeave);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="halftone" />;
}
