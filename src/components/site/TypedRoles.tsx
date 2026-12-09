"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Types each role out, pauses, deletes it, then moves on to the next. */
export function TypedRoles({ roles }: { roles: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || roles.length === 0) return;
    const full = roles[index % roles.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles, reduce]);

  const shown = reduce ? roles[0] : text;
  return (
    <span aria-label={roles.join(", ")}>
      <span aria-hidden>{shown}</span>
      <span aria-hidden className="ml-1 inline-block w-[0.5em] h-[0.9em] translate-y-[0.08em] bg-ember animate-pulse" />
    </span>
  );
}
