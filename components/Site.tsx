"use client";

import { Activity } from "@/components/Activity";
import { Certification } from "@/components/Certification";
import { Chat } from "@/components/Chat";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Metro } from "@/components/Metro";
import { Nav } from "@/components/Nav";
import { Path } from "@/components/Path";
import { Stack } from "@/components/Stack";
import type { ApiProject } from "@/lib/projects";
import type { Lang } from "@/components/LanguageProvider";
import type { Activity as GitHubActivity } from "@/lib/github";

type Props = { apiProjects: Record<Lang, ApiProject[] | null>; activity: GitHubActivity | null };

export function Site({ apiProjects, activity }: Props) {
  return (
    <>
      <div className="wrap">
        <Nav />
        <main>
          <Hero />
          <Metro apiProjects={apiProjects} />
          <Certification />
          <Path />
          {activity && <Activity data={activity} />}
          <Stack />
        </main>
        <Contact />
      </div>
      <Chat />
    </>
  );
}
