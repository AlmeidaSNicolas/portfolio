"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { useInView } from "@/components/useInView";
import { certificates } from "@/lib/certificates";

export function Certification() {
  const { t } = useLanguage();
  const [ref, seen] = useInView<HTMLElement>(0.4);

  return (
    <section id="cert" ref={ref}>
      <h2>{t.metro.certTitle}</h2>
      {certificates.map((cert) => (
        <div className={`cl ${seen ? "in" : ""}`} key={cert.url}>
          <i aria-hidden="true" />
          <div>
            <h3>{cert.title}</h3>
            <p>
              {cert.issuer} · {cert.date} · {t.metro.line}
            </p>
          </div>
          <a className="verify" href={cert.url} target="_blank" rel="noopener noreferrer">
            {t.metro.verify} →
          </a>
        </div>
      ))}
    </section>
  );
}
