import Image from "next/image";
import { getProfile } from "@/lib/content";

// Stage 1 placeholder: proves content flows from the database. The real hero arrives in Stage 2.
export default async function Home() {
  const profile = await getProfile();
  const name = profile?.display_name || "Ken";

  return (
    <main className="flex-1 grid place-items-center bg-paper px-6 py-24">
      <div className="flex flex-col items-center text-center gap-8">
        <div className="relative h-56 w-44 overflow-hidden rounded-2xl bg-ink">
          <Image src={profile?.avatar_url || "/images/profile-portrait.webp"} alt="" fill sizes="176px" className="object-cover" priority />
        </div>
        <h1 className="font-serif text-6xl md:text-7xl text-ink">
          Hi, I&apos;m <em>{name}</em><span className="text-ember">.</span>
        </h1>
        <p className="text-ink-muted">{profile?.role || "Full-Stack Product Developer"}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-ash">
          {profile ? "Connected to the database" : "New site in progress · Stage 1"}
        </p>
      </div>
    </main>
  );
}
