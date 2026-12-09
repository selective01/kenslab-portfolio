import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader, primaryLink } from "@/components/admin/PageHeader";
import { RecordForm } from "@/components/admin/RecordForm";
import { deleteRecord, moveRecord, togglePublished } from "@/app/admin/content-actions";
import { adminContext, getRow, listRows } from "@/lib/admin/data";
import { getSection } from "@/lib/admin/sections";

function thumb(v: unknown) {
  if (Array.isArray(v)) return (v[0] as string) ?? null;
  return typeof v === "string" && v ? v : null;
}

// Admin pages wait for their data; there is no static shell to show first.
export const instant = false;

export default async function SectionPage({ params, searchParams }: PageProps<"/admin/[section]">) {
  const { section: key } = await params;
  const section = getSection(key);
  if (!section) notFound();
  const ctx = await adminContext();

  if (section.single) {
    const row = (await getRow(ctx, section, "1")) ?? {};
    return (
      <div>
        <PageHeader title={section.title} description={section.description} />
        <RecordForm sectionKey={section.key} id="1" values={row} preview={ctx.preview} />
      </div>
    );
  }

  const [rows, { saved }] = await Promise.all([listRows(ctx, section), searchParams]);
  const disabled = ctx.preview;

  return (
    <div className="max-w-5xl">
      <PageHeader
        title={section.title}
        description={section.description}
        action={<Link href={`/admin/${section.key}/new`} className={primaryLink}>+ Add {section.singular.toLowerCase()}</Link>}
      />
      {saved && <p role="status" className="mb-6 border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Saved. The site is updated.</p>}

      {rows.length === 0 ? (
        <div className="border border-dashed border-line px-6 py-14 text-center">
          <p className="text-ink-muted">Nothing here yet.</p>
          <Link href={`/admin/${section.key}/new`} className="mt-3 inline-block text-sm text-ember underline underline-offset-4">Add your first {section.singular.toLowerCase()}</Link>
        </div>
      ) : (
        <ol className="divide-y divide-line border border-line bg-white">
          {rows.map((row, i) => {
            const id = String(row.id);
            const img = section.imageField ? thumb(row[section.imageField]) : null;
            const published = section.publishedField ? Boolean(row[section.publishedField]) : true;
            return (
              <li key={id} className="flex flex-wrap items-center gap-4 px-4 py-3 sm:flex-nowrap">
                {section.orderable && (
                  <div className="flex flex-col">
                    {(["up", "down"] as const).map((dir) => (
                      <form key={dir} action={moveRecord.bind(null, section.key, id, dir)}>
                        <button
                          aria-label={`Move ${dir}`}
                          disabled={disabled || (dir === "up" ? i === 0 : i === rows.length - 1)}
                          className="px-1.5 text-xs leading-5 text-ink-muted hover:text-ember disabled:opacity-25"
                        >
                          {dir === "up" ? "▲" : "▼"}
                        </button>
                      </form>
                    ))}
                  </div>
                )}
                {section.imageField && (
                  <div className="size-12 shrink-0 overflow-hidden border border-line bg-paper-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {img && <img src={img} alt="" className="size-full object-cover" />}
                  </div>
                )}
                <Link href={`/admin/${section.key}/${id}`} className="group min-w-0 flex-1">
                  <p className="truncate font-medium text-ink group-hover:text-ember">{String(row[section.titleField] ?? "Untitled")}</p>
                  {section.subtitleField && row[section.subtitleField] != null && (
                    <p className="truncate text-xs text-ink-muted">{String(row[section.subtitleField])}</p>
                  )}
                </Link>
                {"featured" in row && row.featured === true && (
                  <span className="border border-ember px-2 py-0.5 text-[11px] text-ember-deep">Featured</span>
                )}
                {section.publishedField && (
                  <form action={togglePublished.bind(null, section.key, id, !published)}>
                    <button
                      disabled={disabled}
                      title={published ? "Click to hide from the site" : "Click to publish"}
                      className={`px-2 py-0.5 text-[11px] ${published ? "bg-emerald-100 text-emerald-800" : "bg-paper-deep text-ink-muted"}`}
                    >
                      {published ? "Live" : "Hidden"}
                    </button>
                  </form>
                )}
                <Link href={`/admin/${section.key}/${id}`} className="text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:text-ember">Edit</Link>
                {!disabled && <DeleteButton action={deleteRecord.bind(null, section.key, id)} />}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
