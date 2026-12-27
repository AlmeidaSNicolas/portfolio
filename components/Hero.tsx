"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();
  return (
    <header className="hello" id="top">
      <h1>
        Nicolas
        <br />
        Almeida
      </h1>
      <p>
        <b>{t.intro.kicker}.</b>
        <br />
        {t.intro.lead}
      </p>
    </header>
  );
}
