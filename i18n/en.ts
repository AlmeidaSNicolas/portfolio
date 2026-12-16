import type { Dictionary } from "./es";

export const en: Dictionary = {
  nav: { projects: "Work", path: "Path" },
  hero: {
    experienced: "Experienced in",
    rotating: ["Java 17 / 21 + Spring Boot", "REST APIs", "PostgreSQL + Flyway", "Docker and CI/CD", "LLM integration"],
    groups: { backend: "Backend", data: "Data", delivery: "Quality", front: "Front", ai: "AI and team" },
    teamSkills: ["LLM integration", "AI-assisted development", "Scrum", "Team lead"],
    see: "See my work",
    path: "Path",
    downloadCv: "Download CV",
  },
  hidrata: {
    text: "An iPhone app that turns drinking water into a game: streaks, points, a shop and widgets.",
    chips: ["SwiftUI", "54 tests", "14 achievements", "Tested on simulator"],
  },
  bot: {
    title: "The bot in numbers",
    text: "Geopolítica News filters, translates and posts news to Telegram on its own.",
    stats: ["posts", "outlets", "topic filters", "countries watched"],
    pipeline: ["NewsAPI", "3 filters", "dedup", "DeepL", "Telegram"],
    note: "Posts counted on the channel on 16 Dec 2026.",
  },
  projects: {
    title: "Work",
    code: "View code",
    more: "Also on GitHub",
    accessibility: {
      tag: "Back-end",
      summary: "the API behind a collaborative accessibility map:",
      strong: "validation, security and errors",
      kind: "My role",
      result: "Full stack (back and front). I lead 4 people from different countries.",
    },
    portfoliosync: {
      tag: "Webhooks",
      summary: "the API that",
      strong: "keeps my portfolio up to date",
      kind: "Live",
      result: "Each push arrives through a signed webhook.",
    },
    jobhunter: {
      tag: "Jobs",
      summary: "looks for jobs and",
      strong: "only reports what is new",
      kind: "In use",
      result: "7 sources. It never applies for you.",
      stack: ["Java 21", "No frameworks", "Telegram"],
    },
    claudinho: {
      tag: "Claude Code",
      summary: "a chef in the Mac menu bar that",
      strong: "shows what Claude Code is doing",
      kind: "Mac app",
      result: "Live activity and usage.",
    },
  },
  team: {
    title: "My AI team",
    online: "Online",
    name: "PR Reviewer",
    text: "A Claude-based agent that helps me review my pull requests.",
    checks: ["reads the diff", "runs the tests", "looks for validation gaps", "checks errors and HTTP statuses", "points out what to improve"],
  },
  path: {
    title: "Path",
    items: [
      { when: "10/2026 → now", title: "Backend projects", detail: "PortfolioSync and Acessibilidade no Bairro: REST APIs with tests and CI." },
      { when: "2025", title: "Automation · UNIFAHE (freelance)", detail: "Automated enrollment on top of legacy systems: 80% less time." },
      { when: "12/2024 → 06/2026", title: "Full Stack Developer · Slever AI", detail: "TypeScript backends with LLMs for WhatsApp assistants, microfrontends and stress tests." },
      { when: "until 12/2028", title: "Software Engineering · Anhanguera", detail: "Degree in progress." },
    ],
  },
  contact: { title: "Let's talk?", email: "Email" },
  langLabel: "Language",
};
