import { Monitor, Smartphone } from "lucide-react";
import { selectedProjects, workProjects, type ProjectCaseStudy } from "@/lib/work";

function ScreenshotSlot({ project, device }: { project: ProjectCaseStudy; device: "desktop" | "mobile" }) {
  const src = project.screenshots[device];
  const mobile = device === "mobile";
  const Icon = mobile ? Smartphone : Monitor;
  return (
    <figure className={`min-w-0 overflow-hidden rounded-lg border border-ink/20 bg-cream ${mobile ? "self-end" : "self-start"}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1 border-b border-ink/15 bg-paper px-2 sm:h-8">
        {mobile ? <span className="mx-auto h-1 w-6 rounded-full bg-ink/30" /> : <><span className="size-1.5 rounded-full bg-brand" /><span className="size-1.5 rounded-full bg-ink/25" /><span className="size-1.5 rounded-full bg-ink/25" /><span className="ml-2 h-2 flex-1 rounded-sm bg-ink/10" /></>}
      </div>
      <div className={`relative flex items-center justify-center ${mobile ? "aspect-[9/19]" : "aspect-[16/10]"}`}>
        {src ? <img src={src} alt={`${project.title ?? "Client project"} — ${device} screenshot`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" /> : (
          <div className="flex flex-col items-center gap-2 px-2 text-center text-ink/70">
            <Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={1.25} />
            <span className="text-[10px] font-semibold leading-relaxed sm:text-xs">{mobile ? "Mobile" : "Desktop"}<br />Screenshot placeholder</span>
          </div>
        )}
      </div>
    </figure>
  );
}

/** The desktop and mobile screenshot frames side by side; shared by the Work grid and the homepage slider. */
const screenColumns = "grid-cols-[minmax(0,1fr)_minmax(0,0.28fr)]";
export function ProjectScreens({ project, className = "", columns = screenColumns }: { project: ProjectCaseStudy; className?: string; columns?: string }) {
  return (
    <div className={`grid ${columns} items-center gap-3 bg-stone p-5 sm:gap-5 sm:p-8 ${className}`}>
      <ScreenshotSlot project={project} device="desktop" />
      <ScreenshotSlot project={project} device="mobile" />
    </div>
  );
}

function ProjectCard({ project, headingLevel: Heading, featured }: { project: ProjectCaseStudy; headingLevel: "h2" | "h3"; featured: boolean }) {
  return (
    <article className={`min-w-0 overflow-hidden rounded-lg border border-ink/15 bg-cream text-ink ${featured ? "lg:col-span-2 lg:grid lg:grid-cols-2" : ""}`}>
      <ProjectScreens project={project} className={featured ? "lg:content-center" : ""} />
      <div className="p-6 sm:p-8">
        <p className="mb-4 text-xs font-bold uppercase text-brand-text">{project.label}</p>
        <Heading className="text-3xl font-semibold leading-tight">{project.title ?? "Project name — placeholder"}</Heading>
        <p className="mt-2 text-sm text-ink/75">{project.clientType ?? "Client type — placeholder"}</p>
        <dl className="mt-6">
          <dt className="text-xs font-bold uppercase">The goal</dt>
          <dd className="mt-2 max-w-prose text-sm leading-relaxed text-ink/80">{project.goal ?? "Project goal — placeholder"}</dd>
        </dl>
        <p className="mt-6 text-xs font-bold uppercase">What MOD 12 delivered</p>
        <ul className="mt-3 space-y-2">
          {project.delivered.map((item, index) => <li key={index} className="flex gap-3 text-sm leading-relaxed text-ink/80"><span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-brand" /><span>{item ?? `Deliverable ${index + 1} — placeholder`}</span></li>)}
        </ul>
        <dl className="mt-6 border-t border-ink/15 pt-5">
          <dt className="text-xs font-bold uppercase">Measurable result</dt>
          <dd className="mt-2 text-sm text-ink/80">{project.result.value ? `${project.result.metric ?? "Result"}: ${project.result.value}` : "Metric + verified result — placeholder"}</dd>
        </dl>
        {project.lighthouse && <>
          <p className="mt-6 text-xs font-bold uppercase">Lighthouse scores</p>
          <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4">
            {([["Performance", project.lighthouse.performance], ["Accessibility", project.lighthouse.accessibility], ["Best practices", project.lighthouse.bestPractices], ["SEO", project.lighthouse.seo]] as const).map(([name, value]) => (
              <div key={name} className="border-b border-ink/15 pb-2"><dt className="text-xs text-ink/75">{name}</dt><dd className="mt-1 text-sm font-semibold">{value ?? "Pending measurement"}</dd></div>
            ))}
          </dl>
          <dl className="mt-5"><dt className="text-xs font-bold uppercase">Tech stack</dt><dd className="mt-2 text-sm text-ink/80">{project.techStack?.length ? project.techStack.join(" · ") : "Tech stack — placeholder"}</dd></dl>
        </>}
      </div>
    </article>
  );
}

export function WorkProjects({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return <div className="grid gap-6 lg:grid-cols-2">{selectedProjects(workProjects).map((project, index) => <ProjectCard key={project.id} project={project} headingLevel={headingLevel} featured={index === 0} />)}</div>;
}