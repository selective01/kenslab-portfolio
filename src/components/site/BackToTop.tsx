"use client";

import { useLenis } from "lenis/react";

export function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="w-fit uppercase tracking-[0.16em] transition hover:text-ember"
    >
      Back to top ↑
    </button>
  );
}
