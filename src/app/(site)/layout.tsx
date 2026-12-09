import { getProfile, getSiteSettings, getSocialLinks } from "@/lib/content";
import { ContactSection } from "@/components/site/ContactSection";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { FALLBACK_PROFILE } from "@/lib/fallback";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [profile, socials, settings] = await Promise.all([getProfile(), getSocialLinks(), getSiteSettings()]);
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
      <ContactSection
        heading={settings?.contact_heading || "Let's work together"}
        email={p.email}
        location={p.location}
        availability={p.availability}
        isAvailable={p.is_available}
        brand={p.brand}
        fullName={p.full_name}
        socials={socials.map(({ label, url }) => ({ label, url }))}
      />
    </SmoothScroll>
  );
}
