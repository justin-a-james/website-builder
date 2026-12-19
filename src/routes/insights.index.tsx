import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { eyebrowClass, InsightCard, sectionHeadingClass, textLinkClass } from "@/components/site/cards";
import { useSiteInquiry } from "@/components/site/layout";
import { insights } from "@/lib/insights";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";

export const Route = createFileRoute("/insights/")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({ ...pageHead("/insights", "Insights — Our Thinking on Website Projects | MOD 12", "Articles from MOD 12 on what a custom website includes, what sets a one to three month timeline, and owning your code, content and accounts at launch.", siteContextFrom(matches)), scripts: [jsonLd(breadcrumbSchema("/insights", "Insights", siteContextFrom(matches).origin))] }),
  component: Insights,
});

function Insights() {
  const startProject = useSiteInquiry();
  return (
    <>
      <section data-hero className="relative px-5 pb-20 pt-44 sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span className="h-px w-10 bg-brand" />Insights</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Our <span className="text-brand">thinking.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">Three articles on scope, timeline and ownership: the questions that come up before a website project starts.</p>
        </div>
      </section>

      <section aria-label="All articles" className="px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => <li key={insight.slug} className="flex"><InsightCard insight={insight} headingLevel="h2" /></li>)}
        </ul>
      </section>

      <section aria-labelledby="insights-next-heading" className="px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <p className={`${eyebrowClass} text-brand-text`}>Next step</p>
        <h2 id="insights-next-heading" className={`${sectionHeadingClass} max-w-3xl`}>Have a project in mind?</h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button variant="site" size="site" onClick={startProject} className="min-h-11 rounded-full bg-ink px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">Start a project <Arrow /></Button>
          <Link to="/process" className={`${textLinkClass} text-ink`}>See the full process <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
