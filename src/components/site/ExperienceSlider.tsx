"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Experience } from "@/types/content";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
const period = (e: Experience) => `${fmt(e.start_date)} – ${e.end_date ? fmt(e.end_date) : "Present"}`;

function ExperienceCard({ exp, index, total }: { exp: Experience; index: number; total: number }) {
  const image = exp.images[0];
  return (
    <article className="relative grid h-full w-full overflow-hidden rounded-[22px] bg-paper text-ink md:w-[min(78vw,1040px)] md:grid-cols-[1.15fr_1fr]">
      <div className="flex min-h-0 flex-col gap-5 p-6 md:p-9 [@media(min-width:768px)_and_(max-height:760px)]:gap-3 [@media(min-width:768px)_and_(max-height:760px)]:p-6">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span>{period(exp)}</span>
          <span className="font-mono">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <div>
          <h3 className="display text-[clamp(1.4rem,min(3vw,5.5svh),2.75rem)] leading-[0.95]">{exp.role}</h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-ember">
            {exp.company_url ? (
              <a href={exp.company_url} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">
                {exp.company} ↗
              </a>
            ) : (
              exp.company
            )}
            <span className="ml-2 font-normal normal-case tracking-normal text-ink-muted">· {exp.location}</span>
          </p>
        </div>
        <p className="text-[15px] leading-relaxed text-ink/80 [@media(min-width:768px)_and_(max-height:760px)]:hidden">{exp.summary}</p>
        {exp.highlights.length > 0 && (
          <ul className="grid gap-2 text-sm text-ink/80 [@media(min-width:768px)_and_(max-height:760px)]:gap-1.5 [@media(min-width:768px)_and_(max-height:760px)]:text-[13px] [@media(min-width:768px)_and_(max-height:620px)]:[&>li:nth-child(n+3)]:hidden">
            {exp.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-ember" />
                {h}
              </li>
            ))}
          </ul>
        )}
        {exp.stack.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {exp.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink/70">{s}</li>
            ))}
          </ul>
        )}
      </div>
      {image && (
        <div className="relative min-h-56 bg-ink md:min-h-0">
          <Image src={image} alt={`${exp.company} project`} fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover object-left-top" />
        </div>
      )}
    </article>
  );
}

/**
 * On wider screens the section pins in place and the cards slide sideways as you scroll down.
 * On phones the cards simply stack.
 */
export function ExperienceSlider({ experiences }: { experiences: Experience[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const wide = window.matchMedia("(min-width: 768px)").matches;
      setDistance(wide ? Math.max(0, track.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  if (!experiences.length) return null;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-ink"
      style={{ height: distance ? `calc(100svh + ${distance}px)` : undefined }}
    >
      <div className={distance ? "sticky top-0 flex h-svh flex-col overflow-hidden" : "flex flex-col"}>
        <span aria-hidden className="display pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[17vw] text-paper/[0.035]">
          Experience
        </span>
        <div className="relative flex items-end justify-between gap-6 px-5 pt-20 pb-6 md:px-10 md:pt-[max(4.5rem,11svh)] md:pb-[min(2rem,3svh)]">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-ash [@media(min-width:768px)_and_(max-height:620px)]:hidden">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
              Where I&apos;ve worked
            </p>
            <h2 className="display text-[clamp(1.75rem,min(4.5vw,7.5svh),3.75rem)] text-paper">
              Experience<span className="text-ember">.</span>
            </h2>
          </div>
          {distance > 0 && <p className="hidden md:block text-sm text-ash">Keep scrolling →</p>}
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex flex-1 flex-col gap-5 px-5 pb-16 md:min-h-0 md:w-max md:flex-row md:gap-6 md:px-10 md:pb-[min(3rem,5svh)]"
        >
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} total={experiences.length} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
