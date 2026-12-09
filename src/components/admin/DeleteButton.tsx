"use client";

import { useState, useTransition } from "react";

/** Two-step delete so nothing goes by accident. */
export function DeleteButton({ action, label = "Delete" }: { action: () => Promise<void>; label?: string }) {
  const [armed, setArmed] = useState(false);
  const [pending, start] = useTransition();

  if (!armed) {
    return (
      <button type="button" onClick={() => setArmed(true)} className="text-xs text-ink-muted underline-offset-4 hover:text-ember-deep hover:underline">
        {label}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 text-xs">
      <button
        type="button"
        disabled={pending}
        onClick={() => start(() => action())}
        className="bg-ember-deep px-2.5 py-1 font-semibold text-paper disabled:opacity-60"
      >
        {pending ? "Deleting…" : "Yes, delete"}
      </button>
      <button type="button" onClick={() => setArmed(false)} className="text-ink-muted hover:underline">Keep</button>
    </span>
  );
}
