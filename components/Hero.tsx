"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { links } from "@/lib/links";

const SKILLS = {
  backend: ["Java 17 / 21", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "APIs REST"],
  data: ["PostgreSQL", "MySQL", "SQL", "Flyway"],
  delivery: ["JUnit 5", "Mockito", "Testcontainers", "WireMock", "Docker", "GitHub Actions", "CI/CD", "Maven"],
  front: ["TypeScript", "React", "Next.js", "Node.js", "Microfrontends"],
} as const;

function Letters({ word, start }: { word: string; start: number }) {
  return (
    <>
      {[...word].map((letter, i) => (
        <i key={i} style={{ animationDelay: `${start + i * 60}ms` }}>
          {letter}
        </i>
      ))}
    </>
  );
}

export function Hero() {
  const { lang, t } = useLanguage();
  const [word, setWord] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setLeaving(true);
      swap = setTimeout(() => {
        setWord((w) => w + 1);
        setLeaving(false);
      }, 450);
    }, 2400);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  const groups = [
    ...(Object.keys(SKILLS) as (keyof typeof SKILLS)[]).map((key) => [key, SKILLS[key]] as const),
    ["ai", t.hero.teamSkills] as const,
  ];

  return (
    <header className="hero">
      <canvas id="net" aria-hidden="true" />
      <div className="hc">
        <h1 aria-label="Nicolas Almeida">
          <Letters word="Nicolas" start={0} />
          <span className="l2">
            <Letters word="Almeida" start={480} />
          </span>
        </h1>
        <p className="exp">{t.hero.experienced}</p>
        <p className="rot">
          <span className={leaving ? "out" : ""}>{t.hero.rotating[word % t.hero.rotating.length]}</span>
        </p>
        <div className="stack-groups">
          {groups.map(([key, items]) => (
            <div className="stack-group" key={key}>
              <b>{t.hero.groups[key]}</b>
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>
        <a className="btn mag" href="#showcase">
          {t.hero.see} ↓
        </a>{" "}
        <a className="btn ghost mag" href="#path">
          {t.hero.path}
        </a>{" "}
        <a className="btn ghost mag" href={links.cv[lang]} download={`Nicolas_Almeida_CV_${lang.toUpperCase()}.pdf`}>
          {t.hero.downloadCv} ⤓
        </a>
      </div>
    </header>
  );
}
