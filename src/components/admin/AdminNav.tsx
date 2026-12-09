"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

type Item = { href: string; label: string; badge?: number };
type Group = { label: string; items: Item[] };

function NavLinks({ groups, onNavigate }: { groups: Group[]; onNavigate?: () => void }) {
  const path = usePathname();
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));
  return (
    <nav className="flex flex-col gap-6">
      {groups.map((g) => (
        <div key={g.label || "main"} className="flex flex-col gap-1">
          {g.label && <p className="px-3 pb-1 text-[10px] uppercase tracking-[0.18em] text-paper/35">{g.label}</p>}
          {g.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active(item.href) ? "page" : undefined}
              className={`flex items-center justify-between gap-3 px-3 py-2 text-sm transition ${
                active(item.href) ? "bg-paper text-ink" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
              }`}
            >
              {item.label}
              {item.badge ? <span className="bg-ember px-1.5 text-[11px] font-bold text-ink">{item.badge}</span> : null}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

const Logo = () => (
  <Link href="/admin" className="display text-xl">KensLab<span className="text-ember">.</span></Link>
);

/** Fixed sidebar on desktop; a top bar with a slide-out side menu on phones. */
export function AdminSidebar({ groups, footer, unread }: { groups: Group[]; footer: React.ReactNode; unread: number }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-dvh flex-col gap-8 overflow-y-auto bg-ink p-6 text-paper md:flex">
        <div>
          <Logo />
          <a href="/" target="_blank" rel="noreferrer" className="mt-2 block text-xs text-paper/60 hover:text-ember">View site ↗</a>
        </div>
        <NavLinks groups={groups} />
        <div className="mt-auto text-xs text-paper/60">{footer}</div>
      </aside>

      {/* Phone: top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-ink px-5 py-4 text-paper md:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="admin-drawer"
          className="relative inline-flex items-center gap-2.5 bg-paper/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition hover:bg-ember hover:text-ink"
        >
          Menu
          <span aria-hidden className="flex flex-col gap-[3px]">
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
          </span>
          {unread > 0 && <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center bg-ember text-[10px] text-ink">{unread}</span>}
        </button>
      </header>

      {/* Phone: side menu */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Admin menu" id="admin-drawer">
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 flex w-[min(82vw,300px)] flex-col gap-8 overflow-y-auto bg-ink p-6 text-paper shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-9 place-items-center text-xl text-paper/70 hover:text-ember">
                  ✕
                </button>
              </div>
              <NavLinks groups={groups} onNavigate={() => setOpen(false)} />
              <div className="mt-auto flex flex-col gap-3 border-t border-paper/10 pt-5 text-xs text-paper/60">
                <a href="/" target="_blank" rel="noreferrer" className="hover:text-ember">View site ↗</a>
                {footer}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
