// Spanish is the source of truth: en.ts must match this shape (see Dictionary).
export const es = {
  nav: { projects: "Proyectos", path: "Trayectoria" },
  hero: {
    experienced: "Con experiencia en",
    rotating: ["Java 17 / 21 + Spring Boot", "APIs REST", "PostgreSQL + Flyway", "Docker y CI/CD", "integración de LLMs"],
    groups: { backend: "Backend", data: "Datos", delivery: "Calidad", front: "Front", ai: "IA y equipo" },
    teamSkills: ["Integración de LLMs", "Desarrollo asistido por IA", "Scrum", "Coordinación de equipo"],
    see: "Ver proyectos",
    path: "Trayectoria",
    downloadCv: "Descargar CV",
  },
  hidrata: {
    text: "Una app de iPhone que convierte beber agua en un juego: rachas, puntos, tienda y widgets.",
    chips: ["SwiftUI", "54 tests", "14 logros", "Probada en simulador"],
  },
  bot: {
    title: "El bot en datos",
    text: "Geopolítica News filtra, traduce y publica noticias en Telegram, solo.",
    stats: ["publicaciones", "medios", "filtros temáticos", "países vigilados"],
    pipeline: ["NewsAPI", "3 filtros", "sin duplicados", "DeepL", "Telegram"],
    note: "Publicaciones contadas en el canal el 16/12/2026.",
  },
  projects: {
    title: "Proyectos",
    code: "Ver código",
    more: "También en GitHub",
    accessibility: {
      tag: "Back-end",
      summary: "la API de un mapa colaborativo de accesibilidad:",
      strong: "validación, seguridad y errores",
      kind: "Mi rol",
      result: "Full stack (back y front). Gestiono 4 personas de distintos países.",
    },
    portfoliosync: {
      tag: "Webhooks",
      summary: "la API que",
      strong: "mantiene mi portfolio al día",
      kind: "En producción",
      result: "Cada push llega por webhook firmado.",
    },
    jobhunter: {
      tag: "Empleo",
      summary: "busca empleo por mí y",
      strong: "avisa solo de lo nuevo",
      kind: "En uso",
      result: "7 fuentes. No se postula por nadie.",
      stack: ["Java 21", "Sin frameworks", "Telegram"],
    },
    claudinho: {
      tag: "Claude Code",
      summary: "un chef en la barra del Mac que",
      strong: "muestra qué hace Claude Code",
      kind: "App de Mac",
      result: "Actividad y límite en vivo.",
    },
  },
  team: {
    title: "Mi equipo de IA",
    online: "En línea",
    name: "Revisor de PR",
    text: "Agente con Claude que me ayuda a revisar mis pull requests.",
    checks: ["lee el diff", "ejecuta los tests", "busca fallos de validación", "revisa errores y estados HTTP", "señala qué mejorar"],
  },
  path: {
    title: "Trayectoria",
    items: [
      { when: "10/2026 → hoy", title: "Proyectos backend", detail: "PortfolioSync y Acessibilidade no Bairro: APIs REST con tests y CI." },
      { when: "2025", title: "Automatización · UNIFAHE (freelance)", detail: "Automaticé la matrícula sobre sistemas legados: 80% menos de tiempo." },
      { when: "12/2024 → 06/2026", title: "Full Stack Developer · Slever AI", detail: "Backends TypeScript con LLM para asistentes en WhatsApp, microfrontends y pruebas de estrés." },
      { when: "hasta 12/2028", title: "Ingeniería de Software · Anhanguera", detail: "Grado en curso." },
    ],
  },
  contact: { title: "¿Hablamos?", email: "Email" },
  langLabel: "Idioma",
};

export type Dictionary = typeof es;
