"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { Stat } from "@/types/content";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span ref={ref} className="display text-4xl md:text-5xl text-paper">
      {value}
      <span className="text-ember">{stat.suffix}</span>
    </span>
  );
}

export function StatsRow({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4 border-t border-paper/10">
      {stats.map((s, i) => (
        <div
          key={s.id}
          className={`flex flex-col-reverse gap-2 py-6 md:py-8 ${i % 2 ? "pl-5 md:pl-8" : "md:pl-8 first:md:pl-0"} ${i > 0 ? "md:border-l border-paper/10" : ""} ${i % 2 ? "border-l border-paper/10" : ""}`}
        >
          <dt className="text-[11px] uppercase tracking-[0.18em] text-ash">{s.label}</dt>
          <dd><Counter stat={s} /></dd>
        </div>
      ))}
    </dl>
  );
}
