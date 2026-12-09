import Image from "next/image";
import { getProfile, getSkills } from "@/lib/content";

// Style preview for the bolder direction. The real, animated sections are built from Stage 2 on.
const FALLBACK = {
  name: "Kenechukwu",
  role: "Full-Stack Product Developer",
  intro:
    "I build production-ready web products, with clean interfaces, reliable backends and payment-ready systems, that help businesses turn ideas into software people actually use.",
  highlights: ["production-ready web products", "reliable backends", "payment-ready systems"],
  stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "MongoDB", "Paystack", "OpenAI"],
};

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
  const [profile, skills] = await Promise.all([getProfile(), getSkills()]);
  const name = profile?.full_name?.split(" ")[0] || FALLBACK.name;
  const role = profile?.role || FALLBACK.role;
  const intro = profile?.intro || FALLBACK.intro;
  const highlights = profile?.intro_highlights?.length ? profile.intro_highlights : FALLBACK.highlights;
  const stack = skills.filter((s) => s.featured).map((s) => s.name);
  const chips = stack.length ? stack : FALLBACK.stack;

  return (
    <main className="flex-1 overflow-x-clip bg-paper">
      {/* ── Hero ── */}
      <section className="relative min-h-[max(100svh,640px)] max-h-[1000px] overflow-hidden px-5 pt-6 pb-10 md:px-10 flex flex-col">
        <header className="flex items-center justify-between">
          <span className="display text-xl md:text-2xl">Kens<span className="text-ember">Lab</span></span>
          <span className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-paper">Menu ●</span>
        </header>

        <div className="relative mt-auto">
          <p className="font-serif italic text-4xl md:text-6xl text-ink">Hi, I&apos;m</p>
          <h1 className="display text-[9.7vw] text-ink -ml-[0.04em]">
            {name}<span className="text-ember">.</span>
          </h1>

          {/* Portrait card */}
          <div className="absolute right-0 bottom-[calc(100%-2vw)] md:bottom-[calc(100%-1vw)] w-[38vw] max-w-[340px] aspect-[3/4] rotate-[3deg] overflow-hidden rounded-[28px] bg-ink shadow-[12px_12px_0_0_var(--color-ember)]">
            <Image src={profile?.avatar_url || "/images/profile-portrait.webp"} alt={profile?.full_name || "Kenechukwu Obaji"} fill sizes="340px" className="object-cover" priority />
            <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              <span className="size-2 rounded-full bg-ember" /> {profile?.availability || "Available for work"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="display text-2xl md:text-4xl text-ink/90 [font-stretch:110%]">
            {role}<span className="ml-1 inline-block w-[0.5em] h-[0.9em] translate-y-[0.08em] bg-ember animate-pulse" />
          </p>
          <div className="flex gap-3">
            <a href="#work" className="rounded-full bg-ember px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper transition">See my work</a>
            <a href="#contact" className="rounded-full border-2 border-ink px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-paper transition">Hire me</a>
          </div>
        </div>
      </section>

      {/* ── Stack marquee ── */}
      <div className="overflow-hidden bg-ember py-5 -rotate-1 scale-[1.02]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...chips, ...chips].map((c, i) => (
            <span key={i} className="display text-3xl md:text-5xl text-ink">{c} <span className="text-paper">✱</span></span>
          ))}
        </div>
      </div>

      {/* ── Intro statement ── */}
      <section className="relative overflow-hidden bg-ink px-5 py-28 md:px-10 md:py-40">
        <span aria-hidden className="display pointer-events-none absolute -bottom-[2vw] left-0 text-[22vw] text-paper/[0.04]">About</span>
        <p className="relative max-w-6xl font-display font-extrabold text-4xl md:text-7xl leading-[1.02] tracking-tight text-paper">
          <Highlighted text={intro} phrases={highlights} />
        </p>
      </section>

      {/* ── Palette & type key (preview only) ── */}
      <section className="grid md:grid-cols-4">
        {[
          ["Paper", "#F4F1EC", "bg-paper text-ink"],
          ["Ink", "#141414", "bg-ink text-paper"],
          ["Ember", "#E8671A", "bg-ember text-ink"],
          ["Ember deep", "#C4530F", "bg-ember-deep text-paper"],
        ].map(([label, hex, cls]) => (
          <div key={label} className={`${cls} p-8 h-48 flex flex-col justify-end border-t border-ink/10`}>
            <span className="display text-3xl">{label}</span>
            <span className="font-mono text-sm opacity-70">{hex}</span>
          </div>
        ))}
      </section>
    </main>
  );
}
