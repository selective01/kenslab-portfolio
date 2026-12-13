import type { Metadata } from "next";
import { getSiteSettings, getExperiences, getProfile, getProjects, getSkills, getSocialLinks, getStats } from "@/lib/content";
import { FALLBACK_PROFILE } from "@/lib/fallback";
import { getContributions } from "@/lib/github";
import { GithubActivity } from "@/components/site/GithubActivity";
import { ExperienceSlider } from "@/components/site/ExperienceSlider";
import { Hero } from "@/components/site/Hero";
import { SelectedProjects } from "@/components/site/SelectedProjects";
import { IntroReveal } from "@/components/site/IntroReveal";
import { StatsRow } from "@/components/site/StatsRow";
import { TechStack } from "@/components/site/TechStack";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [profile, skills, socials, stats, experiences, featured, settings] = await Promise.all([
    getProfile(), getSkills(), getSocialLinks(), getStats(), getExperiences(), getProjects({ featuredOnly: true }), getSiteSettings(),
  ]);
  const p = profile ?? FALLBACK_PROFILE;
  const name = p.full_name.split(" ")[0] || "Kenechukwu";
  const roles = p.typed_roles.length ? p.typed_roles : [p.role];
  const githubUser = settings?.github_username || githubFromSocials(socials.map((s) => s.url));
  const contributions = await getContributions(githubUser);
  const chips = skills.filter((s) => s.featured).map((s) => s.name);
  // Tells search engines who this site is about, so a search for the name can find it.
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.full_name,
    jobTitle: p.role,
    url: SITE_URL,
    image: new URL(p.avatar_url || "/images/profile-portrait.webp", SITE_URL).toString(),
    address: p.location ? { "@type": "PostalAddress", addressLocality: p.location } : undefined,
    sameAs: socials.map((s) => s.url).filter((u) => /^https?:\/\//.test(u)),
  };

  return (
    <main className="flex-1 overflow-x-clip bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
      />
      <Hero
        name={name}
        roles={roles}
        location={p.location}
        availability={p.availability}
        isAvailable={p.is_available}
        avatarUrl={p.avatar_url || "/images/profile-portrait.webp"}
        fullName={p.full_name}
        socials={socials.map(({ label, url }) => ({ label, url }))}
      />

      {/* ── Stack marquee ── */}
      <div className="overflow-hidden bg-ember py-3.5 -rotate-1 scale-[1.02]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...chips, ...chips].map((c, i) => (
            <span key={i} className="display text-2xl md:text-4xl text-ink">{c} <span className="text-paper">✱</span></span>
          ))}
        </div>
      </div>

      {/* ── About: intro reveal, stats, tech stack ── */}
      <section id="about" className="relative overflow-hidden bg-ink px-5 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24">
        <span aria-hidden className="display pointer-events-none absolute top-[38%] -left-[1vw] text-[18vw] text-paper/[0.035] select-none">About</span>
        <p className="relative mb-8 text-[11px] uppercase tracking-[0.18em] text-ash">
          <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
          About me
        </p>
        <IntroReveal text={p.intro} highlights={p.intro_highlights} />
        <div className="relative mt-16 md:mt-24 flex flex-col gap-14">
          <StatsRow stats={stats} />
          <TechStack skills={skills} />
        </div>
      </section>
      <ExperienceSlider experiences={experiences} />
      <SelectedProjects projects={featured} />
      <GithubActivity username={githubUser} data={contributions} />
    </main>
  );
}

function githubFromSocials(urls: string[]) {
  const url = urls.find((u) => /github\.com\//i.test(u));
  return url?.match(/github\.com\/([^/?#]+)/i)?.[1] ?? "";
}
