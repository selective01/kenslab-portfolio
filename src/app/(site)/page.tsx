import { getProfile, getSkills, getSocialLinks } from "@/lib/content";
import { FALLBACK_PROFILE } from "@/lib/fallback";
import { Hero } from "@/components/site/Hero";

function Highlighted({ text, phrases }: { text: string; phrases: string[] }) {
  if (!phrases.length) return <>{text}</>;
  const pattern = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return (
    <>
      {text.split(pattern).map((part, i) =>
        phrases.includes(part) ? <span key={i} className="text-ember">{part}</span> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export default async function Home() {
  const [profile, skills, socials] = await Promise.all([getProfile(), getSkills(), getSocialLinks()]);
  const p = profile ?? FALLBACK_PROFILE;
  const name = p.full_name.split(" ")[0] || "Kenechukwu";
  const roles = p.typed_roles.length ? p.typed_roles : [p.role];
  const chips = skills.filter((s) => s.featured).map((s) => s.name);

  return (
    <main className="flex-1 overflow-x-clip bg-paper">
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

      {/* ── Stack marquee (refined in Stage 3) ── */}
      <div className="overflow-hidden bg-ember py-3.5 -rotate-1 scale-[1.02]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...chips, ...chips].map((c, i) => (
            <span key={i} className="display text-2xl md:text-4xl text-ink">{c} <span className="text-paper">✱</span></span>
          ))}
        </div>
      </div>

      {/* ── Intro statement (scroll reveal in Stage 3) ── */}
      <section id="about" className="relative overflow-hidden bg-ink px-5 py-20 md:px-10 md:py-28">
        <span aria-hidden className="display pointer-events-none absolute -bottom-[2vw] left-0 text-[18vw] text-paper/[0.04]">About</span>
        <p className="relative max-w-6xl font-display font-extrabold text-3xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-paper">
          <Highlighted text={p.intro} phrases={p.intro_highlights} />
        </p>
      </section>
    </main>
  );
}
