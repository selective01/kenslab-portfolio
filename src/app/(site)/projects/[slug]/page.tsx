import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";

export async function generateStaticParams() {
  const projects = await getProjects();
  // Cache Components needs at least one entry; a placeholder slug simply 404s.
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return { title: "Project not found | KensLab" };
  return {
    title: `${p.title} | KensLab`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: p.cover_url ? { images: [p.cover_url] } : undefined,
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
      <h2 className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">{label}</h2>
      <div className="text-[17px] leading-relaxed text-ink/80">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();

  const index = all.findIndex((p) => p.slug === project.slug);
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;
  const prev = all.length > 1 ? all[(index - 1 + all.length) % all.length] : null;
  const meta = [
    ["Role", project.role],
    ["Client", project.client],
    ["Year", project.year ? String(project.year) : ""],
    ["Category", project.category],
  ].filter(([, v]) => v);

  return (
    <main className="flex-1 overflow-x-clip bg-paper">
      {/* ── Header ── */}
      <header className="px-5 pt-28 md:px-10 md:pt-36">
        <Link href="/projects" className="text-[11px] uppercase tracking-[0.18em] text-ink-muted hover:text-ember">← All projects</Link>
        <h1 className="display mt-6 max-w-5xl text-[clamp(2.5rem,min(7vw,13svh),6.5rem)] text-ink">
          {project.title}<span className="text-ember">.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink/75">{project.summary}</p>
        <div className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]">
          {meta.map(([k, v]) => (
            <div key={k}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">{k}</p>
              <p className="mt-1 text-ink">{v}</p>
            </div>
          ))}
          <div className="flex flex-wrap items-start gap-3 lg:justify-end">
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noreferrer" className="bg-ember px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-paper">
                Visit live site ↗
              </a>
            )}
            {project.repo_url && (
              <a href={project.repo_url} target="_blank" rel="noreferrer" className="border-2 border-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-ink hover:text-paper">
                Code ↗
              </a>
            )}
          </div>
        </div>
      </header>

      {/* ── Cover ── */}
      {project.cover_url && (
        <Reveal className="relative mx-5 mt-12 aspect-[16/9] overflow-hidden bg-ink md:mx-10">
          <Image src={project.cover_url} alt={`${project.title} screenshot`} fill sizes="100vw" className="object-cover object-top" priority />
        </Reveal>
      )}

      {/* ── Story ── */}
      <div className="px-5 py-16 md:px-10 md:py-24">
        {project.description && <Block label="Overview"><p>{project.description}</p></Block>}
        {project.problem && <Block label="The problem"><p>{project.problem}</p></Block>}
        {project.solution && <Block label="The solution"><p>{project.solution}</p></Block>}
        {project.tags.length > 0 && (
          <Block label="Built with">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="border border-line px-3 py-1.5 text-sm text-ink/80">{t}</li>
              ))}
            </ul>
          </Block>
        )}
        {project.gallery.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {project.gallery.map((src) => (
              <Reveal key={src} className="relative aspect-[16/10] overflow-hidden bg-ink">
                <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* ── My contribution (dark card) ── */}
      {(project.contributions.length > 0 || project.results.length > 0 || project.metrics.length > 0) && (
        <section className="bg-ink px-5 py-20 text-paper md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div>
              <h2 className="display text-[clamp(1.8rem,4vw,3.2rem)]">My contribution<span className="text-ember">.</span></h2>
              {project.metrics.length > 0 && (
                <dl className="mt-10 grid grid-cols-2 gap-6">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="border-t border-paper/15 pt-4">
                      <dd className="display text-4xl md:text-5xl text-ember">{m.value}</dd>
                      <dt className="mt-2 text-[11px] uppercase tracking-[0.18em] text-ash">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            <div className="flex flex-col gap-10">
              {project.contributions.length > 0 && (
                <ul className="grid gap-4">
                  {project.contributions.map((c) => (
                    <li key={c} className="flex gap-4 text-[17px] leading-relaxed text-paper/85">
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-ember" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}
              {project.results.length > 0 && (
                <div className="border border-paper/15 p-6">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-ash">Results</p>
                  <ul className="grid gap-3">
                    {project.results.map((r) => (
                      <li key={r} className="flex gap-3 text-paper/85">
                        <span aria-hidden className="text-ember">✓</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── Prev / next ── */}
      {next && prev && (
        <nav aria-label="More projects" className="grid border-t border-line md:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group border-b border-line px-5 py-10 transition hover:bg-ink md:border-r md:border-b-0 md:px-10 md:py-14">
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted group-hover:text-ash">← Previous project</p>
            <p className="display mt-3 text-2xl md:text-4xl text-ink group-hover:text-paper">{prev.title}</p>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group px-5 py-10 text-right transition hover:bg-ink md:px-10 md:py-14">
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted group-hover:text-ash">Next project →</p>
            <p className="display mt-3 text-2xl md:text-4xl text-ink group-hover:text-ember">{next.title}</p>
          </Link>
        </nav>
      )}
    </main>
  );
}
