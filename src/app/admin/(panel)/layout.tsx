import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { adminContext, listMessages } from "@/lib/admin/data";
import { NAV_GROUPS, getSection } from "@/lib/admin/sections";
import { signOut } from "../actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

async function Shell({ children }: { children: React.ReactNode }) {
  const ctx = await adminContext();
  const unread = (await listMessages(ctx)).filter((m) => !m.is_read).length;

  const groups = [
    { label: "", items: [{ href: "/admin", label: "Dashboard" }, { href: "/admin/messages", label: "Messages", badge: unread }] },
    ...NAV_GROUPS.map((g) => ({
      label: g.label,
      items: g.keys.map((k) => ({ href: `/admin/${k}`, label: getSection(k)!.title })),
    })),
  ];

  return (
    <div className="min-h-dvh bg-paper md:grid md:grid-cols-[230px_1fr]">
      <aside className="sticky top-0 z-20 flex flex-col gap-4 bg-ink p-4 text-paper md:h-dvh md:gap-8 md:overflow-y-auto md:p-6">
        <div className="flex items-center justify-between md:block">
          <Link href="/admin" className="display text-xl">KensLab<span className="text-ember">.</span></Link>
          <a href="/" target="_blank" rel="noreferrer" className="text-xs text-paper/60 hover:text-ember md:mt-2 md:block">View site ↗</a>
        </div>
        <AdminNav groups={groups} />
        <div className="mt-auto hidden text-xs text-paper/60 md:block">
          <p className="truncate">{ctx.email}</p>
          {!ctx.preview && (
            <form action={signOut}>
              <button className="mt-2 underline underline-offset-4 hover:text-ember">Sign out</button>
            </form>
          )}
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-12 md:py-12">
        {ctx.preview && (
          <p className="mb-8 border border-ember/40 bg-ember/10 px-4 py-3 text-sm text-ink">
            <strong>Preview mode.</strong> You&apos;re seeing the built-in content. Connect Supabase (see README) to sign in and save changes.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
