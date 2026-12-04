import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { inquirySteps } from "@/lib/project-offer";
import { ProcessGraphic, type ProcessGraphicKind } from "./card-graphics";
import { usePrefersReducedMotion } from "./motion";

const stepGraphics: Record<string, ProcessGraphicKind> = { "01": "inquiry", "02": "scoping", "03": "build" };
const processCards = inquirySteps.map(({ number, title, summary, expanded }) => ({
  label: "Process",
  graphic: stepGraphics[number] ?? "build",
  title,
  summary,
  expanded,
}));

const principleCards: { label: string; title: string; summary: string; expanded: string; graphic: ProcessGraphicKind }[] = [
  { label: "Principle", graphic: "collaboration", title: "Direct collaboration", summary: "Work directly with MOD 12 on your site.", expanded: "A direct line, from the first conversation to launch." },
  { label: "Principle", graphic: "performance", title: "Built to perform", summary: "Performance and search are part of the plan from day one.", expanded: "Not a checklist saved for the finish line." },
  { label: "Principle", graphic: "ownership", title: "You own everything", summary: "Your code, content and accounts are yours at launch.", expanded: "No lock-in. Just a solid foundation to move forward." },
];

const cards = [...processCards, ...principleCards].map((card, i) => ({ ...card, id: `featured-${i + 1}` }));

const AUTO_MS = 7000;
const GROUP = 3;

export function FeaturedCarousel() {
  const reduced = usePrefersReducedMotion();
  const regionRef = useRef<HTMLElement>(null);
  const [perPage, setPerPage] = useState(3);
  // Index of the leading card. Wide screens show its group of three, narrow screens show it alone;
  // CSS picks which, so the server-rendered markup never swaps after load.
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [onscreen, setOnscreen] = useState(false);
  const groups = Math.ceil(cards.length / GROUP);
  const group = Math.floor(index / GROUP);
  const step = (current: number, delta: number, size: number) =>
    size === 1 ? (current + delta + cards.length) % cards.length : ((Math.floor(current / GROUP) + delta + groups) % groups) * GROUP;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setPerPage(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnscreen(!!e?.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const autoRunning = playing && onscreen && !expanded && !reduced;
  useEffect(() => {
    if (!autoRunning) return;
    const t = window.setInterval(() => { setMoved(true); setIndex((current) => step(current, 1, perPage)); }, AUTO_MS);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRunning, perPage]);

  const show = (next: number) => { setExpanded(null); setMoved(true); setIndex(next); };
  const go = (delta: number) => show(step(index, delta, perPage));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <section ref={regionRef} aria-roledescription="carousel" aria-labelledby="featured-heading" onKeyDown={onKey} className="bg-paper px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-24">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-text">How we work</p>
          <h2 id="featured-heading" className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">How a project moves.</h2>
          <Link to="/process" className="mt-6 inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-ink underline decoration-brand underline-offset-8">See the full process <span aria-hidden="true">→</span></Link>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="site" size="site" type="button" onClick={() => setPlaying((v) => !v)} aria-pressed={!playing} className="min-h-11 rounded-full border border-ink/20 px-5 text-xs font-bold uppercase tracking-[0.14em]">{playing ? "Pause" : "Play"}<span className="sr-only"> automatic slide rotation</span></Button>
          <Button variant="site" size="site" type="button" onClick={() => go(-1)} aria-label="Previous slides" aria-controls="featured-track" className="size-11 rounded-full bg-ink text-snow"><span aria-hidden="true">←</span></Button>
          <Button variant="site" size="site" type="button" onClick={() => go(1)} aria-label="Next slides" aria-controls="featured-track" className="size-11 rounded-full bg-ink text-snow"><span aria-hidden="true">→</span></Button>
        </div>
      </div>
      <ul id="featured-track" aria-live={autoRunning ? "off" : "polite"} className="grid min-h-[26rem] gap-6 md:grid-cols-3">
        {cards.map((card, i) => {
          const isOpen = expanded === card.id;
          const hidden = `${i === index ? "" : "max-md:hidden"} ${Math.floor(i / GROUP) === group ? "" : "md:hidden"}`;
          return (
            <li key={card.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${cards.length}`} className={`${hidden} ${moved ? "carousel-card-enter" : ""} overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-ink/10 ${isOpen ? "md:col-span-3" : ""}`}>
              <div className={isOpen ? "grid md:grid-cols-2" : ""}>
                <ProcessGraphic kind={card.graphic} className={`w-full ${isOpen ? "h-64 md:h-full md:min-h-64" : "h-44"}`} />
                <div className="p-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-text">{card.label}</p>
                  <h3 className={`${isOpen ? "text-3xl" : "text-xl"} font-semibold tracking-[-0.03em]`}>{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{card.summary}</p>
                  {isOpen && <p id={`${card.id}-more`} className="mt-4 text-sm leading-relaxed text-ink/80">{card.expanded}</p>}
                  <Button variant="site" size="site" type="button" onClick={() => setExpanded(isOpen ? null : card.id)} aria-expanded={isOpen} className="mt-5 min-h-11 text-xs font-bold uppercase tracking-[0.14em] underline decoration-brand underline-offset-8">{isOpen ? "Close" : "Expand"}<span className="sr-only">: {card.title}</span></Button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {[{ size: GROUP, count: groups, current: group, wrap: "hidden md:flex" }, { size: 1, count: cards.length, current: index, wrap: "flex md:hidden" }].map(({ size, count, current, wrap }) => (
        <div key={size} className={`mt-8 justify-center gap-1 ${wrap}`} role="group" aria-label="Choose slides">
          {Array.from({ length: count }, (_, p) => (
            <Button key={p} variant="site" size="site" type="button" onClick={() => show(p * size)} aria-label={`Show slides page ${p + 1} of ${count}`} aria-current={p === current ? "true" : undefined} className="flex size-11 shrink items-center justify-center">
              <span className={`block h-2 rounded-full motion-safe:transition-all ${p === current ? "w-6 bg-brand" : "w-2 bg-ink/40"}`} />
            </Button>
          ))}
        </div>
      ))}
    </section>
  );
}
