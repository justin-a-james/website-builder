import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { UserRound } from "lucide-react";
import heroSpeed from "@/assets/hero-speed.jpg";
import { jsonLd, pageHead, websiteSchema } from "@/lib/site";
import { services, moreServices } from "@/lib/services";
import { projectPriceSignal, projectTrustFacts } from "@/lib/project-offer";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { useSiteInquiry } from "@/components/site/layout";
import { FeaturedCarousel } from "@/components/site/featured-carousel";
import { Reveal, usePrefersReducedMotion } from "@/components/site/motion";
import { AudienceStrip, InsightCard, containerClass, sectionHeadingClass, textLinkClass } from "@/components/site/cards";
import { WorkProjects } from "@/components/site/work-projects";
import { IntroCallLink } from "@/components/site/secondary-ctas";
import { insights } from "@/lib/insights";

const TITLE = "MOD 12 | Web Design & Development";
// Shared by the page description and the point-of-view band so the two never drift apart.
const TAGLINE = "Thoughtful strategy, distinctive design and fast websites for ambitious brands.";
const povLinks = [
  { to: "/services", name: "Services" },
  { to: "/work", name: "Work" },
  { to: "/process", name: "Process" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({ ...pageHead("/", TITLE, `MOD 12 is a web design and development group with members across the country. ${TAGLINE}`), scripts: [jsonLd(websiteSchema)] }),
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

const eyebrow = "mb-4 text-xs font-bold uppercase tracking-[0.2em]";

// Replace these placeholders with approved personal content when it is ready.
const aboutProfile = {
  bio: "[Bio placeholder: introduce yourself and your role.] [Bio placeholder: describe your experience and approach.] [Bio placeholder: share what you bring to a project.]",
  name: "[Your name — placeholder]",
  title: "[Your title — placeholder]",
  credentials: [
    { label: "Years of experience", value: "[Years — placeholder]" },
    { label: "Sites shipped", value: "[Site count — placeholder]" },
    { label: "Tools / stack", value: "[Tools — placeholder]" },
  ],
};

function Index() {
  const startProject = useSiteInquiry();
  const parallaxRef = useHeroParallax();
  const lines = ["Ideas built", "at full speed."];
  const [allServices, setAllServices] = useState(false);
  const serviceRows = allServices ? [...services, ...moreServices] : services;
  return (
    <>
      <section data-hero className="relative isolate flex min-h-[85vh] flex-col overflow-hidden bg-ink pt-16 text-snow">
        <div ref={parallaxRef} className="hero-parallax absolute inset-x-0 -top-[10%] -z-10 h-[110%]">
          <img src={heroSpeed} alt="Long-exposure red and black motion streaks racing across a warm paper background" width={1600} height={800} loading="eager" fetchPriority="high" className="h-full w-full object-cover object-right" />
        </div>
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 -z-10 h-full w-[42%] bg-brand" />
        <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />
        <div className={`${containerClass} grid flex-1 grid-cols-12 items-end py-12 lg:py-20`}>
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <p className="hero-enter mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-snow/85"><span className="h-px w-10 shrink-0 bg-brand" />Web design &amp; development · Nationwide</p>
            <h1 className="text-[clamp(3rem,6vw,6.5rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
              <span className="title-line title-line-left"><span>{lines[0]}</span></span>
              <span className="title-line title-line-right pl-[4vw]"><span>at <span className="text-brand">full speed.</span></span></span>
            </h1>
            <p className="hero-enter mt-7 max-w-md text-lg leading-relaxed text-snow/85">We bring web design and development together to build high-performing websites for ambitious brands ready to move forward.</p>
            <div className="hero-enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button variant="site" size="site" onClick={startProject} className="min-h-11 gap-3 rounded-full bg-brand px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-snow focus-visible:outline-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">Start a project <Arrow /></Button>
              <IntroCallLink dark text />
            </div>
            <p data-testid="hero-trust" className="hero-enter mt-6 text-xs font-bold uppercase leading-relaxed tracking-[0.16em] text-snow/85">{projectTrustFacts.join(" · ")}</p>
            <div className="hero-enter mt-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-snow/85">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-brand opacity-40" /><span className="relative inline-flex size-2 rounded-full bg-brand" /></span>
              Now booking new projects
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pov-heading" className="border-t border-snow/15 bg-ink py-12 text-snow lg:py-20">
        <div className={`${containerClass} grid grid-cols-12 gap-y-10 lg:items-end lg:gap-x-10`}>
          <div className="col-span-12 lg:col-span-6">
            <p className={`${eyebrow} text-brand-on-dark`}>Point of view</p>
            <h2 id="pov-heading" className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">A website should move a business forward, not just sit there looking good.</h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-snow/80">{TAGLINE}</p>
          </div>
          <ul className="col-span-12 flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            {povLinks.map(({ to, name }) => (
              <li key={to}>
                <Button asChild variant="site" size="site" className="min-h-11 gap-3 rounded-full border border-snow/40 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-snow focus-visible:outline-snow motion-safe:transition-colors hover:bg-snow hover:text-ink">
                  <Link to={to}>{name} <Arrow /></Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedCarousel />

      <AudienceStrip headingId="audiences-heading" />

      <section id="services" aria-labelledby="services-heading" className="bg-ink px-5 py-24 text-snow sm:px-8 lg:px-14 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <p className={`${eyebrow} text-brand-on-dark`}>What we do</p>
            <h2 id="services-heading" className="max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">From first thought to finish line.</h2>
            <Button variant="site" size="site" type="button" onClick={() => setAllServices((v) => !v)} aria-expanded={allServices} aria-controls="services-list" className="mt-8 inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-snow underline decoration-brand underline-offset-8">{allServices ? "Show fewer services" : "See all services"} <span aria-hidden="true" className="inline-block">{allServices ? "↑" : "↓"}</span></Button>
            <p className="mt-5 text-sm leading-relaxed text-snow/80">{projectPriceSignal}</p>
          </Reveal>
          <div id="services-list" className="self-center border-t border-snow/20">
            {serviceRows.map((service, i) => (
              <Reveal as="article" delay={Math.min(i, 2) * 80} key={service.number} className="group grid gap-5 border-b border-snow/20 py-8 sm:grid-cols-[80px_1fr_1fr] sm:py-10">
                <span className="font-mono text-xs text-brand-on-dark">{service.number}</span>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-snow/80">{service.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading" className="bg-paper px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className={`${eyebrow} text-brand-text`}>Selected work</p>
            <h2 id="work-heading" className={sectionHeadingClass}>One project, shown honestly.</h2>
          </Reveal>
          <Link to="/work" className={`${textLinkClass} text-ink`}>See work <span aria-hidden="true">→</span></Link>
        </div>
        <WorkProjects />
      </section>

      <section id="thinking" aria-labelledby="thinking-heading" className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className={`${eyebrow} text-brand-text`}>Insights</p>
            <h2 id="thinking-heading" className={sectionHeadingClass}>Our thinking.</h2>
          </Reveal>
          <Link to="/insights" className={`${textLinkClass} text-ink`}>All insights <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {insights.map((insight) => <li key={insight.slug}><InsightCard insight={insight} /></li>)}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-heading" className="bg-brand px-5 py-20 text-snow sm:px-8 lg:px-14 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-16">
          <div className="min-w-0">
            <Reveal><p className={`${eyebrow} mb-6 text-snow`}>About</p></Reveal>
            <Reveal delay={80}><h2 id="about-heading" className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">Senior thinking. Sharp execution. No slow handoffs.</h2></Reveal>
            <p className="mt-8 max-w-prose text-lg leading-relaxed text-snow">{aboutProfile.bio}</p>
            <dl className="mt-10 grid gap-6 border-t border-snow/40 pt-6 sm:grid-cols-3">
              {aboutProfile.credentials.map((credential) => (
                <div key={credential.label} className="min-w-0">
                  <dt className="text-xs font-bold uppercase text-snow">{credential.label}</dt>
                  <dd className="mt-3 text-lg font-medium leading-relaxed text-snow">{credential.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="w-full max-w-sm justify-self-start lg:justify-self-end">
            <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-snow/60 bg-ink/10 px-6 text-center">
              <UserRound aria-hidden="true" className="size-12 text-snow" strokeWidth={1} />
              <p className="text-sm font-semibold text-snow">[Portrait photo — placeholder]</p>
            </div>
            <figcaption className="mt-5 border-t border-snow/40 pt-4">
              <p className="text-xl font-semibold leading-relaxed text-snow">{aboutProfile.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-snow">{aboutProfile.title}</p>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
