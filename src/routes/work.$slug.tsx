import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow, SpeedMark } from "@/components/site/brand";
import { eyebrowClass, sectionHeadingClass, textLinkClass } from "@/components/site/cards";
import { useSiteInquiry } from "@/components/site/layout";
import { pillClass, pillTone } from "@/components/site/styles";
import { ProjectLabel, ProjectScreens } from "@/components/site/work-projects";
import { workShareImage } from "@/lib/share-images";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";
import { caseStudies, caseStudyPath, CONCEPT_NOTE, findCaseStudy, movedWorkSlugs } from "@/lib/work";

export const Route = createFileRoute("/work/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const movedSlug = movedWorkSlugs[params.slug];
    if (movedSlug) throw redirect({ to: "/work/$slug", params: { slug: movedSlug }, statusCode: 301 });
    const project = findCaseStudy(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, matches }) => {
    const project = loaderData?.project;
    if (!project) return { meta: [{ title: "Project not found | MOD 12" }, { name: "robots", content: "noindex" }] };
    const kind = project.kind === "concept" ? "Concept design" : "In-house project";
    const site = siteContextFrom(matches);
    const image = workShareImage(project.slug);
    return {
      ...pageHead(caseStudyPath(project.slug), `${project.title} — ${kind} | MOD 12`, project.summary, site, image ? { image: { url: image, alt: `${project.title}: desktop ${kind.toLowerCase()} mockup` } } : {}),
      scripts: [jsonLd(breadcrumbSchema(caseStudyPath(project.slug), project.title, site.origin))],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: () => <Shell label="404 · Project not found" title="No project here." text="This project doesn't exist or has moved. Everything we show is on the Work page." />,
  errorComponent: StoryError,
});

function Shell({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section data-hero className="relative min-h-[70vh] bg-paper px-5 pb-24 pt-44 text-ink sm:px-8 lg:px-14 lg:pt-56">
      <p className={`${eyebrowClass} text-brand-text`}>{label}</p>
      <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl">{title}</h1>
      <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">{text}</p>
      <Link to="/work" className={`${textLinkClass} mt-6 text-ink`}>All work <span aria-hidden="true">→</span></Link>
    </section>
  );
}

function StoryError({ error }: ErrorComponentProps) {
  console.error(error);
  return <Shell label="Something went wrong" title="This project didn't load." text="Please try again, or go back to the Work page." />;
}

function CaseStudyPage() {
  const { project } = Route.useLoaderData();
  const startProject = useSiteInquiry();
  const others = caseStudies.filter((other) => other.slug !== project.slug);
  return (
    <>
      <article aria-labelledby="story-title">
        <header data-hero className="relative px-5 pb-12 pt-44 sm:px-8 lg:px-14 lg:pb-16 lg:pt-56">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-[0.14em] text-ink/80">
            <Link to="/work" className="inline-flex min-h-11 items-center gap-2 underline decoration-brand underline-offset-8"><span aria-hidden="true">←</span> All work</Link>
          </nav>
          <ProjectLabel project={project} className="mb-6" />
          <h1 id="story-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">{project.title}</h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink/80">{project.sector}</p>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/80">{project.summary}</p>
          {project.kind === "concept" && <p className="mt-8 max-w-2xl border-l-2 border-brand pl-5 text-sm leading-relaxed text-ink/80">{CONCEPT_NOTE}</p>}
        </header>

        <div className="px-5 pb-16 sm:px-8 lg:px-14 lg:pb-24">
          <ProjectScreens project={project} className="rounded-lg lg:p-16" />
        </div>

        <div className="grid gap-12 bg-cream px-5 py-16 text-ink sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:px-14 lg:py-24">
          <section aria-labelledby="brief-heading">
            <p className={`${eyebrowClass} text-brand-text`}>The brief</p>
            <h2 id="brief-heading" className={sectionHeadingClass}>What the site has to do.</h2>
            {project.brief.map((paragraph) => <p key={paragraph} className="mt-6 max-w-prose text-lg leading-relaxed text-ink/80">{paragraph}</p>)}
          </section>
          <section aria-labelledby="decisions-heading">
            <p className={`${eyebrowClass} text-brand-text`}>Design decisions</p>
            <h2 id="decisions-heading" className="sr-only">Design decisions</h2>
            <ul className="grid gap-x-10 gap-y-10 border-t border-ink/15 pt-8 sm:grid-cols-2">
              {project.decisions.map((decision) => (
                <li key={decision.title} className="group">
                  <SpeedMark className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1.5" />
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{decision.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{decision.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="journey-heading" className="bg-ink px-5 py-16 text-snow sm:px-8 lg:px-14 lg:py-24">
          <p className={`${eyebrowClass} text-brand-on-dark`}>Intended customer journey</p>
          <h2 id="journey-heading" className={`${sectionHeadingClass} max-w-2xl`}>From first visit to first conversation.</h2>
          <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {project.journey.map((step, index) => (
              <li key={step} className="border-t-2 border-brand pt-5">
                <span aria-hidden="true" className="font-mono text-xs text-brand-on-dark">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-base leading-relaxed text-snow">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </article>

      <section aria-labelledby="more-work-heading" className="px-5 py-16 text-ink sm:px-8 lg:px-14 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <h2 id="more-work-heading" className={sectionHeadingClass}>More work.</h2>
          <Button variant="site" size="site" onClick={startProject} className={`${pillClass} ${pillTone.brand}`}>Start a project <Arrow /></Button>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug} className="flex">
              <Link to="/work/$slug" params={{ slug: other.slug }} className="group flex w-full flex-col rounded-lg border border-ink/15 bg-cream p-6 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-8">
                <ProjectLabel project={other} className="mb-3" />
                <span className="text-2xl font-semibold tracking-[-0.03em] group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{other.title}</span>
                <span className="mt-3 text-sm leading-relaxed text-ink/80">{other.summary}</span>
                <span className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1.5">Read the story <Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
