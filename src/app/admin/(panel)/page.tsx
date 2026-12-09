import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminContext, countRows, listMessages } from "@/lib/admin/data";
import { SECTIONS } from "@/lib/admin/sections";

// Admin pages wait for the signed-in session and live data; there is no static shell to show first.
export const instant = false;

export default async function AdminHome() {
  const ctx = await adminContext();
  const [messages, counts] = await Promise.all([
    listMessages(ctx),
    Promise.all(SECTIONS.filter((s) => !s.single).map(async (s) => [s, await countRows(ctx, s)] as const)),
  ]);
  const unread = messages.filter((m) => !m.is_read);

  return (
    <div className="max-w-5xl">
      <PageHeader title="Welcome back" description="Everything on your portfolio is edited from here. Changes show on the live site as soon as you save." />

      <section className="mb-12">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
            New messages {unread.length > 0 && <span className="ml-1 bg-ember px-1.5 text-ink">{unread.length}</span>}
          </h2>
          <Link href="/admin/messages" className="text-xs text-ink-muted hover:text-ember">Open inbox →</Link>
        </div>
        {unread.length === 0 ? (
          <p className="border border-line px-5 py-6 text-sm text-ink-muted">You&apos;re all caught up.</p>
        ) : (
          <ul className="divide-y divide-line border border-line bg-white">
            {unread.slice(0, 3).map((m) => (
              <li key={m.id}>
                <Link href={`/admin/messages#m-${m.id}`} className="flex flex-col gap-1 px-5 py-4 transition hover:bg-paper-deep sm:flex-row sm:items-center sm:gap-6">
                  <span className="w-40 shrink-0 font-medium text-ink">{m.name}</span>
                  <span className="truncate text-sm text-ink-muted">{m.message}</span>
                  {m.project_type && <span className="shrink-0 border border-line px-2 py-0.5 text-[11px] text-ink-muted sm:ml-auto">{m.project_type}</span>}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">Your content</h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[...SECTIONS.filter((s) => s.single).map((s) => [s, null] as const), ...counts].map(([s, n]) => (
            <li key={s.key}>
              <Link href={`/admin/${s.key}`} className="group flex h-full flex-col gap-2 bg-paper p-5 transition hover:bg-white">
                <span className="flex items-baseline justify-between">
                  <span className="display text-lg text-ink transition group-hover:text-ember">{s.title}</span>
                  {n !== null && <span className="text-sm text-ink-muted">{n}</span>}
                </span>
                <span className="text-xs text-ink-muted">{s.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
