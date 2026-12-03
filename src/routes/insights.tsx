import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { eyebrowClass, InsightCard, sectionHeadingClass, textLinkClass } from "@/components/site/cards";
import { useSiteInquiry } from "@/components/site/layout";
import { INSIGHT_TYPE, insights, insightSchemas } from "@/lib/insights";
import { breadcrumbSchema, jsonLd, pageHead } from "@/lib/site";

export const Route = createFileRoute("/insights")({
  head: () => ({ ...pageHead("/insights", "Insights — Our Thinking on Website Projects | MOD 12", "Short reads from MOD 12 on what a $15k website includes, what sets a one to three month timeline, and owning your code, content and accounts at launch."), scripts: [jsonLd(breadcrumbSchema("/insights", "Insights")), ...insightSchemas.map(jsonLd)] }),
  component: Insights,
});

function Insights() {
  const startProject = useSiteInquiry();
  return (
    <>
      <section data-hero className="relative px-5 pb-20 pt-44 sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/55"><span className="h-px w-10 bg-brand" />Insights</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">Our <span className="text-brand">thinking.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">Three short reads on cost, timeline and ownership: the questions that come up before a website project starts.</p>
        </div>
      </section>

      <section aria-label="All articles" className="px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28">
        <ul className="grid gap-6 md:grid-cols-3">
          {insights.map((insight, index) => <li key={insight.slug}><InsightCard insight={insight} index={index} headingLevel="h2" /></li>)}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-ink/80">Card images are decorative MOD 12 brand artwork, not project screenshots.</p>
      </section>

      {insights.map((insight, index) => (
        <article key={insight.slug} id={insight.slug} aria-labelledby={`${insight.slug}-title`} className={`px-5 py-20 sm:px-8 lg:px-14 lg:py-28 ${index % 2 === 0 ? "bg-cream text-ink" : "bg-ink text-snow"}`}>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            <header>
              <p className={`${eyebrowClass} ${index % 2 === 0 ? "text-brand-text" : "text-brand-on-dark"}`}>{insight.kicker}</p>
              <h2 id={`${insight.slug}-title`} className={`${sectionHeadingClass} max-w-md`}>{insight.title}</h2>
              <p className={`mt-6 text-xs font-semibold uppercase tracking-[0.14em] ${index % 2 === 0 ? "text-ink/80" : "text-snow/80"}`}>{INSIGHT_TYPE} · {insight.readTime}</p>
            </header>
            <div className={`max-w-2xl border-t pt-6 ${index % 2 === 0 ? "border-ink/15" : "border-snow/20"}`}>
              {insight.sections.map((section) => (
                <section key={section.heading} className="mb-10 last:mb-0">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{section.heading}</h3>
                  {section.paragraphs.map((paragraph) => <p key={paragraph} className={`mt-4 max-w-prose text-lg leading-relaxed ${index % 2 === 0 ? "text-ink/80" : "text-snow/80"}`}>{paragraph}</p>)}
                  {section.list && <ul className={`mt-5 max-w-prose space-y-3 text-base leading-relaxed ${index % 2 === 0 ? "text-ink/80" : "text-snow/80"}`}>
                    {section.list.map((item) => <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4"><span aria-hidden="true" className={`mt-[0.75em] h-[2px] w-5 ${index % 2 === 0 ? "bg-brand" : "bg-brand-on-dark"}`} />{item}</li>)}
                  </ul>}
                </section>
              ))}
            </div>
          </div>
        </article>
      ))}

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
