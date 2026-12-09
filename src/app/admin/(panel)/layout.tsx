import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { signOut } from "../actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// Sections get their own pages in Stage 7.
const NAV = [
  "Profile", "Projects", "Experience", "Skills", "Services", "Testimonials", "FAQs", "Blog", "Messages", "Settings",
];

async function Guard({ children }: { children: React.ReactNode }) {
  const { email } = await requireAdmin();
  return (
    <div className="min-h-dvh grid md:grid-cols-[240px_1fr] bg-paper">
      <aside className="bg-ink text-paper p-6 flex flex-col gap-8">
        <Link href="/admin" className="font-serif text-2xl">KensLab<span className="text-ember">.</span></Link>
        <nav className="flex flex-col gap-1 text-sm">
          {NAV.map((label) => (
            <span key={label} className="rounded-lg px-3 py-2 text-paper/45" title="Coming in Stage 7">{label}</span>
          ))}
        </nav>
        <div className="mt-auto text-xs text-paper/60">
          <p className="truncate">{email}</p>
          <form action={signOut}>
            <button className="mt-2 underline underline-offset-4 hover:text-ember">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="p-8 md:p-12">{children}</main>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-paper" />}>
      <Guard>{children}</Guard>
    </Suspense>
  );
}
