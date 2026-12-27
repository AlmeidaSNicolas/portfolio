"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Nav() {
  const { lang, t, setLang } = useLanguage();
  return (
    <nav className="top">
      <strong>~/stackdoalmeida</strong>
      <span role="group" aria-label={t.langLabel}>
        {(["es", "en"] as const).map((code) => (
          <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
            {code.toUpperCase()}
          </button>
        ))}
      </span>
    </nav>
  );
}
