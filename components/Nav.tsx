"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Nav() {
  const { lang, t, setLang } = useLanguage();
  return (
    <nav>
      <strong>
        nicolas<span className="accent">.dev</span>
      </strong>
      <div className="links">
        <a href="#showcase">{t.nav.projects}</a>
        <a href="#path">{t.nav.path}</a>
        <span role="group" aria-label={t.langLabel}>
          {(["es", "en"] as const).map((code) => (
            <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </span>
      </div>
    </nav>
  );
}
