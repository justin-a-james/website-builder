import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HeroBackground } from "@/components/site/hero-background";
import { jsonLd, pageHead, siteContextFrom, websiteSchema } from "@/lib/site";
import { services, moreServices } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { useSiteInquiry } from "@/components/site/layout";
import { Reveal, usePrefersReducedMotion } from "@/components/site/motion";
import { AudienceRow, InsightCard, containerClass, textLinkClass } from "@/components/site/cards";
import { ChapterSection } from "@/components/site/chapter-bar";
import { pillClass, pillTone } from "@/components/site/styles";
import { WorkSlider } from "@/components/site/work-slider";
import { insights } from "@/lib/insights";

const TITLE = "MOD 12 | Web Design & Development";
// Shared by the hero and the page description so the two never drift apart.
const HERO_COPY = "Custom websites for small businesses, startups and established brands, scoped to one fixed proposal.";

type ReasonIconName = "people" | "next" | "findable" | "ownership";
const reasons: Array<{ title: string; text: string; icon: ReasonIconName }> = [
  { title: "You work with the people doing the work", text: "From the first conversation to launch, you talk directly to the group designing and building your site.", icon: "people" },
  { title: "You always know what's next", text: "Straight answers, clear next steps and regular check-ins through launch and handover.", icon: "next" },
  { title: "Fast and findable from day one", text: "Page speed and search are planned from the start, not patched on before launch.", icon: "findable" },
  { title: "It's yours at launch", text: "Your code, content and accounts are handed over at launch, with no lock-in.", icon: "ownership" },
];
const slideRight = "motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1.5";

function ReasonIcon({ name }: { name: ReasonIconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`size-9 text-brand ${slideRight}`}>
      {name === "people" && <>
        <circle cx="14" cy="13" r="4" /><circle cx="28" cy="15" r="3" />
        <path d="M5 31c.7-6 3.5-9 9-9s8.3 3 9 9M25 23c4.5-.8 7.5 1.4 8 6" />
      </>}
      {name === "next" && <>
        <path d="M6 31h9V22h9V13h9" /><path d="m28 8 5 5-5 5" />
        <circle cx="6" cy="31" r="2" /><circle cx="15" cy="22" r="2" /><circle cx="24" cy="13" r="2" />
      </>}
      {name === "findable" && <>
        <circle cx="22" cy="19" r="8" /><path d="m28 25 6 6M4 12h8M2 19h7M5 26h8" />
      </>}
      {name === "ownership" && <>
        <rect x="8" y="18" width="24" height="15" rx="2" /><path d="M14 18v-5a7 7 0 0 1 13-3M20 24v4" />
      </>}
    </svg>
  );
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({ ...pageHead("/", TITLE, `MOD 12 is a web design and development group with members across the country. ${HERO_COPY}`, siteContextFrom(matches)), scripts: [jsonLd(websiteSchema(siteContextFrom(matches).origin))] }),
  component: Index,
});

function useHeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) { if (el) el.style.transform = ""; return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      // The artwork is 10% taller than the hero, so this drift never uncovers an edge.
      el.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [reduced]);
  return ref;
}

function Index() {
  const startProject = useSiteInquiry();
  const parallaxRef = useHeroParallax();
  const [allServices, setAllServices] = useState(false);
  const serviceRows = allServices ? [...services, ...moreServices] : services;
  return (
    <>
      <section data-hero className="relative isolate flex min-h-[85vh] flex-col overflow-hidden bg-ink pt-16 text-snow">
        <div ref={parallaxRef} className="hero-parallax absolute inset-x-0 -top-[10%] -z-10 h-[110%]">
          <HeroBackground />
        </div>
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 -z-10 h-full w-[42%] bg-brand" />
        <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />
        <div className={`${containerClass} grid flex-1 grid-cols-12 items-end py-12 lg:py-24`}>
          <div className="col-span-12 min-w-0 lg:col-span-7">
            <h1 className="text-[clamp(3rem,6.9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
              <span className="title-line title-line-left"><span>Ideas built</span></span>
              <span className="title-line title-line-right pl-[4vw]"><span>at <span className="text-brand-on-dark">full speed.</span></span></span>
            </h1>
            <p data-testid="hero-copy" className="hero-enter mt-8 max-w-xl text-balance text-lg leading-relaxed text-snow/90 lg:mt-10 lg:text-xl">{HERO_COPY}</p>
            <div className="hero-enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button variant="site" size="site" onClick={startProject} className={`${pillClass} ${pillTone.brand}`}>Start a project <Arrow /></Button>
              <Link to="/work" className={`${textLinkClass} text-snow/85 hover:text-snow`}>Explore our work <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <ChapterSection id="work" tone="paper" eyebrow="Selected work" title="Projects and concepts." headingId="work-heading" bleed>
        <WorkSlider />
      </ChapterSection>

      <ChapterSection id="services" tone="ink" eyebrow="What we do best" title="From first thought to finish line." headingId="services-heading">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-40 lg:self-start">
            <p className="max-w-sm text-lg leading-relaxed text-snow/80">Strategy, design and development from one group, so nothing gets lost between them.</p>
            <Button variant="site" size="site" type="button" onClick={() => setAllServices((v) => !v)} aria-expanded={allServices} aria-controls="services-list" className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-snow underline-offset-8 hover:underline hover:decoration-brand">{allServices ? "Show fewer services" : "See all services"} <span aria-hidden="true" className="inline-block">{allServices ? "↑" : "↓"}</span></Button>
          </Reveal>
          <div id="services-list" className="border-t border-snow/20 [&>*:last-child]:border-b-0">
            {serviceRows.map((service, i) => (
              <Reveal as="article" delay={Math.min(i, 1) * 80} key={service.number} className="group grid gap-2 border-b border-snow/20 py-5 sm:grid-cols-[40px_minmax(0,1fr)_minmax(0,1fr)] sm:gap-x-4 sm:py-6">
                <span className="font-mono text-xs text-brand-on-dark">{service.number}</span>
                <h3 className={`text-2xl font-semibold tracking-[-0.03em] ${slideRight}`}>{service.title}</h3>
                <p className="text-sm leading-relaxed text-snow/80">{service.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </ChapterSection>

      <ChapterSection id="why" tone="cream" eyebrow="Why MOD 12" title="Less friction. More progress." headingId="why-heading">
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <Reveal as="li" key={reason.title} className="group">
              <ReasonIcon name={reason.icon} />
              <h3 className="mt-5 text-xl font-semibold leading-snug tracking-[-0.03em]">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{reason.text}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 border-t border-ink/15 pt-10 lg:mt-16 lg:pt-12">
          <AudienceRow headingId="audiences-heading" />
        </div>
      </ChapterSection>

      <ChapterSection id="thinking" tone="paper" eyebrow="Inside MOD 12" title="Our thinking." headingId="thinking-heading" link={{ to: "/insights", label: "All insights" }}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {insights.slice(0, 3).map((insight) => <Reveal as="li" key={insight.slug} className="flex"><InsightCard insight={insight} /></Reveal>)}
        </ul>
      </ChapterSection>
    </>
  );
}
