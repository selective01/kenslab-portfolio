"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; badge?: number };

export function AdminNav({ groups }: { groups: { label: string; items: Item[] }[] }) {
  const path = usePathname();
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col md:gap-6 md:overflow-visible">
      {groups.map((g) => (
        <div key={g.label} className="flex gap-1 md:flex-col">
          {g.label && <p className="hidden px-3 pb-1 text-[10px] uppercase tracking-[0.18em] text-paper/35 md:block">{g.label}</p>}
          {g.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center justify-between gap-3 px-3 py-2 text-sm transition ${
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
