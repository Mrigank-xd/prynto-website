"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, MenuIcon } from "@/components/Icons";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/config";
import { duration, easeOut, stagger } from "@/lib/motion";

const FAST_SCROLL = 350; // pixels per second

const item = { closed: { opacity: 0, y: -8 }, open: { opacity: 1, y: 0 } };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const down = y - (scrollY.getPrevious() ?? 0);
    if (down < 0 || y < 200) setHidden(false);
    else if (down > 0 && scrollY.getVelocity() > FAST_SCROLL) setHidden(true);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <m.header
      initial={false}
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: duration.nav, ease: easeOut }}
      onFocusCapture={() => setHidden(false)}
      className="on-dark fixed inset-x-0 top-0 z-40 bg-ink text-white"
    >
      <nav aria-label="Main">
        <div className="mx-auto flex h-16 max-w-[1440px] items-stretch justify-between pl-5 md:pl-8">
          <span className="flex items-center">
            <Logo />
          </span>
          <div className="flex items-stretch">
            <ul className="hidden items-stretch md:flex">
              {navLinks.map((link) => (
                <li key={link.href} className="flex">
                  <a href={link.href} className="nav-link flex items-center px-4 font-medium lg:px-6">
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="hidden items-center gap-2 bg-signal px-6 font-heading font-semibold text-ink transition-colors hover:bg-white md:flex lg:px-8"
            >
              Get in touch <ArrowIcon />
            </a>
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
              className="grid w-16 place-items-center bg-signal text-ink md:hidden"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <m.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                closed: { opacity: 0, y: -16 },
                open: { opacity: 1, y: 0, transition: { duration: duration.nav, staggerChildren: stagger.rows, delayChildren: 0.05 } },
              }}
              transition={{ duration: duration.nav }}
              className="absolute inset-x-0 top-full border-t border-white/20 bg-ink px-5 pb-6 pt-2 md:hidden"
            >
              {navLinks.map((link) => (
                <m.a
                  key={link.href}
                  variants={item}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/20 py-4 font-heading text-2xl font-semibold"
                >
                  {link.label}
                </m.a>
              ))}
              <m.div variants={item}>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-signal mt-6 w-full">
                  Get in touch <ArrowIcon />
                </a>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </m.header>
  );
}
