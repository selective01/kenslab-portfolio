"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import { MenuOverlay, type MenuContact } from "./MenuOverlay";

export function SiteHeader({ contact }: { contact: MenuContact }) {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const lenis = useLenis();

  // On phones the logo overlaps body text, so tuck it away while scrolling down
  // and bring it back as soon as the visitor scrolls up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setTucked(y > 120 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Freeze page scroll while the menu is open, and close it with Escape.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
      {/* Logo sits on its own so mix-blend can flip it between paper and ink sections */}
      <Link
        href="/#top"
        aria-label="KensLab, back to top"
        className={`fixed left-5 top-[1.6rem] z-50 display text-lg md:left-10 md:text-xl text-paper mix-blend-difference transition-[opacity,translate] duration-300 ${
          tucked && !open ? "max-md:pointer-events-none max-md:-translate-y-3 max-md:opacity-0" : ""
        }`}
      >
        KensLab
      </Link>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-menu"
        className="fixed right-5 top-5 z-50 md:right-10 group inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper ring-1 ring-paper/15 transition hover:bg-ember hover:text-ink"
      >
        {open ? "Close" : "Menu"}
        <span
          aria-hidden
          className={`size-2 rounded-full bg-ember transition group-hover:bg-ink ${open ? "scale-125" : ""}`}
        />
      </button>

      <AnimatePresence>{open && <MenuOverlay contact={contact} onNavigate={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
