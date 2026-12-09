import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { RecordForm } from "@/components/admin/RecordForm";
import { deleteRecord } from "@/app/admin/content-actions";
import { adminContext, getRow } from "@/lib/admin/data";
import { getSection } from "@/lib/admin/sections";

// Admin pages wait for their data; there is no static shell to show first.
export const instant = false;

export default async function EditRecordPage({ params }: PageProps<"/admin/[section]/[id]">) {
  const { section: key, id } = await params;
  const section = getSection(key);
  if (!section || section.single) notFound();
  const ctx = await adminContext();
  const row = await getRow(ctx, section, id);
  if (!row) notFound();

  const title = String(row[section.titleField] ?? section.singular);
  const viewHref =
    section.key === "projects" ? `/projects/${row.slug}` : section.key === "experience" ? "/#experience" : null;

  return (
    <div>
      <PageHeader
        title={title}
        back={{ href: `/admin/${section.key}`, label: section.title }}
        action={
          <div className="flex items-center gap-5">
            {viewHref && <a href={viewHref} target="_blank" rel="noreferrer" className="text-xs text-ink-muted hover:text-ember">View on site ↗</a>}
            {!ctx.preview && <DeleteButton action={deleteRecord.bind(null, section.key, id)} label={`Delete ${section.singular.toLowerCase()}`} />}
          </div>
        }
      />
      <RecordForm sectionKey={section.key} id={id} values={row} preview={ctx.preview} />
    </div>
  );
}
