"use client";

import { useActionState } from "react";
import Link from "next/link";
import { saveRecord, type SaveState } from "@/app/admin/content-actions";
import { getSection, type Field } from "@/lib/admin/sections";
import { ImageField, ImagesField } from "./MediaFields";

type Values = Record<string, unknown>;

function asText(field: Field, v: unknown): string {
  if (v === null || v === undefined) return "";
  if (field.type === "list" && Array.isArray(v)) return v.join("\n");
  if (field.type === "metrics" && Array.isArray(v)) {
    return (v as { value: string; label: string }[]).map((m) => `${m.value} | ${m.label}`).join("\n");
  }
  if (field.type === "date" && typeof v === "string") return v.slice(0, 10);
  return String(v);
}

function Input({ field, value, folder }: { field: Field; value: unknown; folder: string }) {
  const common = { name: field.name, id: field.name, required: field.required, placeholder: field.placeholder };
  switch (field.type) {
    case "textarea":
    case "list":
    case "metrics":
      return (
        <textarea
          {...common}
          rows={Math.max(field.rows ?? (field.type === "textarea" ? 3 : 4), Math.min(asText(field, value).split("\n").length + 1, 14))}
          defaultValue={asText(field, value)}
          className={`admin-input ${field.type !== "textarea" ? "font-mono text-[13px]" : ""}`}
        />
      );
    case "bool":
      return null;
    case "select":
      return (
        <select {...common} defaultValue={asText(field, value)} className="admin-input">
          <option value="">Choose…</option>
          {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case "image":
      return <ImageField name={field.name} value={(value as string) ?? null} folder={folder} />;
    case "file":
      return <ImageField name={field.name} value={(value as string) ?? null} folder={folder} kind="file" accept=".pdf,application/pdf" />;
    case "images":
      return <ImagesField name={field.name} value={Array.isArray(value) ? (value as string[]) : []} folder={folder} />;
    default:
      return (
        <input
          {...common}
          type={field.type === "number" ? "number" : field.type === "date" ? "date" : field.type === "email" ? "email" : "text"}
          inputMode={field.type === "url" ? "url" : undefined}
          spellCheck={field.type === "url" ? false : undefined}
          step={field.type === "number" ? "any" : undefined}
          defaultValue={asText(field, value)}
          className="admin-input"
        />
      );
  }
}

export function RecordForm({ sectionKey, id, values, preview }: {
  sectionKey: string; id: string | null; values: Values; preview: boolean;
}) {
  const section = getSection(sectionKey)!;
  const [state, action, pending] = useActionState<SaveState, FormData>(saveRecord.bind(null, sectionKey, id), {});
  const isNew = !section.single && !id;

  return (
    <form action={action} className="grid max-w-3xl grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-2">
      {section.fields.map((field) =>
        field.type === "bool" ? (
          <label key={field.name} className="flex cursor-pointer items-center gap-3 md:col-span-2">
            <input
              type="checkbox"
              name={field.name}
              defaultChecked={values[field.name] === undefined ? field.name === "published" : Boolean(values[field.name])}
              className="size-4 accent-ember"
            />
            <span className="text-sm text-ink">{field.label}</span>
          </label>
        ) : (
          <div key={field.name} className={`flex flex-col gap-2 ${field.half ? "" : "md:col-span-2"}`}>
            <label htmlFor={field.name} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              {field.label}
              {field.required && <span className="text-ember"> *</span>}
            </label>
            <Input field={field} value={values[field.name]} folder={section.key} />
            {field.help && <p className="text-xs text-ink-muted">{field.help}</p>}
          </div>
        ),
      )}

      <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-4 border-t border-line bg-paper/95 px-1 py-4 backdrop-blur md:col-span-2">
        <button type="submit" disabled={pending || preview} className="bg-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-paper transition hover:bg-ember hover:text-ink disabled:cursor-not-allowed disabled:opacity-50">
          {pending ? "Saving…" : isNew ? `Add ${section.singular.toLowerCase()}` : "Save changes"}
        </button>
        {!section.single && (
          <Link href={`/admin/${section.key}`} className="text-sm text-ink-muted underline-offset-4 hover:underline">Cancel</Link>
        )}
        <p role="status" className="text-sm">
          {state.error && <span className="text-ember-deep">{state.error}</span>}
          {state.saved && <span className="text-emerald-700">Saved. The site is updated.</span>}
          {preview && !state.error && <span className="text-ink-muted">Saving is off in preview mode.</span>}
        </p>
      </div>
    </form>
  );
}
