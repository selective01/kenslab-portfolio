import { cacheLife } from "next/cache";
import { BackToTop } from "./BackToTop";
import { ContactForm } from "./ContactForm";

type Props = {
  heading: string;
  email: string;
  location: string;
  availability: string;
  isAvailable: boolean;
  brand: string;
  fullName: string;
  socials: { label: string; url: string }[];
};

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function ContactSection({ heading, email, location, availability, isAvailable, brand, fullName, socials }: Props) {
  const year = await currentYear();
  const words = heading.trim().split(/\s+/);
  const last = words.pop();

  return (
    <footer id="contact" className="relative overflow-hidden bg-ink px-5 pt-20 pb-8 text-paper md:px-10 md:pt-28">
      <p className="mb-6 text-[11px] uppercase tracking-[0.18em] text-ash">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
        Contact
      </p>
      <h2 className="display text-[clamp(2.6rem,min(9.5vw,17svh),10rem)] leading-[0.88]">
        {words.join(" ")} <span className="text-ember">{last}</span>
      </h2>

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        <div className="flex flex-col gap-10">
          <p className="max-w-sm text-lg text-paper/75">
            Have a product to build, a site to rescue, or a role to fill? Tell me about it.
          </p>
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-ash">Email</p>
            <a href={`mailto:${email}`} className="break-all text-xl text-paper underline decoration-paper/25 underline-offset-8 transition hover:text-ember hover:decoration-ember md:text-2xl">
              {email}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-ash">Status</p>
              <p className="flex items-center gap-2 text-sm text-paper/85">
                <span className={`size-2 rounded-full ${isAvailable ? "bg-emerald-400" : "bg-ash"}`} />
                {availability}
              </p>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-ash">Based in</p>
              <p className="text-sm text-paper/85">{location}</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="group text-sm text-paper/85 transition hover:text-ember">
                  {s.label} <span className="text-ember">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm email={email} />
      </div>

      <div className="mt-20 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-ash sm:flex-row sm:items-center sm:justify-between md:mt-28">
        <p>© {year} {brand}. Designed and built by {fullName}.</p>
        <BackToTop />
      </div>
      <span aria-hidden className="display pointer-events-none absolute -bottom-[2.5vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[22vw] leading-none text-paper/[0.03]">
        {brand}
      </span>
    </footer>
  );
}
