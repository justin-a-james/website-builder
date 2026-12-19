import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { useSiteInquiry } from "@/components/site/layout";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";
import { clientNeeds, ownershipHandover, processSchema, processSteps, processTimeline, reviewRounds } from "@/lib/project-offer";

export const Route = createFileRoute("/process")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({ ...pageHead("/process", "Our Process — How a MOD 12 Website Project Works", "From inquiry to launch: a scoping call, a fixed proposal, structured review rounds, and a website you own. Most MOD 12 projects take one to three months.", siteContextFrom(matches)), scripts: [jsonLd(breadcrumbSchema("/process", "Process", siteContextFrom(matches).origin)), jsonLd(processSchema)] }),
  component: Process,
});

const eyebrow = "mb-4 text-xs font-bold uppercase tracking-[0.2em]";

function Process() {
  const startProject = useSiteInquiry();
  return (
    <>
      <section data-hero className="relative px-5 pb-20 pt-44 sm:px-8 sm:pb-24 lg:px-14 lg:pb-32 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span className="h-px w-10 bg-brand" />How we work</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">From inquiry to <span className="text-brand">launch.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">Three clear steps, a fixed proposal and regular check-ins. Here is what happens, what we need from you and what you own at the end.</p>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="bg-ink px-5 py-24 text-snow sm:px-8 lg:px-14 lg:py-36">
        <p className={`${eyebrow} text-brand-on-dark`}>The steps</p>
        <h2 id="steps-heading" className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">Three steps. No slow handoffs.</h2>
        <ol className="mt-14 border-t border-snow/20">
          {processSteps.map((step) => (
            <li key={step.number} className="grid gap-5 border-b border-snow/20 py-10 lg:grid-cols-[80px_0.8fr_1.2fr] lg:gap-10">
              <span className="font-mono text-xs text-brand-on-dark">{step.number}</span>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{step.title}</h3>
              <ul className="space-y-3 text-lg leading-relaxed text-snow/80">
                {step.points.map((point) => <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4"><span aria-hidden="true" className="mt-[0.75em] h-[2px] w-5 bg-brand-on-dark" />{point}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="timeline-heading" className="bg-cream px-5 py-24 text-ink sm:px-8 lg:px-14 lg:py-32">
        <p className={`${eyebrow} text-brand-text`}>Timeline</p>
        <h2 id="timeline-heading" className="max-w-5xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">One to three months, depending on scope.</h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">{processTimeline}</p>
      </section>

      <section className="px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className={`${eyebrow} text-brand-text`}>From you</p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">What we need from you</h2>
            <ul className="mt-8 border-t border-ink/15">
              {clientNeeds.map((need, index) => <li key={need} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-b border-ink/15 py-5 text-lg"><span className="font-mono text-xs leading-7 text-brand-text">0{index + 1}</span>{need}</li>)}
            </ul>
          </div>
          <div>
            <p className={`${eyebrow} text-brand-text`}>Feedback</p>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">Structured review rounds</h2>
            <p className="mt-8 border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">{reviewRounds}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="handover-heading" className="bg-ink px-5 py-20 text-snow sm:px-8 lg:px-14 lg:py-28">
        <p className={`${eyebrow} mb-6 text-brand-on-dark`}>Launch &amp; handover</p>
        <h2 id="handover-heading" className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">Yours at launch. No lock-in.</h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-snow/80">{ownershipHandover}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button variant="site" size="site" onClick={startProject} className="min-h-11 rounded-full bg-brand px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-snow">Start a project <Arrow /></Button>
          <Link to="/services" className="inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-snow underline decoration-brand underline-offset-8">See services <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
