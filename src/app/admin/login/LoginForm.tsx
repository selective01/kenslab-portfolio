"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "../actions";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, {});
  const error = state.error ?? notice;

  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-[0.14em] text-ink-muted">Email</span>
        <input name="email" type="email" autoComplete="email" required className="field" />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-[0.14em] text-ink-muted">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className="field" />
      </label>
      {error && <p role="alert" className="text-sm text-ember">{error}</p>}
      <button type="submit" disabled={pending} className="btn-primary mt-2">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
