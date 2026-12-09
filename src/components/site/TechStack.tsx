import type { Skill } from "@/types/content";

/** Skills grouped by category, in the order the categories first appear. */
export function TechStack({ skills }: { skills: Skill[] }) {
  const groups = new Map<string, Skill[]>();
  for (const s of skills) {
    const key = s.category || "Other";
    groups.set(key, [...(groups.get(key) ?? []), s]);
  }
  if (!groups.size) return null;

  return (
    <div className="border-t border-paper/10 pt-10 md:pt-14">
      <div className="mb-8 flex items-end justify-between gap-6">
        <h2 className="display text-2xl md:text-3xl text-paper">
          Tech stack<span className="text-ember">.</span>
        </h2>
        <p className="hidden md:block max-w-xs text-right text-sm text-ash">
          Tools I use to ship products end to end, from interface to infrastructure.
        </p>
      </div>
      <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {[...groups].map(([category, items]) => (
          <div key={category}>
            <h3 className="mb-3 text-[11px] uppercase tracking-[0.18em] text-ash">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => (
                <li
                  key={s.id}
                  className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                    s.featured
                      ? "border-ember/60 text-paper hover:bg-ember hover:text-ink"
                      : "border-paper/15 text-paper/75 hover:border-paper/40 hover:text-paper"
                  }`}
                >
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
