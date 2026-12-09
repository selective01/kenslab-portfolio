"use server";

import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  fields?: Record<string, string>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const fields = {
    name: get("name"),
    email: get("email"),
    project_type: get("project_type"),
    budget: get("budget"),
    message: get("message"),
  };

  // Honeypot: real people never fill this hidden field.
  if (get("company_website")) return { status: "sent" };

  if (!fields.name || !fields.email || !fields.message) {
    return { status: "error", message: "Please fill in your name, email and message.", fields };
  }
  if (!EMAIL.test(fields.email)) return { status: "error", message: "That email address doesn't look right.", fields };
  if (fields.name.length > 200 || fields.message.length > 5000) {
    return { status: "error", message: "That's a bit long. Please keep the message under 5,000 characters.", fields };
  }
  if (!isSupabaseConfigured) {
    return { status: "error", message: "The form isn't connected yet. Please email me directly for now.", fields };
  }

  const { error } = await createPublicClient().from("messages").insert(fields);
  if (error) {
    console.error("[contact] insert failed:", error.message);
    return { status: "error", message: "Something went wrong sending that. Please try again or email me.", fields };
  }
  return { status: "sent" };
}
