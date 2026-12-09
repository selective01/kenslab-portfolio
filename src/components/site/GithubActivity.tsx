import type { Contributions } from "@/lib/github";
import { Reveal } from "./Reveal";

const LEVEL_CLASS = ["bg-ink/[0.07]", "bg-ember/30", "bg-ember/55", "bg-ember/80", "bg-ember"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function monthLabels(weeks: Contributions["weeks"]) {
  // Label a column when its first day starts a new month (skip the very first partial column).
  return weeks.map((week, i) => {
    const m = new Date(`${week[0].date}T00:00:00Z`).getUTCMonth();
    const prev = i ? new Date(`${weeks[i - 1][0].date}T00:00:00Z`).getUTCMonth() : -1;
    return i > 0 && i < weeks.length - 2 && m !== prev ? MONTHS[m] : "";
  });
}

export function GithubActivity({ username, data }: { username: string; data: Contributions | null }) {
  if (!username) return null;
  const profileUrl = `https://github.com/${username}`;
  const busiest = data ? Math.max(...data.weeks.flat().map((d) => d.count)) : 0;
  const activeDays = data ? data.weeks.flat().filter((d) => d.count > 0).length : 0;

  return (
    <section id="github" className="relative border-t border-line bg-paper px-5 py-20 md:px-10 md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
        <div>
          <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="mr-2 inline-block size-1.5 rounded-full bg-ember align-middle" />
            GitHub activity
          </p>
          <h2 className="display text-[clamp(2rem,min(4.5vw,8svh),3.75rem)] text-ink">
            Always shipping<span className="text-ember">.</span>
          </h2>
        </div>
        <a href={profileUrl} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm font-medium text-ink">
          <span className="border-b border-ink/30 pb-0.5 transition group-hover:border-ember group-hover:text-ember">github.com/{username}</span>
          <span className="text-ember transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </a>
      </div>

      {data ? (
        <Reveal className="flex flex-col gap-8 lg:flex-row-reverse lg:items-start lg:gap-14">
          <dl className="grid grid-cols-3 border-y border-line lg:w-56 lg:shrink-0 lg:grid-cols-1 lg:border-y-0 lg:border-l lg:pl-8">
            {[
              [data.total.toLocaleString("en-US"), "contributions this year"],
              [activeDays.toLocaleString("en-US"), "active days"],
              [busiest.toLocaleString("en-US"), "busiest day"],
            ].map(([value, label], i) => (
              <div key={label} className={`py-4 pr-4 lg:py-3 lg:pr-0 ${i ? "border-l border-line pl-4 lg:border-l-0 lg:border-t lg:pl-0" : "lg:pt-0"}`}>
                <dt className="sr-only">{label}</dt>
                <dd className="display text-2xl text-ember md:text-4xl">{value}</dd>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-ink-muted">{label}</dd>
              </div>
            ))}
          </dl>

          {/* dir=rtl starts the scroller at the newest week on small screens */}
          <div dir="rtl" className="min-w-0 flex-1 overflow-x-auto pb-2 lg:[direction:ltr] [scrollbar-width:thin]">
            <figure dir="ltr" className="min-w-[720px] max-w-[1040px] [@media(min-width:768px)_and_(max-height:760px)]:max-w-[880px]" aria-label={`${data.total} GitHub contributions in the last year`}>
              <div className="mb-2 grid grid-flow-col auto-cols-fr gap-[3px] text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                {monthLabels(data.weeks).map((label, i) => (
                  <span key={i} className="overflow-visible whitespace-nowrap">{label}</span>
                ))}
              </div>
              <div className="grid grid-flow-col auto-cols-fr gap-[3px]">
                {data.weeks.map((week, wi) => (
                  <div key={wi} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day) => (
                      <span
                        key={day.date}
                        title={`${day.count || "No"} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                        style={{ gridRowStart: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1 }}
                        className={`block aspect-square ${LEVEL_CLASS[day.level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 flex items-center justify-start gap-1.5 text-[11px] text-ink-muted">
                Less
                {LEVEL_CLASS.map((c) => <span key={c} className={`size-3 ${c}`} />)}
                More
              </figcaption>
            </figure>
          </div>
        </Reveal>
      ) : (
        <p className="max-w-lg border border-line p-6 text-ink/75">
          My contribution graph couldn&apos;t load right now.{" "}
          <a href={profileUrl} target="_blank" rel="noreferrer" className="text-ember underline underline-offset-4">See it on GitHub ↗</a>
        </p>
      )}
    </section>
  );
}
