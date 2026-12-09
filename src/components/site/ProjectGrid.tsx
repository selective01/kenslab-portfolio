"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/types/content";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                on ? "bg-ink text-paper" : "border border-line text-ink hover:border-ink"
              }`}
            >
              {c} <span className={on ? "text-ember" : "text-ink-muted"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  {p.cover_url && (
                    <Image src={p.cover_url} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                  )}
                  <span className="absolute right-4 bottom-4 grid size-12 place-items-center bg-ember text-ink opacity-0 transition duration-300 group-hover:opacity-100">→</span>
                </div>
                <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-ink-muted">{[p.category, p.year].filter(Boolean).join(" · ")}</p>
                <h2 className="display mt-2 text-2xl md:text-3xl leading-[0.95] text-ink transition-colors group-hover:text-ember">{p.title}</h2>
                <p className="mt-3 text-[15px] text-ink/75">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 5).map((t) => (
                    <li key={t} className="border border-line px-2.5 py-1 text-xs text-ink/70">{t}</li>
                  ))}
                </ul>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
