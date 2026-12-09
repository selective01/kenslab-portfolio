"use client";

import { motion } from "motion/react";

const OFFSET = { up: { x: 0, y: 40 }, left: { x: -140, y: 0 }, right: { x: 140, y: 0 } } as const;

/** Fades its children in once they scroll into view, rising up or sliding in from a side. */
export function Reveal({ children, className, delay = 0, from = "up" }: {
  children: React.ReactNode; className?: string; delay?: number; from?: keyof typeof OFFSET;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...OFFSET[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: from === "up" ? 0.8 : 1, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
