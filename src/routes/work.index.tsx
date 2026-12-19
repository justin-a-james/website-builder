import { createFileRoute } from "@tanstack/react-router";
import { WorkProjects } from "@/components/site/work-projects";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";
import { workSchema } from "@/lib/work";

export const Route = createFileRoute("/work/")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({ ...pageHead("/work", "Work — MOD 12 Web Design & Development", "Selected work from MOD 12: three clearly labeled concept designs for a law firm, a tax firm and a fitness brand, each with its brief, design decisions and customer journey.", siteContextFrom(matches)), scripts: [jsonLd(breadcrumbSchema("/work", "Work", siteContextFrom(matches).origin)), jsonLd(workSchema)] }),
  component: Work,
});

function Work() {
  return (
    <>
      <section data-hero className="relative px-5 pb-16 pt-44 sm:px-8 sm:pb-20 lg:px-14 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span className="h-px w-10 bg-brand" />Work</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Selected <span className="text-brand">work.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">Three concept designs that show how we would approach a law firm, a tax firm and a fitness brand. The concepts are labeled as concepts: they are not client work.</p>
        </div>
      </section>

      <section aria-label="Projects" className="px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <WorkProjects />
      </section>
    </>
  );
}
