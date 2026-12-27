"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { links } from "@/lib/links";

export function Contact() {
  const { t } = useLanguage();
  return (
    <footer className="end" id="contact">
      <h2>{t.contact.title}</h2>
      <nav className="cta">
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${links.email}`}>{t.contact.email}</a>
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={links.youtube} target="_blank" rel="noopener noreferrer">
          YouTube
        </a>
      </nav>
      <p className="cvs">
        {t.intro.cv}:{" "}
        <a href={links.cv.es} download="Nicolas_Almeida_CV_ES.pdf">
          {t.intro.cvEs}
        </a>
        <a href={links.cv.en} download="Nicolas_Almeida_CV_EN.pdf">
          {t.intro.cvEn}
        </a>
      </p>
    </footer>
  );
}
