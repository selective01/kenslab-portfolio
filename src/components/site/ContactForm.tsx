"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sendMessage, type ContactState } from "@/app/(site)/actions";

const TOPICS = ["Website", "Web app / SaaS", "E-commerce", "Full-time role", "Something else"];
const BUDGETS = ["Under $500", "$500 – $1.5k", "$1.5k – $5k", "$5k+", "Not sure yet"];

const label = "text-[11px] uppercase tracking-[0.16em] text-ash";
const input =
  "w-full border-b border-paper/20 bg-transparent py-2.5 text-paper placeholder:text-paper/30 outline-none transition focus:border-ember";

function Choices({ name, options, current }: { name: string; options: string[]; current?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className="cursor-pointer">
          <input type="radio" name={name} value={o} defaultChecked={current === o} className="peer sr-only" />
          <span className="block border border-paper/20 px-3 py-1.5 text-xs text-paper/80 transition hover:border-paper/50 peer-checked:border-ember peer-checked:bg-ember peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ember">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  const f = state.fields ?? {};

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "sent" ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[320px] flex-col justify-center border border-paper/15 p-8"
          role="status"
        >
          <span className="display text-4xl text-ember md:text-5xl">Sent.</span>
          <p className="mt-4 max-w-sm text-paper/75">Thanks for reaching out. I read every message and usually reply within a day.</p>
        </motion.div>
      ) : (
        <motion.form key="form" action={action} exit={{ opacity: 0, y: -12 }} className="flex flex-col gap-7" noValidate>
          <div className="grid gap-7 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className={label}>Your name</span>
              <input name="name" required autoComplete="name" defaultValue={f.name} placeholder="Jane Doe" className={input} />
            </label>
            <label className="flex flex-col gap-1">
              <span className={label}>Email</span>
              <input name="email" type="email" required autoComplete="email" defaultValue={f.email} placeholder="jane@company.com" className={input} />
            </label>
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className={`${label} mb-3`}>What&apos;s it about?</legend>
            <Choices name="project_type" options={TOPICS} current={f.project_type} />
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className={`${label} mb-3`}>Budget <span className="normal-case tracking-normal text-paper/40">(optional)</span></legend>
            <Choices name="budget" options={BUDGETS} current={f.budget} />
          </fieldset>

          <label className="flex flex-col gap-1">
            <span className={label}>Message</span>
            <textarea name="message" required rows={3} defaultValue={f.message} placeholder="Tell me a little about what you need…" className={`${input} resize-none`} />
          </label>

          {/* Honeypot for bots */}
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          {state.status === "error" && (
            <p role="alert" className="text-sm text-ember">
              {state.message}{" "}
              {state.message?.includes("email me") && <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="group inline-flex w-fit items-center gap-3 bg-ember px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-paper disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send message"}
            <span className="transition group-hover:translate-x-1">→</span>
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
