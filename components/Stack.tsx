"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { certificates } from "@/lib/certificates";

const SKILLS = {
  backend: ["Java 17 / 21", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "APIs REST"],
  data: ["PostgreSQL", "MySQL", "SQL", "Flyway"],
  delivery: ["JUnit 5", "Mockito", "Testcontainers", "WireMock", "Docker", "GitHub Actions", "CI/CD", "Maven"],
  front: ["TypeScript", "React", "Next.js", "Node.js", "Microfrontends"],
} as const;

export function Stack() {
  const { t } = useLanguage();
  const groups = [
    ...(Object.keys(SKILLS) as (keyof typeof SKILLS)[]).map((key) => [key, SKILLS[key]] as const),
    ["ai", t.hero.teamSkills] as const,
  ];

  return (
    <section id="stack" className="work-with">
      <div>
        <h2>{t.stack.title}</h2>
        <dl>
          {groups.map(([key, items]) => (
            <div key={key}>
              <dt>{t.hero.groups[key]}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>{t.stack.certificates}</h2>
        <div className="certs">
          {certificates.map((cert) => {
            const body = (
              <>
                <span className="seal">✱</span>
                <strong>{cert.title}</strong>
                <small>{[cert.issuer, cert.year].filter(Boolean).join(" · ")}</small>
                {!cert.url && <em>{t.stack.pending}</em>}
              </>
            );
            return cert.url ? (
              <a className="cert" key={cert.title} href={cert.url} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div className="cert pending" key={cert.title}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
