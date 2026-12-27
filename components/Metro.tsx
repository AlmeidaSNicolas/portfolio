"use client";

import { useState, type KeyboardEvent } from "react";
import { useLanguage, type Lang } from "@/components/LanguageProvider";
import { certificates } from "@/lib/certificates";
import { links } from "@/lib/links";
import type { ApiProject } from "@/lib/projects";

type Key = "uni" | "sync" | "job" | "geo" | "acc" | "por" | "sle" | "cla" | "rev" | "cer";

type Station = { key: Key; x: number; y: number; dx?: number; dy: number; anchor: "start" | "middle"; href?: string; big?: boolean };

const STATIONS: Station[] = [
  { key: "uni", x: 70, y: 150, dy: -26, anchor: "start" },
  { key: "sync", x: 270, y: 150, dy: -26, anchor: "middle", href: links.syncRepo },
  { key: "job", x: 440, y: 150, dy: -26, anchor: "middle", href: links.jobHunterRepo },
  { key: "geo", x: 610, y: 150, dy: -26, anchor: "middle", href: links.botChannel },
  { key: "acc", x: 800, y: 290, dx: 22, dy: 32, anchor: "start", href: links.accessibilityRepo, big: true },
  { key: "por", x: 300, y: 430, dy: 40, anchor: "middle", href: links.portfolioRepo },
  { key: "sle", x: 560, y: 290, dy: -24, anchor: "middle", big: true },
  { key: "cla", x: 760, y: 430, dy: 40, anchor: "middle", href: links.claudinhoRepo },
  { key: "rev", x: 920, y: 430, dy: 40, anchor: "middle" },
  { key: "cer", x: 1010, y: 430, dy: -36, anchor: "middle", href: certificates[0].url, big: true },
];

const LINES = [
  { id: "j", path: "M70 150 H660 L800 290", seconds: 11 },
  { id: "t", path: "M120 430 H420 L560 290 H800", seconds: 9 },
  { id: "i", path: "M560 290 L700 430 H1010", seconds: 6 },
];

// Repositories that already have their own station, plus the ones kept off the page for now.
const HIDDEN_FROM_MORE = ["portfoliosync-api", "eventFlow-api", "hidrata", "claudinho-widget", "job-hunter-public", "BotTelegram"];

export function Metro({ apiProjects }: { apiProjects: Record<Lang, ApiProject[] | null> }) {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<Key>("sync");
  const m = t.metro;

  const fromApi = apiProjects[lang] ?? [];
  // The PortfolioSync station takes its stack from the API, which reads it from GitHub.
  const sync = fromApi.find((project) => project.repoName === "portfoliosync-api");
  const more = fromApi.filter((project) => !HIDDEN_FROM_MORE.includes(project.repoName));

  const station = STATIONS.find((s) => s.key === selected)!;
  const info = m.stations[selected];
  const stack = selected === "sync" && sync ? sync.stack.join(" · ") : info.stack;

  function onKey(event: KeyboardEvent, key: Key) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setSelected(key);
  }

  return (
    <section id="map" className="metro">
      <ul className="legend">
        {m.lines.map((line, i) => (
          <li key={line} className={LINES[i].id}>
            {line}
          </li>
        ))}
      </ul>
      <div className="scroll">
        <svg viewBox="0 95 1090 400" className="map" aria-label={m.label}>
          {LINES.map((line) => (
            <path key={line.id} className={`ln ${line.id}`} pathLength={1} d={line.path} />
          ))}
          <g className="trains" aria-hidden="true">
            {LINES.map((line) => (
              <rect key={line.id} x="-17" y="-7" width="34" height="14" rx="7">
                <animateMotion dur={`${line.seconds}s`} repeatCount="indefinite" rotate="auto" path={line.path} />
              </rect>
            ))}
          </g>
          {STATIONS.map(({ key, x, y, dx = 0, dy, anchor, big }) => (
            <g
              key={key}
              className={`st ${key === selected ? "on" : ""}`}
              role="button"
              tabIndex={0}
              aria-pressed={key === selected}
              aria-label={m.stations[key].name}
              onClick={() => setSelected(key)}
              onKeyDown={(e) => onKey(e, key)}
            >
              <circle className="hit" cx={x} cy={y} r="30" />
              {key === "cer" && <circle className="halo" cx={x} cy={y} r="22" />}
              <circle className="dot" cx={x} cy={y} r={big ? 15 : 11} />
              <text x={x + dx} y={y + dy} textAnchor={anchor}>
                {key === "cer" ? m.certStation : m.stations[key].name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="info" aria-live="polite">
        <div key={`${selected}-${lang}`}>
          <h2>{info.name}</h2>
          <p>{info.text}</p>
          <small>{stack}</small>
          {station.href && (
            <a href={station.href} target="_blank" rel="noopener noreferrer">
              {m.view} →
            </a>
          )}
        </div>
      </div>

      {more.length > 0 && (
        <p className="also">
          {m.also}:{" "}
          {more.map((project) => (
            <a key={project.repoName} href={project.htmlUrl} target="_blank" rel="noopener noreferrer" title={project.description}>
              {project.title}
            </a>
          ))}
        </p>
      )}
    </section>
  );
}
