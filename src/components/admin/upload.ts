"use client";

import { createClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/** Uploads straight from the browser to the public `media` bucket and returns the public URL. */
export async function uploadToMedia(file: File, folder: string): Promise<string> {
  if (!isSupabaseConfigured) throw new Error("Connect Supabase to upload files.");
  if (file.size > 10 * 1024 * 1024) throw new Error("That file is over 10 MB. Please use a smaller one.");
  const supabase = createClient();
  const clean = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
  const path = `${folder}/${Date.now()}-${clean}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw new Error(error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}
