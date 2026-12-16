// Public GitHub data, read on the server and cached for 1 hour. No token needed.
export const GITHUB_USER = "AlmeidaSNicolas";
const HIDDEN = ["portfoliosync-test-listing", "eventFlow-api", GITHUB_USER];

// A team repository, outside my user: the one I work on the most, so it goes first.
const PINNED: Repo = {
  name: "acessibilidade-no-bairro",
  description: "Back-end of a collaborative accessibility map (Spring Boot, team of 4)",
  language: "Java",
  url: "https://github.com/acessibilidade-no-bairro/acessibilidade-no-bairro/tree/main/backend",
};
const options = { next: { revalidate: 3600 } };

export type Day = { date: string; level: number; count: number };
export type Repo = { name: string; description: string | null; language: string | null; url: string };
export type Activity = {
  days: Day[];
  total: number;
  activeDays: number;
  streak: number;
  best: number;
  repos: Repo[];
  repoCount: number;
};

function parseDays(html: string): Day[] {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    counts.set(id, Number(/^([\d,]+) contribution/.exec(text)?.[1].replace(/,/g, "") ?? 0));
  }
  return [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
    .map(([cell]) => ({
      date: /data-date="([^"]+)"/.exec(cell)?.[1] ?? "",
      level: Number(/data-level="(\d)"/.exec(cell)?.[1] ?? 0),
      count: counts.get(/\sid="([^"]+)"/.exec(cell)?.[1] ?? "") ?? 0,
    }))
    .filter((day) => day.date)
    .sort((a, b) => a.date.localeCompare(b.date));
}

// Returns null when GitHub does not answer as expected: the section is then left out.
export async function getActivity(): Promise<Activity | null> {
  try {
    const [page, list] = await Promise.all([
      fetch(`https://github.com/users/${GITHUB_USER}/contributions`, options),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`, options),
    ]);
    if (!page.ok || !list.ok) return null;
    const days = parseDays(await page.text());
    if (days.length === 0) return null;

    let best = 0;
    let run = 0;
    for (const day of days) {
      run = day.count > 0 ? run + 1 : 0;
      best = Math.max(best, run);
    }
    // A day that is still empty today does not break the current streak.
    let i = days.length - 1;
    if (days[i].count === 0) i -= 1;
    let streak = 0;
    while (i >= 0 && days[i].count > 0) {
      streak += 1;
      i -= 1;
    }

    const all = (await list.json()) as {
      name: string;
      description: string | null;
      language: string | null;
      html_url: string;
      fork: boolean;
    }[];
    const own = all.filter((repo) => !repo.fork && !HIDDEN.includes(repo.name));

    return {
      days,
      total: days.reduce((sum, day) => sum + day.count, 0),
      activeDays: days.filter((day) => day.count > 0).length,
      streak,
      best,
      repoCount: all.filter((repo) => !repo.fork && !HIDDEN.includes(repo.name)).length,
      repos: [PINNED, ...own.slice(0, 4).map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        url: repo.html_url,
      }))],
    };
  } catch (error) {
    console.warn("GitHub activity unavailable", error);
    return null;
  }
}
