import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { ProjectGrid } from "@/components/site/ProjectGrid";

export const metadata: Metadata = {
  title: "All projects | KensLab",
  description: "Products, platforms and sites built by Kenechukwu Obaji, from fintech and AI to e-commerce.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="flex-1 overflow-x-clip bg-paper px-5 pt-28 pb-24 md:px-10 md:pt-36">
      <header className="relative mb-12 md:mb-16">
        <span aria-hidden className="display pointer-events-none absolute -top-6 right-0 select-none text-[16vw] text-ink/[0.04]">Work</span>
        <p className="relative mb-3 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
          {projects.length} projects
        </p>
        <h1 className="relative display text-[clamp(2.75rem,min(8vw,14svh),7rem)] text-ink">
          All projects<span className="text-ember">.</span>
        </h1>
        <p className="relative mt-5 max-w-xl text-ink/75">
          A growing archive of products, platforms and sites, from fintech and AI tools to e-commerce stores.
        </p>
      </header>
      <ProjectGrid projects={projects} />
    </main>
  );
}
