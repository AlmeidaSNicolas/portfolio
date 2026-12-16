"use client";

import { Effects } from "@/components/Effects";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Showcase } from "@/components/Showcase";
import { Contact, Path, Team } from "@/components/Sections";
import type { ApiProject } from "@/lib/projects";
import type { Lang } from "@/components/LanguageProvider";

export function Site({ apiProjects }: { apiProjects: Record<Lang, ApiProject[] | null> }) {
  return (
    <>
      <div className="intro" aria-hidden="true">
        <div>
          nicolas<span>.dev</span>
        </div>
      </div>
      <div className="cur" aria-hidden="true" />
      <div className="bar" aria-hidden="true" />
      <div className="wrap">
        <Nav />
        <main>
          <Hero />
          <Showcase />
          <Projects apiProjects={apiProjects} />
          <Team />
          <Path />
          <Contact />
        </main>
      </div>
      <Effects />
    </>
  );
}
