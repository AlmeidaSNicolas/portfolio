import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Globe } from "@/components/Globe";
import { Projects } from "@/components/Projects";
import { HowItWorks } from "@/components/HowItWorks";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { getProjects } from "@/lib/projects";

// getProjects() turns every failure (API asleep, timeout, 5xx) into null, so the
// page still renders, with the static cards only. Without this line that page
// is served for as long as the fetch revalidate window (1 hour). With it the
// route is regenerated at most once a minute, so a bad render heals on the next
// visits. A successful API response stays in the fetch data cache for 1 hour
// (REVALIDATE_SECONDS), so the API is not called more often when it is healthy.
export const revalidate = 60;

export default async function Home() {
  const [es, en] = await Promise.all([getProjects("es"), getProjects("en")]);

  return (
    <>
      <Globe />
      <div className="container">
        <Nav />
        <main>
          <Hero />
          <Projects apiProjects={{ es, en }} />
          <HowItWorks />
          <Experience />
          <Contact />
        </main>
      </div>
    </>
  );
}
