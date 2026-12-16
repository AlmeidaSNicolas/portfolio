"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_USER, type Activity as Data } from "@/lib/github";

// On narrow screens the graph scrolls: start at the most recent weeks.
function toLatest(el: HTMLDivElement | null) {
  if (el) el.scrollLeft = el.scrollWidth;
}

export function Activity({ data }: { data: Data }) {
  const { lang, t } = useLanguage();
  const month = new Intl.DateTimeFormat(lang, { month: "short", timeZone: "UTC" });
  const offset = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array(offset).fill(null), ...data.days];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  return (
    <section id="github">
      <div className="head">
        <h2>{t.activity.title}</h2>
        <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
          @{GITHUB_USER} ↗
        </a>
      </div>
      <div className="numbers">
        {[data.total, data.activeDays, data.streak, data.best].map((value, i) => (
          <p key={t.activity.stats[i]}>
            <b>{value.toLocaleString(lang)}</b>
            {t.activity.stats[i]}
          </p>
        ))}
      </div>
      <div className="heat">
        <div className="weeks" ref={toLatest}>
          {weeks.map((week, i) => {
            const first = week.find((day) => day && day.date.endsWith("-01"));
            return (
              <div key={i}>
                <small>{first ? month.format(new Date(`${first.date}T00:00:00Z`)) : ""}</small>
                {week.map((day, j) =>
                  day ? <i key={j} data-l={day.level} title={`${day.date}: ${day.count}`} /> : <i key={j} className="void" />,
                )}
              </div>
            );
          })}
        </div>
        <footer>
          <span>{t.activity.note}</span>
          <span className="legend">
            {t.activity.less}
            {[0, 1, 2, 3, 4].map((level) => (
              <i key={level} data-l={level} />
            ))}
            {t.activity.more}
          </span>
        </footer>
      </div>
      <div className="repos">
        <header>
          <strong>{t.activity.recent}</strong>
          <span>
            {data.repoCount} {t.activity.count}
          </span>
        </header>
        {data.repos.map((repo) => (
          <a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer">
            <strong>{repo.name}</strong>
            <span>{repo.description}</span>
            <code>{repo.language}</code>
          </a>
        ))}
      </div>
    </section>
  );
}
