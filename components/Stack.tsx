"use client";

import { useLanguage } from "@/components/LanguageProvider";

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
    <section id="stack">
      <h2>{t.stack.title}</h2>
      <dl>
        {groups.map(([key, items]) => (
          <div key={key}>
            <dt>{t.hero.groups[key]}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
