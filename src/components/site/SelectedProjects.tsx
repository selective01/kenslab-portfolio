import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";
import { Reveal } from "./Reveal";

export function SelectedProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <section id="work" className="relative bg-paper px-5 py-20 md:px-10 md:py-28">
      <span aria-hidden className="display pointer-events-none absolute right-0 top-10 select-none text-[16vw] text-ink/[0.04]">Work</span>
      <div className="relative mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
        <div>
          <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
            Things I&apos;ve built
          </p>
          <h2 className="display text-[clamp(2rem,min(4.5vw,8svh),3.75rem)] text-ink">
            Selected projects<span className="text-ember">.</span>
          </h2>
        </div>
        <Link href="/projects" className="rounded-full border-2 border-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-paper">
          View all projects →
        </Link>
      </div>

      <ol className="relative flex flex-col">
        {projects.map((p, i) => (
          <li key={p.id} className="border-t border-line py-10 md:py-14">
            <div className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-last" : ""}`}>
              <Reveal from={i % 2 ? "right" : "left"}>
              <Link href={`/projects/${p.slug}`} className="group relative block aspect-[16/10] overflow-hidden bg-ink" aria-label={`${p.title} case study`}>
                {p.cover_url && (
                  <Image
                    src={p.cover_url}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                )}
                <span className="absolute right-4 bottom-4 grid size-12 place-items-center bg-ember text-ink opacity-0 transition duration-300 group-hover:opacity-100">→</span>
              </Link>
              </Reveal>

              <Reveal from={i % 2 ? "left" : "right"} delay={0.12} className="flex flex-col gap-5">
                <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  <span className="font-mono text-ember">{String(i + 1).padStart(2, "0")}</span>
                  {[p.category, p.year].filter(Boolean).join(" · ")}
                </p>
                <h3 className="display text-[clamp(1.6rem,3vw,2.6rem)] leading-[0.95] text-ink">
                  <Link href={`/projects/${p.slug}`} className="hover:text-ember transition-colors">{p.title}</Link>
                </h3>
                <p className="text-[15px] leading-relaxed text-ink/75">{p.description || p.summary}</p>
                {p.contributions.length > 0 && (
                  <ul className="grid gap-2 text-sm text-ink/75">
                    {p.contributions.slice(0, 3).map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-ember" />
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="border border-line px-2.5 py-1 text-xs text-ink/70">{t}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-5 pt-1 text-sm font-semibold">
                  <Link href={`/projects/${p.slug}`} className="text-ink underline decoration-ember decoration-2 underline-offset-[6px] hover:text-ember">
                    Case study →
                  </Link>
                  {p.live_url && (
                    <a href={p.live_url} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-ember">Live site ↗</a>
                  )}
                </div>
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
