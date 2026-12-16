"use client";

import { Activity } from "@/components/Activity";
import { Chat } from "@/components/Chat";
import { Stack } from "@/components/Stack";
import { Effects } from "@/components/Effects";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Showcase } from "@/components/Showcase";
import { Contact, Path, Team } from "@/components/Sections";
import type { ApiProject } from "@/lib/projects";
import type { Lang } from "@/components/LanguageProvider";
import type { Activity as GitHubActivity } from "@/lib/github";

type Props = { apiProjects: Record<Lang, ApiProject[] | null>; activity: GitHubActivity | null };

export function Site({ apiProjects, activity }: Props) {
  return (
    <>
      <div className="cur" aria-hidden="true" />
      <div className="bar" aria-hidden="true" />
      <div className="wrap">
        <Nav />
        <main>
          <Hero />
          <Showcase />
          <Projects apiProjects={apiProjects} />
          {activity && <Activity data={activity} />}
          <Stack />
          <Team />
          <Path />
          <Contact />
        </main>
      </div>
      <Chat />
      <Effects />
    </>
  );
}
