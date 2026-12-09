import "server-only";
import { cacheLife } from "next/cache";

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; weeks: ContributionDay[][] };

const LEVELS: Record<string, ContributionDay["level"]> = {
  NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4,
};

/** With a GITHUB_TOKEN we use the official GraphQL API (exact counts, includes private work if the token allows). */
async function fromGraphQL(username: string, token: string): Promise<Contributions | null> {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
  });
  if (!res.ok) return null;
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 })),
    ),
  };
}

/** Without a token, read the public contributions calendar GitHub renders on profiles. */
export function parseContributionsHtml(html: string): Contributions | null {
  const tips = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^([\d,]+) contribution/);
    tips.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }
  const days: ContributionDay[] = [];
  for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>|<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const tag = m[0];
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0) as ContributionDay["level"];
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    if (date) days.push({ date, level, count: id ? tips.get(id) ?? 0 : 0 });
  }
  if (!days.length) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));

  // Group into Sunday-first weeks, like GitHub.
  const weeks: ContributionDay[][] = [];
  for (const day of days) {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (!weeks.length || dow === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  const heading = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = heading ? Number(heading[1].replace(/,/g, "")) : days.reduce((s, d) => s + d.count, 0);
  return { total, weeks };
}

async function fromProfilePage(username: string): Promise<Contributions | null> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
    headers: { "User-Agent": "portfolio-site" },
  });
  if (!res.ok) return null;
  return parseContributionsHtml(await res.text());
}

/** Contribution calendar for the last year, refreshed every few hours. Null if GitHub can't be reached. */
export async function getContributions(username: string): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");
  if (!username) return null;
  try {
    const token = process.env.GITHUB_TOKEN;
    return (token && (await fromGraphQL(username, token))) || (await fromProfilePage(username));
  } catch (err) {
    console.error("[github] contributions:", err instanceof Error ? err.message : err);
    return null;
  }
}
