"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Nav() {
  const { lang, t, setLang } = useLanguage();
  const items = [
    ["#top", t.nav.home],
    ["#showcase", t.nav.projects],
    ["#github", t.nav.github],
    ["#path", t.nav.path],
    ["#contact", t.nav.contact],
  ];
  return (
    <nav className="pill">
      <strong className="brand">~/stackdoalmeida</strong>
      <div>
        {items.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </div>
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
