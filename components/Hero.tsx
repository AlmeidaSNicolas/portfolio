"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { links } from "@/lib/links";

export function Hero() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => i + 1), 2400);
    return () => clearInterval(timer);
  }, []);

  const thing = t.intro.things[index % t.intro.things.length];

  return (
    <header className="hello" id="top">
      <p className="kicker">{t.intro.kicker}</p>
      <h1>
        {t.intro.hello}
        <span className="dim">{t.intro.build}</span>
        <span className="thing" key={thing}>
          {thing}
        </span>
      </h1>
      <p className="lead">{t.intro.lead}</p>
      <div className="actions">
        <a className="btn mag" href="#contact">
          {t.intro.talk}
        </a>
        <a className="btn ghost mag" href="#showcase">
          {t.intro.see} ↓
        </a>
      </div>
      <pre className="term">
        {"$ whoami\nSoftware Engineer\nJava · Spring Boot · TypeScript\nLLM Integration · RAG\nAI-Assisted Development\n$ git push\n"}
        <em>{t.intro.pushed.map((line) => `→ ${line}`).join("\n")}</em>
      </pre>
      <div className="cvs">
        <span>{t.intro.cv}</span>
        <a href={links.cv.es} download="Nicolas_Almeida_CV_ES.pdf">
          ⤓ {t.intro.cvEs}
        </a>
        <a href={links.cv.en} download="Nicolas_Almeida_CV_EN.pdf">
          ⤓ {t.intro.cvEn}
        </a>
      </div>
    </header>
  );
}
