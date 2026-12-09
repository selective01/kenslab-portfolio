import Link from "next/link";

export function PageHeader({ title, description, back, action }: {
  title: string; description?: string; back?: { href: string; label: string }; action?: React.ReactNode;
}) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
      <div>
        {back && (
          <Link href={back.href} className="mb-3 inline-block text-[11px] uppercase tracking-[0.16em] text-ink-muted hover:text-ember">
            ← {back.label}
          </Link>
        )}
        <h1 className="display text-3xl text-ink md:text-4xl">{title}<span className="text-ember">.</span></h1>
        {description && <p className="mt-3 max-w-xl text-sm text-ink-muted">{description}</p>}
      </div>
      {action}
    </header>
  );
}

export const primaryLink =
  "inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-paper transition hover:bg-ember hover:text-ink";
