import { SITE_NAME } from "@/lib/site";

export type ProjectCaseStudy = {
  id: string;
  label: string;
  title: string | null;
  clientType: string | null;
  goal: string | null;
  delivered: [string | null, string | null, string | null];
  result: { metric: string | null; value: string | null };
  screenshots: { desktop: string | null; mobile: string | null };
  lighthouse: { performance: number | null; accessibility: number | null; bestPractices: number | null; seo: number | null } | null;
  techStack: string[] | null;
};

/** Edit these fields when screenshots and verified measurements are available; null means unfilled. */
export const workStory = {
  id: "mod12",
  label: "In-house project",
  title: "The MOD 12 website",
  clientType: "In-house · Web design & development",
  goal: "Bring MOD 12’s web design and development offering together in a clear, considered website.",
  delivered: ["Strategy: positioning, user journeys and content priorities.", "Design: typography, hierarchy and considered layouts.", "Development: layouts across screen sizes, with performance and search in the foundation."],
  result: { metric: null, value: null },
  screenshots: { desktop: null, mobile: null },
  lighthouse: { performance: null, accessibility: null, bestPractices: null, seo: null },
  techStack: null,
  what: "The site you are on now: our own web design and development site, made in-house.",
  processIntro: "It follows the same steps and principles we describe for client projects.",
  process: [
    { title: "Strategy & direction", text: "Positioning, user journeys and content priorities." },
    { title: "Design", text: "Thoughtful typography, clear hierarchy and considered layouts." },
    { title: "Development", text: "Built to work across screen sizes, with performance and search built into the foundation." },
  ],
} satisfies ProjectCaseStudy & { what: string; processIntro: string; process: { title: string; text: string }[] };

const clientSlot = (id: string): ProjectCaseStudy => ({
  id, label: "Client project · Placeholder", title: null, clientType: null, goal: null,
  delivered: [null, null, null], result: { metric: null, value: null },
  screenshots: { desktop: null, mobile: null }, lighthouse: null, techStack: null,
});

export const workProjects: ProjectCaseStudy[] = [workStory, clientSlot("client-02"), clientSlot("client-03")];
export function selectedProjects(projects: readonly ProjectCaseStudy[]) {
  return projects.slice(0, 3);
}

export const workSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: workStory.title,
  description: workStory.what,
  creator: { "@type": "Organization", name: SITE_NAME },
};
