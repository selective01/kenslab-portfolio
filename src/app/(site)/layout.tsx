import { getProfile, getSocialLinks } from "@/lib/content";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { FALLBACK_PROFILE } from "@/lib/fallback";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, socials] = await Promise.all([getProfile(), getSocialLinks()]);
  const p = profile ?? FALLBACK_PROFILE;

  return (
    <SmoothScroll>
      <SiteHeader
        contact={{
          email: p.email,
          location: p.location,
          availability: p.availability,
          isAvailable: p.is_available,
          socials: socials.map(({ label, url }) => ({ label, url })),
        }}
      />
      {children}
    </SmoothScroll>
  );
}
