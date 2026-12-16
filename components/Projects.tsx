"use client";

import type { CSSProperties, ReactNode } from "react";
import { Claudinho } from "@/components/Claudinho";
import { useLanguage, type Lang } from "@/components/LanguageProvider";
import { links } from "@/lib/links";
import type { ApiProject } from "@/lib/projects";

// Repositories that already have their own card, plus the ones kept off the page for now.
const HIDDEN_FROM_MORE = ["portfoliosync-api", "eventFlow-api", "hidrata", "claudinho-widget", "job-hunter-public", "BotTelegram"];

type CardProps = {
  className?: string;
  name: string;
  logo: string;
  colors: [string, string];
  copy: { tag: string; summary: string; strong: string; kind: string; result: string };
  stack: readonly string[];
  href: string;
  children: ReactNode;
};

function Card({ className = "", name, logo, colors, copy, stack, href, children }: CardProps) {
  const { t } = useLanguage();
  return (
    <article className={`pc reveal ${className}`} style={{ "--c1": colors[0], "--c2": colors[1] } as CSSProperties}>
      <div className="stage">
        <div className="aur" aria-hidden="true" />
        <div className="tick" aria-hidden="true">
          <div>{`✦ ${copy.tag} `.repeat(14)}</div>
        </div>
        <span className="logo">
          {logo} {name}
        </span>
        <div className="mock">{children}</div>
        <div className="res">
          <small>{copy.kind}</small>
          <p>{copy.result}</p>
        </div>
      </div>
      <div className="info">
        <div>
          <h3>
            <b>{name}</b>: {copy.summary} <b>{copy.strong}</b>
          </h3>
          <ul>
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <a className="go mag" href={href} target="_blank" rel="noopener noreferrer">
          {t.projects.code} ↗
        </a>
      </div>
    </article>
  );
}

function Devices({ screen, alt, phone }: { screen: ReactNode; alt: string; phone: ReactNode }) {
  return (
    <>
      <div className="lap" aria-label={alt}>
        <div className="lid">{screen}</div>
        <div className="base" />
      </div>
      <div className="mob">{phone}</div>
    </>
  );
}

const FLOW = [
  ["POST /api/places", ""],
  ["Security", "401 · 403"],
  ["@Valid", "400"],
  ["Service", "author"],
  ["PostgreSQL", "201"],
];

// Trimmed from PlaceController and PlaceService in the project repository.
const CODE = [
  [
    "PlaceController.java",
    `@PostMapping
@ResponseStatus(HttpStatus.CREATED)
public PlaceResponse create(
    @RequestBody @Valid CreatePlaceRequest request,
    Authentication authentication) {
  return placeService.create(
      request, authentication.getName());
}`,
  ],
  [
    "PlaceService.java",
    `@Transactional
public PlaceResponse create(CreatePlaceRequest request,
                            String email) {
  AppUser author = userRepository
      .findByEmail(email).orElseThrow();
  Place place = new Place(request.name(),
      request.category(), request.latitude(),
      request.longitude(), author);
  return PlaceResponse.from(repository.save(place));
}`,
  ],
];

function highlight(source: string) {
  return source.split(/(@\w+|\b(?:public|return)\b)/).map((part, i) => {
    if (part.startsWith("@")) return <em key={i}>{part}</em>;
    if (part === "public" || part === "return") return <i key={i}>{part}</i>;
    return part;
  });
}

export function Projects({ apiProjects }: { apiProjects: Record<Lang, ApiProject[] | null> }) {
  const { lang, t } = useLanguage();
  const p = t.projects;
  const fromApi = apiProjects[lang] ?? [];
  // The PortfolioSync card takes its stack from the API, which reads it from GitHub.
  const sync = fromApi.find((project) => project.repoName === "portfoliosync-api");
  const more = fromApi.filter((project) => !HIDDEN_FROM_MORE.includes(project.repoName));

  return (
    <section id="work">
      <h2>{p.title}</h2>
      <div className="pcs">
        <Card
          className="wide back"
          name="Acessibilidade no Bairro"
          logo="♿"
          colors={["#4f7cff", "#0b1e5b"]}
          copy={p.accessibility}
          stack={["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "React", "TypeScript"]}
          href={links.accessibilityRepo}
        >
          {CODE.map(([file, source]) => (
            <div className="ed" key={file}>
              <header>● ● ● {file}</header>
              <pre>{highlight(source)}</pre>
            </div>
          ))}
          <ol className="flow">
            {FLOW.map(([step, note], i) => (
              <li key={step} style={{ animationDelay: `${i * 0.7}s` }}>
                {step}
                <small>{note}</small>
              </li>
            ))}
          </ol>
        </Card>

        <Card
          name="PortfolioSync"
          logo="⟳"
          colors={["#38bdf8", "#1f49d6"]}
          copy={p.portfoliosync}
          stack={sync?.stack ?? ["Java 21", "Spring Boot 4", "PostgreSQL", "Flyway", "Docker"]}
          href={sync?.htmlUrl ?? links.syncRepo}
        >
          <Devices
            alt="Swagger UI"
            screen={<img src="/img/swagger.jpg" alt="Swagger UI" loading="lazy" />}
            phone={<img src="/img/m-port.jpg" alt="Portfolio" loading="lazy" />}
          />
        </Card>

        <Card
          name="Job Hunter"
          logo="◎"
          colors={["#22d3ee", "#4338ca"]}
          copy={p.jobhunter}
          stack={p.jobhunter.stack}
          href={links.jobHunterRepo}
        >
          {/* Illustration with made-up companies: no real job data. */}
          <Devices
            alt="job-hunter"
            screen={
              <div className="tm" aria-hidden="true">
                {["$ ./run.sh buscar", "Remotive … ok", "Adzuna … ok", "Tecnoempleo … ok", "filtro: Java · junior/mid", "repetidas: fuera"].map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="ok">✓ 3 nuevas → Telegram</p>
              </div>
            }
            phone={
              <div className="jh" aria-hidden="true">
                <header>job-hunter</header>
                <p className="me">bom dia</p>
                <p>☀️ 3 vagas em aberto</p>
                {[
                  ["Junior Java Developer", "Acme · remoto"],
                  ["Backend Java", "Globex · híbrido"],
                  ["Java + Spring", "Initech · remoto"],
                ].map(([job, company]) => (
                  <p key={company}>
                    <b>{job}</b>
                    <br />
                    {company}
                  </p>
                ))}
              </div>
            }
          />
        </Card>

        <article className="pc wide mac reveal">
          <div className="stage">
            <Claudinho />
          </div>
          <div className="info">
            <div>
              <h3>
                <b>Claudinho</b>: {p.claudinho.summary} <b>{p.claudinho.strong}</b>
              </h3>
              <ul>
                <li>Swift</li>
                <li>macOS</li>
              </ul>
            </div>
            <a className="go mag" href={links.claudinhoRepo} target="_blank" rel="noopener noreferrer">
              {t.projects.code} ↗
            </a>
          </div>
        </article>
      </div>

      {more.length > 0 && (
        <>
          <h3 className="more">{p.more}</h3>
          <div className="grid more">
            {more.map((project) => (
              <a className="card" key={project.repoName} href={project.htmlUrl} target="_blank" rel="noopener noreferrer">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <code>{project.stack.join(" · ")}</code>
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
