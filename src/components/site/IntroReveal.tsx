"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

type Token = { word: string; highlight: boolean };

/** Splits the intro into words and marks the ones inside highlighted phrases. */
function tokenize(text: string, phrases: string[]): Token[] {
  const marks = new Array(text.length).fill(false);
  for (const p of phrases) {
    let at = text.indexOf(p);
    while (p && at !== -1) {
      marks.fill(true, at, at + p.length);
      at = text.indexOf(p, at + p.length);
    }
  }
  const tokens: Token[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) tokens.push({ word: m[0], highlight: marks[m.index] });
  return tokens;
}

function Word({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] inline-block ${token.highlight ? "text-ember" : "text-paper"}`}>
      {token.word}
    </motion.span>
  );
}

/** Words light up one after another as the section scrolls through the screen. */
export function IntroReveal({ text, highlights }: { text: string; highlights: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const tokens = tokenize(text, highlights);

  return (
    <p
      ref={ref}
      aria-label={text}
      className="relative max-w-5xl font-display font-extrabold text-[1.9rem] md:text-[clamp(2.25rem,4.2vw,3.6rem)] leading-[1.08] tracking-tight"
    >
      {tokens.map((t, i) => (
        <Word key={i} token={t} progress={scrollYProgress} range={[i / tokens.length, (i + 1) / tokens.length]} />
      ))}
    </p>
  );
}
