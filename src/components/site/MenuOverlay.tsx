"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { NAV_LINKS } from "./nav";

export type MenuContact = {
  email: string;
  location: string;
  availability: string;
  isAvailable: boolean;
  socials: { label: string; url: string }[];
};

const ease = [0.76, 0, 0.24, 1] as const;

export function MenuOverlay({ contact, onNavigate }: { contact: MenuContact; onNavigate: () => void }) {
  return (
    <motion.div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 flex flex-col bg-ink text-paper"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease }}
    >
      <div className="flex-1 grid gap-10 px-5 pt-24 pb-8 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:pb-10 overflow-y-auto">
        <nav aria-label="Main">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "110%" }}
                  transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex items-baseline gap-4 display text-[clamp(1.9rem,min(8vw,9.5svh),6.5rem)] leading-[0.95] text-paper transition-colors hover:text-ember"
                  >
                    <span className="hidden md:inline font-mono text-xs tracking-normal text-ash normal-case [font-stretch:100%] font-normal translate-y-[-0.6em] w-6">
                      0{i + 1}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-3">{link.label}</span>
                  </Link>
                </motion.div>
              </li>
            ))}
          </ul>
        </nav>

        <motion.aside
          className="flex flex-col gap-6 text-sm md:items-end md:text-right"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          {contact.isAvailable && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              <span className="size-1.5 rounded-full bg-ember" /> {contact.availability}
            </span>
          )}
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-ash">Say hello</p>
            <a href={`mailto:${contact.email}`} className="mt-1 block text-lg text-paper hover:text-ember transition-colors">
              {contact.email}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
            {contact.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-ash hover:text-ember transition-colors">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="text-ash">{contact.location}</p>
        </motion.aside>
      </div>
    </motion.div>
  );
}
