"use client";

import { useRef, useState } from "react";
import { uploadToMedia } from "./upload";

const btn = "border border-ink px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-ink hover:text-paper disabled:opacity-50";

function useUploader(folder: string) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function run(files: File[]) {
    setBusy(true);
    setError(null);
    try {
      return await Promise.all(files.map((f) => uploadToMedia(f, folder)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
      return [];
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, run };
}

/** One image: preview, upload/replace, paste a URL, or remove. */
export function ImageField({ name, value, folder, accept = "image/*", kind = "image" }: {
  name: string; value: string | null; folder: string; accept?: string; kind?: "image" | "file";
}) {
  const [url, setUrl] = useState(value ?? "");
  const input = useRef<HTMLInputElement>(null);
  const { busy, error, run } = useUploader(folder);

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-start gap-4">
        {kind === "image" ? (
          <div className="grid size-28 shrink-0 place-items-center overflow-hidden border border-line bg-paper-deep">
            {url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={url} alt="" className="size-full object-cover" />
            ) : (
              <span className="text-[11px] text-ink-muted">No image</span>
            )}
          </div>
        ) : url ? (
          <a href={url} target="_blank" rel="noreferrer" className="max-w-full truncate border border-line px-3 py-2 text-sm text-ink underline underline-offset-4">
            {decodeURIComponent(url.split("/").pop() ?? url)}
          </a>
        ) : (
          <span className="border border-dashed border-line px-3 py-2 text-sm text-ink-muted">No file yet</span>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btn} disabled={busy} onClick={() => input.current?.click()}>
            {busy ? "Uploading…" : url ? "Replace" : "Upload"}
          </button>
          {url && (
            <button type="button" className={`${btn} border-line text-ink-muted`} onClick={() => setUrl("")}>Remove</button>
          )}
        </div>
      </div>
      <input
        ref={input}
        type="file"
        accept={accept}
        hidden
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          const [uploaded] = await run(files);
          if (uploaded) setUrl(uploaded);
        }}
      />
      <input
        type="text"
        inputMode="url"
        spellCheck={false}
        autoCapitalize="off"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="…or paste a link"
        className="admin-input text-xs"
      />
      {error && <p className="text-xs text-ember-deep">{error}</p>}
    </div>
  );
}

/** Several images: thumbnails you can reorder or remove, plus multi-upload. */
export function ImagesField({ name, value, folder }: { name: string; value: string[]; folder: string }) {
  const [urls, setUrls] = useState<string[]>(value);
  const input = useRef<HTMLInputElement>(null);
  const { busy, error, run } = useUploader(folder);
  const move = (i: number, d: number) =>
    setUrls((u) => {
      const next = [...u];
      const j = i + d;
      if (j < 0 || j >= next.length) return u;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      {urls.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {urls.map((u, i) => (
            <li key={`${u}-${i}`} className="group relative size-28 overflow-hidden border border-line bg-paper-deep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/80 text-paper opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                <button type="button" aria-label="Move left" className="px-2 py-1 text-xs hover:text-ember" onClick={() => move(i, -1)}>←</button>
                <button type="button" aria-label="Remove image" className="px-2 py-1 text-xs hover:text-ember" onClick={() => setUrls((x) => x.filter((_, k) => k !== i))}>✕</button>
                <button type="button" aria-label="Move right" className="px-2 py-1 text-xs hover:text-ember" onClick={() => move(i, 1)}>→</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div>
        <button type="button" className={btn} disabled={busy} onClick={() => input.current?.click()}>
          {busy ? "Uploading…" : "Add images"}
        </button>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          const uploaded = await run(files);
          if (uploaded.length) setUrls((u) => [...u, ...uploaded]);
        }}
      />
      {error && <p className="text-xs text-ember-deep">{error}</p>}
    </div>
  );
}
