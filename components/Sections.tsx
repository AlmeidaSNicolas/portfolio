"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { links } from "@/lib/links";

export function Team() {
  const { t } = useLanguage();
  const [done, setDone] = useState(t.team.checks.length);
  const total = t.team.checks.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setDone((d) => (d >= total ? 0 : d + 1)), 900);
    return () => clearInterval(timer);
  }, [total]);

  return (
    <section>
      <h2>{t.team.title}</h2>
      <div className="bot reveal">
        <div className="who">
          <svg className="mascot" viewBox="0 0 220 220" role="img" aria-label={t.team.name}>
            <g className="body">
              <path
                d="M62 34H148Q158 34 163 43L200 101Q206 110 200 119L163 177Q158 186 148 186H62Q52 186 47 177L12 119Q6 110 12 101L47 43Q52 34 62 34Z"
                fill="#e0533d"
              />
              <g className="eyes">
                <rect x="105" y="68" width="14" height="34" rx="7" transform="rotate(-28 112 85)" fill="#1c0d0a" />
                <rect x="143" y="68" width="14" height="34" rx="7" transform="rotate(-28 150 85)" fill="#1c0d0a" />
              </g>
            </g>
            <circle className="dot" cx="186" cy="184" r="22" fill="#4ade80" stroke="var(--sf)" strokeWidth="9" />
          </svg>
          <div>
            <span className="live">{t.team.online}</span>
            <h3>{t.team.name}</h3>
            <p>{t.team.text}</p>
          </div>
        </div>
        <ul className="checks">
          {t.team.checks.map((check, i) => (
            <li key={check} className={i < done ? "ok" : ""}>
              {check}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const BRANCHES = [
  ["a3f9c1", "br"],
  ["7d20be", "side"],
  ["c48e05", "main"],
  ["1b6a72", "side"],
];

export function Path() {
  const { t } = useLanguage();
  return (
    <section id="path">
      <h2>{t.path.title}</h2>
      <ol className="xps">
        {t.path.items.map((item, i) => (
          <li className={`xp reveal ${BRANCHES[i][1]}`} key={BRANCHES[i][0]}>
            <code className="hash">{BRANCHES[i][0]}</code>
            <div>
              <time>{item.when}</time>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const { t } = useLanguage();
  return (
    <div className="end" id="contact">
      <h2>{t.contact.title}</h2>
      <a className="btn mag" href={links.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a className="btn ghost mag" href={`mailto:${links.email}`}>
        {t.contact.email}
      </a>
      <a className="btn ghost mag" href={links.github} target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
      <a className="btn ghost mag" href={links.youtube} target="_blank" rel="noopener noreferrer">
        YouTube
      </a>
    </div>
  );
}
