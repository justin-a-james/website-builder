import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { selectedProjects, caseStudies, type CaseStudy } from "@/lib/work";
import { Arrow } from "./brand";
import { ProjectMockup } from "./project-mockups";
import { pillClass, pillTone } from "./styles";

function DeviceFrame({ project, device }: { project: CaseStudy; device: "desktop" | "mobile" }) {
  const mobile = device === "mobile";
  const kind = project.kind === "concept" ? "concept design mockup" : "page design";
  return (
    <figure className={`min-w-0 overflow-hidden border border-ink/20 bg-cream shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--ink)_55%,transparent)] ${mobile ? "self-end rounded-xl" : "self-start rounded-lg"}`}>
      <div aria-hidden="true" className="flex h-5 items-center gap-1 border-b border-ink/15 bg-paper px-2 sm:h-7">
        {mobile ? <span className="mx-auto h-1 w-6 rounded-full bg-ink/30" /> : <><span className="size-1.5 rounded-full bg-brand" /><span className="size-1.5 rounded-full bg-ink/25" /><span className="size-1.5 rounded-full bg-ink/25" /><span className="ml-2 h-2 flex-1 rounded-sm bg-ink/10" /></>}
      </div>
      <div className={`relative ${mobile ? "aspect-[9/19]" : "aspect-[16/10]"}`}>
        <ProjectMockup slug={project.slug} device={device} label={`${project.title}: ${device} ${kind}`} />
      </div>
    </figure>
  );
}

/** The desktop and mobile mockups side by side; shared by the Work list, each story page and the homepage slider. */
const screenColumns = "grid-cols-[minmax(0,1fr)_minmax(0,0.26fr)]";
export function ProjectScreens({ project, className = "", columns = screenColumns }: { project: CaseStudy; className?: string; columns?: string }) {
  return (
    <div className={`relative grid ${columns} items-center gap-3 bg-stone p-5 sm:gap-5 sm:p-8 lg:p-10 ${className}`}>
      <DeviceFrame project={project} device="desktop" />
      <DeviceFrame project={project} device="mobile" />
    </div>
  );
}

export function ProjectLabel({ project, className = "" }: { project: CaseStudy; className?: string }) {
  return <p className={`text-xs font-bold uppercase tracking-[0.16em] text-brand-text ${className}`}>{project.label}{project.kind === "concept" && <span className="font-semibold text-ink/80"> · Not a client project</span>}</p>;
}

/** The Work page list: one wide card per project, alternating sides, each linking to its own story. */
export function WorkProjects() {
  return (
    <ul className="grid gap-8 lg:gap-12">
      {selectedProjects(caseStudies).map((project, index) => (
        <li key={project.slug}>
          <article className="grid min-w-0 overflow-hidden rounded-lg border border-ink/15 bg-cream text-ink lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <ProjectScreens project={project} className={`content-center ${index % 2 ? "lg:order-2" : ""}`} />
            <div className="flex flex-col items-start p-6 sm:p-8 lg:p-10">
              <ProjectLabel project={project} className="mb-4" />
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] lg:text-4xl">{project.title}</h2>
              <p className="mt-2 text-sm font-semibold text-ink/80">{project.sector}</p>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-ink/80">{project.summary}</p>
              <div className="mt-auto pt-8">
                <Button asChild variant="site" size="site" className={`${pillClass} ${pillTone.ink}`}>
                  <Link to="/work/$slug" params={{ slug: project.slug }}>Read the story<span className="sr-only">: {project.title}</span> <Arrow /></Link>
                </Button>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
