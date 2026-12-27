"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { useInView } from "@/components/useInView";

// The career timeline, drawn as a station departure board.
export function Path() {
  const { t } = useLanguage();
  const [ref, seen] = useInView<HTMLOListElement>();

  return (
    <section id="path">
      <h2>{t.path.title}</h2>
      <ol className={`board ${seen ? "in" : ""}`} ref={ref}>
        {t.path.items.map((item, i) => (
          <li key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
            <time>{item.when}</time>
            <p>
              <b>{item.title}</b>
              <span>{item.detail}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
