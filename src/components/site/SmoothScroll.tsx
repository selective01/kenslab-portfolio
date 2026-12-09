"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

/** Smooth scrolling + one place to respect the visitor's "reduce motion" setting. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, anchors: { offset: 0 } }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
