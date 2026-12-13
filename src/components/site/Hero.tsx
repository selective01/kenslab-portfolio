"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ParticleColumn } from "./ParticleColumn";
import { TypedRoles } from "./TypedRoles";

type Props = {
  name: string;
  roles: string[];
  location: string;
  availability: string;
  isAvailable: boolean;
  avatarUrl: string;
  fullName: string;
  socials: { label: string; url: string }[];
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ name, roles, location, availability, isAvailable, avatarUrl, fullName, socials }: Props) {
  const letters = Array.from(name);

  return (
    <section id="top" className="relative min-h-svh px-5 pt-20 pb-8 md:px-10 md:pb-10 flex flex-col">
      {/* Rising 3D particle column behind the hero content */}
      <ParticleColumn className="absolute -left-[6%] top-6 h-[58svh] w-[46%] md:inset-y-0 md:left-[38%] md:right-0 md:h-auto md:w-auto" />

      {/* Small details that fill the top-left */}
      <motion.div
        className="relative z-10 hidden md:flex items-start gap-12 text-[11px] uppercase tracking-[0.18em] text-ink-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
      >
        <p className="leading-relaxed">
          Based in {location.replace(/\s*\(.*\)/, "")}
          <br />
          Working worldwide
        </p>
        <ul className="flex flex-col gap-1">
          {socials.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-ember transition-colors">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="relative z-10 flex-1 grid gap-6 pt-4 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
        {/* Portrait card */}
        <motion.div
          className="order-first md:order-last justify-self-end relative h-[44svh] md:h-[min(58svh,460px)] aspect-[3/4] overflow-hidden rounded-[22px] bg-ink shadow-[8px_8px_0_0_var(--color-ember)] md:mb-4"
          initial={{ opacity: 0, y: 60, rotate: 9 }}
          animate={{ opacity: 1, y: 0, rotate: 3 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
        >
          <Image src={avatarUrl} alt={fullName} fill sizes="(min-width: 768px) 345px, 200px" className="object-cover" priority />
          {isAvailable && (
            <span className="absolute left-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 rounded-full bg-ember animate-ping" />
                <span className="relative size-1.5 rounded-full bg-ember" />
              </span>
              {availability}
            </span>
          )}
        </motion.div>

        <div className="flex flex-col justify-end">
          <motion.p
            className="font-serif italic text-3xl md:text-[clamp(2rem,6svh,3.5rem)] leading-none text-ink"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            Hi, I&apos;m
          </motion.p>
          <h1
            aria-label={`${name}.`}
            className="display mt-2 text-[8.4vw] md:text-[clamp(3rem,min(5.8vw,13svh),7rem)] text-ink -ml-[0.04em] flex overflow-hidden pb-[0.06em]"
          >
            {[...letters, "."].map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                className={ch === "." ? "text-ember" : undefined}
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.04 }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="display mt-4 min-h-[1.25em] text-lg md:text-[clamp(1.1rem,2vw,1.75rem)] text-ink/90 [font-stretch:110%] leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <TypedRoles roles={roles} />
          </motion.p>
          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1 }}
          >
            <a href="#work" className="rounded-full bg-ember px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper transition">See my work</a>
            <a href="#contact" className="rounded-full border-2 border-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper transition">Hire me</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
