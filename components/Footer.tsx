import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/lib/config";

const links = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Partners", href: "/#partner" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink px-5 pb-6 pt-14 text-white md:px-8">
      <div className="mx-auto max-w-[1376px] max-md:pb-14">
        <Reveal>
          <p aria-hidden="true" className="font-dot text-[clamp(4.5rem,29vw,26.5rem)] font-black leading-[0.8] tracking-[-0.06em] text-signal">
            {site.name}
          </p>
        </Reveal>
        <div className="mt-[8vw] flex xl:mt-28 flex-col gap-5 border-t border-white/25 pt-6 text-[#b9bec8] md:flex-row md:items-center md:justify-between md:pr-16">
          <div>
            <p>© 2026 {site.name} · Self-service printing kiosks</p>
            <p className="mt-1">
              Designed by <span className="font-semibold text-white">Qelvyn Labs</span>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
