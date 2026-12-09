import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

async function Notice({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const notice = error === "not-admin" ? "This account doesn't have admin access." : undefined;
  return <LoginForm notice={notice} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="min-h-dvh grid place-items-center bg-paper px-6">
      <div className="w-full max-w-sm">
        <p className="display text-3xl text-ink">KensLab<span className="text-ember">.</span></p>
        <p className="mt-2 mb-10 text-sm text-ink-muted">Sign in to manage your portfolio.</p>
        {isSupabaseConfigured ? (
          <Suspense fallback={<LoginForm />}>
            <Notice searchParams={searchParams as Promise<{ error?: string }>} />
          </Suspense>
        ) : (
          <p className="border border-line bg-white/60 p-4 text-sm text-ink-muted">
            The database isn&apos;t connected yet. Add the Supabase keys to <code>.env.local</code> (see README).
            {process.env.NODE_ENV !== "production" && (
              <Link href="/admin" className="mt-3 block font-medium text-ink underline underline-offset-4 hover:text-ember">Open the admin preview →</Link>
            )}
          </p>
        )}
      </div>
    </main>
  );
}
