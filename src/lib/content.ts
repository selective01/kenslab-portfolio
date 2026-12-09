import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { FALLBACK_PROFILE, FALLBACK_SKILLS, FALLBACK_SOCIALS, FALLBACK_STATS, FALLBACK_EXPERIENCES, FALLBACK_PROJECTS } from "@/lib/fallback";
import type {
  Experience, Faq, Profile, Project, Service, SiteSettings, Skill, SocialLink, Stat, Testimonial,
} from "@/types/content";

/** Every admin save calls updateTag(CONTENT_TAG) so the public site refreshes at once. */
export const CONTENT_TAG = "content";

async function list<T>(table: string, filter?: { published?: boolean; featured?: boolean }): Promise<T[]> {
  if (!isSupabaseConfigured) return [];
  let query = createPublicClient().from(table).select("*").order("sort", { ascending: true });
  if (filter?.published) query = query.eq("published", true);
  if (filter?.featured) query = query.eq("featured", true);
  const { data, error } = await query;
  if (error) {
    console.error(`[content] ${table}:`, error.message);
    return [];
  }
  return (data ?? []) as T[];
}

async function single<T>(table: string): Promise<T | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await createPublicClient().from(table).select("*").eq("id", 1).maybeSingle();
  if (error) console.error(`[content] ${table}:`, error.message);
  return (data as T) ?? null;
}

export async function getProfile() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_PROFILE;
  return single<Profile>("profile");
}

export async function getSiteSettings() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return single<SiteSettings>("site_settings");
}

export async function getSocialLinks() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_SOCIALS;
  return list<SocialLink>("social_links");
}

export async function getStats() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_STATS;
  return list<Stat>("stats");
}

export async function getSkills() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_SKILLS;
  return list<Skill>("skills");
}

export async function getExperiences() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_EXPERIENCES;
  return list<Experience>("experiences", { published: true });
}

export async function getProjects(opts: { featuredOnly?: boolean } = {}) {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_PROJECTS.filter((p) => !opts.featuredOnly || p.featured);
  return list<Project>("projects", { published: true, featured: opts.featuredOnly });
}

export async function getProject(slug: string) {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  if (!isSupabaseConfigured) return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
  const { data } = await createPublicClient()
    .from("projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Project) ?? null;
}

export async function getServices() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return list<Service>("services");
}

export async function getTestimonials() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return list<Testimonial>("testimonials", { published: true });
}

export async function getFaqs() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return list<Faq>("faqs");
}
