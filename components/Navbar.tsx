"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon, MenuIcon } from "@/components/Icons";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/config";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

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

  const links = navLinks.map((link) => (
    <li key={link.href}>
      <a
        href={link.href}
        onClick={() => setOpen(false)}
        className="block rounded-btn px-3 py-3 text-[15px] font-medium text-muted transition-colors hover:text-blue md:py-2"
      >
        {link.label}
      </a>
    </li>
  ));

  return (
    <header className="relative z-20 px-4 pt-4 md:px-8 md:pt-6">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[1180px] items-center justify-between rounded-panel border border-line bg-white p-3 shadow-bar md:px-4"
      >
        <Logo />
        <ul className="hidden items-center md:flex lg:gap-3">{links}</ul>
        <a href="#contact" className="btn-outline hidden min-h-11 md:inline-flex">
          Get in touch <ArrowIcon />
        </a>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-btn md:hidden"
        >
          <MenuIcon open={open} />
        </button>
        <div
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-2 rounded-panel border border-line bg-white p-3 shadow-bar md:hidden"
        >
          <ul>{links}</ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-outline mt-2 w-full">
            Get in touch <ArrowIcon />
          </a>
        </div>
      </nav>
    </header>
  );
}
