import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { selectedProjects, workProjects } from "@/lib/work";
import { Arrow } from "./brand";
import { containerClass } from "./cards";
import { usePrefersReducedMotion } from "./motion";
import { ProjectScreens } from "./work-projects";

const projects = selectedProjects(workProjects);
const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

/**
 * Homepage Selected Work: a scroll-snap row of case-study slides with the next one peeking in.
 * The row itself scrolls (touch, trackpad, keyboard); the buttons, counter and progress bar
 * only read and set its scroll position. Nothing moves on a timer.
 */
export function WorkSlider() {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ index: 0, progress: 0 });
  const last = projects.length - 1;

  const slideOffset = (index: number) => {
    const slides = trackRef.current?.children;
    const first = slides?.[0];
    const slide = slides?.[index];
    return first instanceof HTMLElement && slide instanceof HTMLElement ? slide.offsetLeft - first.offsetLeft : 0;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      const step = slideOffset(1) || track.clientWidth;
      const index = clamp(Math.round(track.scrollLeft / step), last);
      const progress = max > 0 ? clamp(track.scrollLeft / max, 1) : 0;
      setPosition((prev) => (prev.index === index && prev.progress === progress ? prev : { index, progress }));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { track.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [last]);

  const go = (delta: number) => {
    const target = clamp(position.index + delta, last);
    trackRef.current?.scrollTo({ left: slideOffset(target), behavior: reduced ? "auto" : "smooth" });
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
  };
  const atStart = position.index === 0;
  const atEnd = position.index === last;
  // The bar's filled part is one slide's share wide and travels with the scroll position.
  const share = 100 / projects.length;
  const round = "size-11 rounded-full bg-ink text-snow aria-disabled:cursor-default aria-disabled:opacity-40";

  return (
    <div onKeyDown={onKey}>
      <div ref={trackRef} tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Selected work projects" className="peek-track py-1 outline-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand">
        {projects.map((project, index) => (
          <article key={project.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${projects.length}`} className="grid min-w-0 overflow-hidden rounded-lg border border-ink/15 bg-cream text-ink md:grid-cols-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col items-start p-6 sm:p-8 lg:p-10">
              <p className="mb-4 text-xs font-bold uppercase text-brand-text">{project.label}</p>
              <h3 className="text-3xl font-semibold leading-tight lg:text-4xl">{project.title ?? "Project name — placeholder"}</h3>
              <p className="mt-4 line-clamp-3 max-w-prose text-sm leading-relaxed text-ink/80">{project.goal ?? "Project goal — placeholder"}</p>
              <p className="mt-5 w-full border-t border-ink/15 pt-4 text-xs font-semibold uppercase text-ink/80">{project.clientType ?? "Client type — placeholder"}</p>
              <div className="mt-auto pt-8">
                <Button asChild variant="site" size="site" className="min-h-11 gap-3 rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
                  <Link to="/work">Read the story<span className="sr-only">: {project.title ?? project.label}</span> <Arrow /></Link>
                </Button>
              </div>
            </div>
            {/* The phone frame gets a wider share on narrow slides so its placeholder label is not clipped. */}
            <ProjectScreens project={project} columns="grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.28fr)]" className="content-center lg:aspect-[3/2]" />
          </article>
        ))}
      </div>

      <div className={`${containerClass} mt-8 flex flex-wrap items-center gap-x-6 gap-y-5`}>
        <div aria-hidden="true" className="relative h-0.5 min-w-full flex-1 bg-ink/15 sm:min-w-0">
          <span className="absolute inset-y-0 bg-brand" style={{ width: `${share}%`, left: `${position.progress * (100 - share)}%` }} />
        </div>
        <p aria-live="polite" aria-atomic="true" className="text-xs font-bold tabular-nums tracking-[0.14em]">
          <span className="sr-only">Project </span>{position.index + 1} <span aria-hidden="true">/</span><span className="sr-only">of</span> {projects.length}
        </p>
        <div className="flex items-center gap-3">
          <Button variant="site" size="site" type="button" onClick={() => go(-1)} aria-label="Previous project" aria-disabled={atStart} className={round}><span aria-hidden="true">←</span></Button>
          <Button variant="site" size="site" type="button" onClick={() => go(1)} aria-label="Next project" aria-disabled={atEnd} className={round}><span aria-hidden="true">→</span></Button>
        </div>
        <Link to="/work" className="ml-auto inline-flex min-h-11 items-center gap-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] underline-offset-8 outline-hidden hover:underline hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Explore more work <Arrow /></Link>
      </div>
    </div>
  );
}
