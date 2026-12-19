import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { HeroBackground } from "@/components/site/hero-background";
import { jsonLd, pageHead, websiteSchema } from "@/lib/site";
import { services, moreServices } from "@/lib/services";
import { inquirySteps, pricingFacts, projectFaqs, projectTrustFacts } from "@/lib/project-offer";
import { Button } from "@/components/ui/button";
import { Arrow, SpeedMark } from "@/components/site/brand";
import { useSiteInquiry } from "@/components/site/layout";
import { ProcessGraphic, type ProcessGraphicKind } from "@/components/site/card-graphics";
import { FaqList } from "@/components/site/faq-list";
import { Reveal, usePrefersReducedMotion } from "@/components/site/motion";
import { AudienceRow, InsightCard, containerClass, textLinkClass } from "@/components/site/cards";
import { ChapterSection } from "@/components/site/chapter-bar";
import { pillClass, pillTone } from "@/components/site/styles";
import { WorkSlider } from "@/components/site/work-slider";
import { IntroCallLink } from "@/components/site/secondary-ctas";
import { insights } from "@/lib/insights";

const TITLE = "MOD 12 | Web Design & Development";
// Shared by the hero and the page description so the two never drift apart.
const HERO_COPY = "We design and develop custom websites that turn visitors into customers, strengthen your brand, and grow with your business.";

const reasons = [
  { title: "You work with the people doing the work", text: "From the first conversation to launch, you talk directly to the group designing and building your site." },
  { title: "You always know what's next", text: "Straight answers, clear next steps and regular check-ins through launch and handover." },
  { title: "Fast and findable from day one", text: "Page speed and search are planned from the start, not patched on before launch." },
  { title: "It's yours at launch", text: "Your code, content and accounts are handed over at launch, with no lock-in." },
];
const stepGraphics: ProcessGraphicKind[] = ["inquiry", "scoping", "build"];
// Price and timeline are stated in the pricing facts, so the homepage FAQ starts after those two questions.
const homeFaqs = projectFaqs.slice(2);
const slideRight = "motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1.5";

export const Route = createFileRoute("/")({
  head: () => ({ ...pageHead("/", TITLE, `MOD 12 is a web design and development group with members across the country. ${HERO_COPY}`), scripts: [jsonLd(websiteSchema)] }),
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
            <p className="hero-enter mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-snow/85 lg:mb-8"><span className="h-px w-10 shrink-0 bg-brand-on-dark" />Web design &amp; development</p>
            <h1 className="text-[clamp(3rem,6.9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]">
              <span className="title-line title-line-left"><span>Ideas built</span></span>
              <span className="title-line title-line-right pl-[4vw]"><span>at <span className="text-brand-on-dark">full speed.</span></span></span>
            </h1>
            <p className="hero-enter mt-8 max-w-xl text-lg leading-relaxed text-snow/90 lg:mt-10 lg:text-xl">{HERO_COPY}</p>
            <div className="hero-enter mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button variant="site" size="site" onClick={startProject} className={`${pillClass} ${pillTone.brand}`}>Start a project <Arrow /></Button>
              <IntroCallLink dark text />
            </div>
            <p data-testid="hero-trust" className="hero-enter mt-8 flex items-start gap-3 text-xs font-bold uppercase leading-relaxed tracking-[0.16em] text-snow/85">
              <span aria-hidden="true" className="relative mt-[0.45em] flex size-2 shrink-0"><span className="absolute inline-flex size-full rounded-full bg-brand-on-dark opacity-40 motion-safe:animate-ping" /><span className="relative inline-flex size-2 rounded-full bg-brand-on-dark" /></span>
              {projectTrustFacts.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <ChapterSection id="work" tone="paper" eyebrow="Selected work" title="Projects and concepts." headingId="work-heading" link={{ to: "/work", label: "All work" }} bleed linkOnPhones={false}>
        <WorkSlider />
      </ChapterSection>

      <ChapterSection id="services" tone="ink" eyebrow="What we do best" title="From first thought to finish line." headingId="services-heading">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <p className="max-w-sm text-lg leading-relaxed text-snow/80">Strategy, design and development from one group, so nothing gets lost between them.</p>
            <Button variant="site" size="site" type="button" onClick={() => setAllServices((v) => !v)} aria-expanded={allServices} aria-controls="services-list" className="mt-6 inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-snow underline-offset-8 hover:underline hover:decoration-brand">{allServices ? "Show fewer services" : "See all services"} <span aria-hidden="true" className="inline-block">{allServices ? "↑" : "↓"}</span></Button>
          </Reveal>
          <div id="services-list" className="border-t border-snow/20 [&>*:last-child]:border-b-0">
            {serviceRows.map((service, i) => (
              <Reveal as="article" delay={Math.min(i, 1) * 80} key={service.number} className="group grid gap-5 border-b border-snow/20 py-8 sm:grid-cols-[80px_1fr_1fr] sm:py-10">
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
              <SpeedMark className={slideRight} />
              <h3 className="mt-5 text-xl font-semibold leading-snug tracking-[-0.03em]">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{reason.text}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 border-t border-ink/15 pt-10 lg:mt-16 lg:pt-12">
          <AudienceRow headingId="audiences-heading" />
        </div>
      </ChapterSection>

      <ChapterSection id="process" tone="ink" eyebrow="From kickoff to launch" title="How a project moves." headingId="process-heading" link={{ to: "/process", label: "The full process" }}>
        <ol className="grid gap-6 md:grid-cols-3">
          {inquirySteps.map((step, i) => (
            <Reveal as="li" key={step.number} className="group overflow-hidden rounded-lg bg-cream text-ink">
              <ProcessGraphic kind={stepGraphics[i] ?? "build"} className="h-44 w-full" />
              <div className="p-6">
                <p className="font-mono text-xs text-brand-text">{step.number}</p>
                <h3 className={`mt-3 text-2xl font-semibold tracking-[-0.03em] ${slideRight}`}>{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">{step.summary} {step.expanded}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </ChapterSection>

      <ChapterSection id="pricing" tone="paper" eyebrow="Pricing & FAQs" title="Clear numbers before you commit." headingId="pricing-heading">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <ul className="border-t border-ink/15">
            {pricingFacts.map((fact) => (
              <Reveal as="li" key={fact.label} className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-baseline gap-x-6 border-b border-ink/15 py-6 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
                <p className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">{fact.value}</p>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-text">{fact.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{fact.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div>
            <FaqList faqs={homeFaqs} />
            <Link to="/contact" className={`${textLinkClass} mt-6 text-ink`}>All common questions <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </ChapterSection>

      <ChapterSection id="thinking" tone="cream" eyebrow="Inside MOD 12" title="Our thinking." headingId="thinking-heading" link={{ to: "/insights", label: "All insights" }}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {insights.slice(0, 3).map((insight) => <Reveal as="li" key={insight.slug} className="flex"><InsightCard insight={insight} /></Reveal>)}
        </ul>
      </ChapterSection>
    </>
  );
}
