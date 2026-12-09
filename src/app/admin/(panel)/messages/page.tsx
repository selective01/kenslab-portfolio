import { DeleteButton } from "@/components/admin/DeleteButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { deleteMessage, setMessageRead } from "@/app/admin/content-actions";
import { adminContext, listMessages } from "@/lib/admin/data";

// Admin pages wait for the signed-in session and live data; there is no static shell to show first.
export const instant = false;

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default async function MessagesPage() {
  const ctx = await adminContext();
  const messages = await listMessages(ctx);
  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="Messages"
        description={messages.length ? `${messages.length} message${messages.length === 1 ? "" : "s"}, ${unread} unread. Sent from the contact form on your site.` : "Messages from the contact form on your site land here."}
      />
      {messages.length === 0 ? (
        <p className="border border-dashed border-line px-6 py-14 text-center text-ink-muted">No messages yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {messages.map((m) => {
            const subject = encodeURIComponent(`Re: your message on KensLab${m.project_type ? ` (${m.project_type})` : ""}`);
            return (
              <li key={m.id} id={`m-${m.id}`} className={`border bg-white ${m.is_read ? "border-line" : "border-ember"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
                  <div>
                    <p className="flex items-center gap-2 font-medium text-ink">
                      {!m.is_read && <span className="size-2 rounded-full bg-ember" aria-label="Unread" />}
                      {m.name}
                    </p>
                    <a href={`mailto:${m.email}`} className="text-sm text-ink-muted hover:text-ember">{m.email}</a>
                  </div>
                  <time dateTime={m.created_at} className="text-xs text-ink-muted">{fmt.format(new Date(m.created_at))}</time>
                </div>
                <div className="px-5 py-4">
                  {(m.project_type || m.budget) && (
                    <p className="mb-3 flex flex-wrap gap-2 text-[11px]">
                      {m.project_type && <span className="border border-line px-2 py-0.5 text-ink">{m.project_type}</span>}
                      {m.budget && <span className="border border-line px-2 py-0.5 text-ink">Budget: {m.budget}</span>}
                    </p>
                  )}
                  <p className="whitespace-pre-line text-[15px] leading-relaxed text-ink/85">{m.message}</p>
                </div>
                <div className="flex flex-wrap items-center gap-5 border-t border-line px-5 py-3">
                  <a href={`mailto:${m.email}?subject=${subject}`} className="bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-paper hover:bg-ember hover:text-ink">
                    Reply by email
                  </a>
                  <form action={setMessageRead.bind(null, m.id, !m.is_read)}>
                    <button disabled={ctx.preview} className="text-xs text-ink-muted underline-offset-4 hover:text-ink hover:underline disabled:opacity-50">
                      Mark as {m.is_read ? "unread" : "read"}
                    </button>
                  </form>
                  {!ctx.preview && <DeleteButton action={deleteMessage.bind(null, m.id)} />}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
