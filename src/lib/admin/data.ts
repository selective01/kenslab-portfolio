import "server-only";
import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAdmin } from "./auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  FALLBACK_EXPERIENCES, FALLBACK_PROFILE, FALLBACK_PROJECTS, FALLBACK_SKILLS, FALLBACK_SOCIALS, FALLBACK_STATS,
} from "@/lib/fallback";
import type { Section } from "./sections";

export type Row = Record<string, unknown> & { id: string | number };
export type Message = {
  id: string; name: string; email: string; project_type: string; budget: string;
  message: string; is_read: boolean; created_at: string;
};

/**
 * Preview mode: on your own computer (npm run dev) before Supabase is connected,
 * the admin opens with the built-in content so you can look around. Saving is off.
 * On the live site the admin always needs a real sign-in.
 */
export const isPreview = !isSupabaseConfigured && process.env.NODE_ENV !== "production";

export type AdminContext =
  | { preview: true; supabase: null; email: string }
  | { preview: false; supabase: SupabaseClient; email: string };

export const adminContext = cache(async (): Promise<AdminContext> => {
  if (isPreview) return { preview: true, supabase: null, email: "Preview mode" };
  const { supabase, email } = await requireAdmin();
  return { preview: false, supabase, email };
});

const PREVIEW_ROWS: Record<string, Row[]> = {
  profile: [{ id: 1, ...FALLBACK_PROFILE }],
  settings: [{
    id: 1, site_title: "KensLab", site_description: "Portfolio of Kenechukwu Obaji, full-stack product developer.",
    og_image_url: null, github_username: "selective01", hourly_rate: "$30/hr", contact_heading: "Let's work together",
  }],
  projects: FALLBACK_PROJECTS as unknown as Row[],
  experience: FALLBACK_EXPERIENCES as unknown as Row[],
  skills: FALLBACK_SKILLS as unknown as Row[],
  stats: FALLBACK_STATS as unknown as Row[],
  socials: FALLBACK_SOCIALS as unknown as Row[],
};

const PREVIEW_MESSAGES: Message[] = [
  {
    id: "preview-1", name: "Ada Okafor", email: "ada@example.com", project_type: "Web app / SaaS", budget: "$1.5k – $5k",
    message: "Hi Ken, we're building a booking platform for clinics and need someone to own the frontend. Are you free next month?",
    is_read: false, created_at: new Date(Date.UTC(2026, 11, 9, 9, 12)).toISOString(),
  },
  {
    id: "preview-2", name: "Tom Becker", email: "tom@example.com", project_type: "Full-time role", budget: "",
    message: "Loved your Pulse work. We're hiring a senior frontend engineer (remote). Open to a chat?",
    is_read: true, created_at: new Date(Date.UTC(2026, 11, 7, 16, 40)).toISOString(),
  },
];

export async function listRows(ctx: AdminContext, section: Section): Promise<Row[]> {
  if (ctx.preview) return PREVIEW_ROWS[section.key] ?? [];
  let query = ctx.supabase.from(section.table).select("*");
  query = section.orderable
    ? query.order("sort", { ascending: true })
    : query.order(section.key === "blog" ? "published_at" : "id", { ascending: false, nullsFirst: true });
  const { data, error } = await query;
  if (error) throw new Error(`Couldn't load ${section.title}: ${error.message}`);
  return (data ?? []) as Row[];
}

export async function getRow(ctx: AdminContext, section: Section, id: string): Promise<Row | null> {
  if (ctx.preview) return (PREVIEW_ROWS[section.key] ?? []).find((r) => String(r.id) === id) ?? null;
  const { data, error } = await ctx.supabase.from(section.table).select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Couldn't load this ${section.singular.toLowerCase()}: ${error.message}`);
  return (data as Row) ?? null;
}

export async function listMessages(ctx: AdminContext): Promise<Message[]> {
  if (ctx.preview) return PREVIEW_MESSAGES;
  const { data, error } = await ctx.supabase.from("messages").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(`Couldn't load messages: ${error.message}`);
  return (data ?? []) as Message[];
}

export async function countRows(ctx: AdminContext, section: Section): Promise<number> {
  if (ctx.preview) return (PREVIEW_ROWS[section.key] ?? []).length;
  const { count } = await ctx.supabase.from(section.table).select("id", { count: "exact", head: true });
  return count ?? 0;
}
