import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { eyebrowClass, sectionHeadingClass, textLinkClass, WorkStory } from "@/components/site/cards";
import { useSiteInquiry } from "@/components/site/layout";
import { breadcrumbSchema, jsonLd, pageHead } from "@/lib/site";
import { workSchema, workStory } from "@/lib/work";

export const Route = createFileRoute("/work")({
  head: () => ({ ...pageHead("/work", "Work — MOD 12 Web Design & Development", "Selected work from MOD 12: one in-house project and the process behind it, with space reserved for client projects."), scripts: [jsonLd(breadcrumbSchema("/work", "Work")), jsonLd(workSchema)] }),
  component: Work,
});

function Work() {
  const startProject = useSiteInquiry();
  return (
    <>
      <section data-hero className="relative px-5 pb-20 pt-44 sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/55"><span className="h-px w-10 bg-brand" />Work</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Selected <span className="text-brand">work.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">One in-house project for now, shown with the process behind it. Client work will be added here as real projects are ready to share.</p>
        </div>
      </section>

      <section aria-label="In-house project" className="px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <WorkStory headingLevel="h2" />
      </section>

      <section aria-labelledby="client-slot-heading" className="bg-ink px-5 py-20 text-snow sm:px-8 lg:px-14 lg:py-28">
        <div className="rounded-[1.5rem] border border-dashed border-snow/40 p-8 sm:p-12">
          <p className={`${eyebrowClass} text-brand-on-dark`}>{workStory.clientSlot.label}</p>
          <h2 id="client-slot-heading" className={`${sectionHeadingClass} max-w-2xl`}>{workStory.clientSlot.title}</h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-snow/80">{workStory.clientSlot.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button variant="site" size="site" onClick={startProject} className="min-h-11 rounded-full bg-brand px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-snow">Start a project <Arrow /></Button>
            <Link to="/process" className={`${textLinkClass} text-snow`}>See the full process <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
