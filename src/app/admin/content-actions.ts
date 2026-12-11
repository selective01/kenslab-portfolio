"use server";

import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { adminContext } from "@/lib/admin/data";
import { getSection, type Field, type Section } from "@/lib/admin/sections";
import { CONTENT_TAG } from "@/lib/content";

export type SaveState = { error?: string; saved?: boolean };

const PREVIEW_ERROR = "Preview mode: connect Supabase (see README) to save changes.";

function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 80);
}

function readField(field: Field, form: FormData): unknown {
  const raw = form.get(field.name);
  const text = typeof raw === "string" ? raw.trim() : "";
  const empty = field.nullable ? null : "";
  switch (field.type) {
    case "bool":
      return raw === "on" || raw === "true";
    case "number":
      return text === "" ? null : Number(text);
    case "date":
      return text === "" ? null : text;
    case "list":
      return text.split("\n").map((l) => l.trim()).filter(Boolean);
    case "images":
      try {
        const urls = JSON.parse(text || "[]");
        return Array.isArray(urls) ? urls.filter((u) => typeof u === "string" && u) : [];
      } catch {
        return [];
      }
    case "metrics":
      return text.split("\n").map((l) => l.trim()).filter(Boolean).map((line) => {
        const [value, ...rest] = line.split("|");
        return { value: value.trim(), label: rest.join("|").trim() };
      });
    default:
      return text === "" ? empty : text;
  }
}

function validate(section: Section, values: Record<string, unknown>): string | null {
  for (const f of section.fields) {
    const v = values[f.name];
    if (f.required && (v === null || v === "" || (Array.isArray(v) && !v.length))) return `${f.label} is required.`;
    if (f.type === "number" && v !== null && Number.isNaN(v)) return `${f.label} must be a number.`;
    const isLink = f.type === "url" || f.type === "image" || f.type === "file";
    if (isLink && typeof v === "string" && v && !/^(https?:\/\/|mailto:|tel:|\/)/i.test(v)) {
      return `${f.label} should be a full link (https://…) or a site path starting with /.`;
    }
  }
  return null;
}

export async function saveRecord(sectionKey: string, id: string | null, _prev: SaveState, form: FormData): Promise<SaveState> {
  const section = getSection(sectionKey);
  if (!section) return { error: "Unknown section." };
  const ctx = await adminContext();
  if (ctx.preview) return { error: PREVIEW_ERROR };

  const values: Record<string, unknown> = {};
  for (const f of section.fields) values[f.name] = readField(f, form);
  if ("slug" in values && !values.slug) values.slug = slugify(String(values.title ?? ""));
  else if (typeof values.slug === "string") values.slug = slugify(values.slug);

  const problem = validate(section, values);
  if (problem) return { error: problem };

  const db = ctx.supabase.from(section.table);
  let error;
  if (section.single) {
    ({ error } = await db.upsert({ id: 1, ...values }));
  } else if (id) {
    ({ error } = await db.update(values).eq("id", id));
  } else {
    if (section.orderable) {
      const { data } = await ctx.supabase.from(section.table).select("sort").order("sort", { ascending: false }).limit(1);
      values.sort = ((data?.[0]?.sort as number | undefined) ?? -1) + 1;
    }
    ({ error } = await db.insert(values));
  }
  if (error) {
    const friendly = error.code === "23505" ? "Another item already uses that URL name. Pick a different one." : error.message;
    return { error: friendly };
  }

  updateTag(CONTENT_TAG);
  if (section.single) return { saved: true };
  redirect(`/admin/${section.key}?saved=1`);
}

export async function deleteRecord(sectionKey: string, id: string) {
  const section = getSection(sectionKey);
  const ctx = await adminContext();
  if (!section || ctx.preview || section.single) return;
  const { error } = await ctx.supabase.from(section.table).delete().eq("id", id);
  if (error) throw new Error(error.message);
  updateTag(CONTENT_TAG);
  redirect(`/admin/${section.key}`);
}

export async function moveRecord(sectionKey: string, id: string, direction: "up" | "down") {
  const section = getSection(sectionKey);
  const ctx = await adminContext();
  if (!section?.orderable || ctx.preview) return;
  const { data } = await ctx.supabase.from(section.table).select("id").order("sort", { ascending: true });
  const ids = (data ?? []).map((r) => String(r.id));
  const from = ids.indexOf(id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  await Promise.all(ids.map((rowId, sort) => ctx.supabase.from(section.table).update({ sort }).eq("id", rowId)));
  updateTag(CONTENT_TAG);
}

export async function togglePublished(sectionKey: string, id: string, published: boolean) {
  const section = getSection(sectionKey);
  const ctx = await adminContext();
  if (!section?.publishedField || ctx.preview) return;
  await ctx.supabase.from(section.table).update({ [section.publishedField]: published }).eq("id", id);
  updateTag(CONTENT_TAG);
}

// ── Messages inbox ──
export async function setMessageRead(id: string, isRead: boolean) {
  const ctx = await adminContext();
  if (ctx.preview) return;
  await ctx.supabase.from("messages").update({ is_read: isRead }).eq("id", id);
  refresh();
}

export async function deleteMessage(id: string) {
  const ctx = await adminContext();
  if (ctx.preview) return;
  await ctx.supabase.from("messages").delete().eq("id", id);
  refresh();
}
