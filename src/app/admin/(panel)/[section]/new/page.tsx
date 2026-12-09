import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { RecordForm } from "@/components/admin/RecordForm";
import { adminContext } from "@/lib/admin/data";
import { getSection } from "@/lib/admin/sections";

// Admin pages wait for their data; there is no static shell to show first.
export const instant = false;

export default async function NewRecordPage({ params }: PageProps<"/admin/[section]/new">) {
  const { section: key } = await params;
  const section = getSection(key);
  if (!section || section.single) notFound();
  const ctx = await adminContext();

  return (
    <div>
      <PageHeader title={`New ${section.singular.toLowerCase()}`} back={{ href: `/admin/${section.key}`, label: section.title }} />
      <RecordForm sectionKey={section.key} id={null} values={{}} preview={ctx.preview} />
    </div>
  );
}
