import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { flushSync } from "react-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSIGHT_TYPE, insights } from "@/lib/insights";
import { processTimeline } from "@/lib/project-offer";
import { allServices } from "@/lib/services";
import { Arrow, Wordmark } from "./brand";
import { containerClass } from "./cards";
import { siteNav } from "./nav";

type PanelKey = "services" | "insights";
/** Nav destinations that open a desktop panel. Every other link stays a plain link. */
const megaPanels: Partial<Record<string, PanelKey>> = { "/services": "services", "/insights": "insights" };
const focusRing = "outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
const panelEyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-brand-text";
/** Ignore scroll jitter smaller than this many pixels. */
const SCROLL_TOLERANCE = 6;
const HOVER_CLOSE_MS = 150;

function ServicesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className={`${containerClass} grid grid-cols-12 gap-10 py-10`}>
      <div className="col-span-8">
        <p className={`${panelEyebrow} mb-5`}>What we do</p>
        <ul className="grid grid-cols-3 gap-x-8 gap-y-7">
          {allServices.map((service) => (
            <li key={service.number}>
              <Link to="/services" hash={`service-${service.number}`} onClick={onNavigate} className={`group block rounded-md ${focusRing}`}>
                <span className="block font-mono text-xs text-brand-text">{service.number}</span>
                <span className="mt-2 block text-lg font-semibold leading-tight tracking-[-0.03em] group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{service.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/80">{service.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Link to="/process" onClick={onNavigate} className={`group col-span-4 flex flex-col rounded-[1.5rem] bg-ink p-7 text-snow ${focusRing}`}>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark">How we work</span>
        <span className="mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.045em]">How a project moves.</span>
        <span className="mt-4 text-sm leading-relaxed text-snow/80">{processTimeline}</span>
        <span className="mt-auto inline-flex items-center gap-3 pt-6 text-xs font-bold uppercase tracking-[0.14em] underline decoration-brand underline-offset-8">See the full process <Arrow /></span>
      </Link>
    </div>
  );
}

function InsightsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className={`${containerClass} py-10`}>
      <div className="mb-5 flex items-center justify-between gap-6">
        <p className={panelEyebrow}>Our thinking</p>
        <Link to="/insights" onClick={onNavigate} className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] underline decoration-brand underline-offset-8 ${focusRing}`}>All insights <Arrow /></Link>
      </div>
      <ul className="grid grid-cols-3 gap-8">
        {insights.map((insight) => (
          <li key={insight.slug} className="border-t-2 border-brand pt-5">
            <Link to="/insights/$slug" params={{ slug: insight.slug }} onClick={onNavigate} className={`group block rounded-md ${focusRing}`}>
              <span className="block text-xs font-bold uppercase tracking-[0.16em] text-brand-text">{insight.kicker}</span>
              <span className="mt-3 block text-xl font-semibold leading-tight tracking-[-0.03em] group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{insight.title}</span>
              <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.14em] text-ink/80">{INSIGHT_TYPE} · {insight.readTime}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteHeader({ onStartProject, onOpenMenu, menuButtonRef, menuOpen }: { onStartProject: () => void; onOpenMenu: () => void; menuButtonRef: RefObject<HTMLButtonElement | null>; menuOpen: boolean }) {
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<PanelKey | null>(null);
  // A panel opened by pointer hover stays open on the first click of its toggle; only a pressed-open panel toggles shut.
  const pressedOpen = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;

  const cancelClose = () => { if (closeTimer.current !== null) { window.clearTimeout(closeTimer.current); closeTimer.current = null; } };
  const close = () => { cancelClose(); pressedOpen.current = false; setOpen(null); };
  const show = (key: PanelKey, pressed = true) => { cancelClose(); pressedOpen.current = pressed; setOpen(key); };
  const closeSoon = () => { cancelClose(); closeTimer.current = window.setTimeout(() => setOpen(null), HOVER_CLOSE_MS); };

  useEffect(() => { setHidden(false); setOpen(null); }, [pathname]);
  useEffect(() => () => { if (closeTimer.current !== null) window.clearTimeout(closeTimer.current); }, []);

  // Slide away on scroll down, come back on scroll up. Stays put while a panel is open or focus is inside.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < SCROLL_TOLERANCE) return;
      const down = y > last;
      last = y;
      const header = headerRef.current;
      const busy = openRef.current !== null || !!header?.contains(document.activeElement);
      setHidden(down && y > (header?.offsetHeight ?? 0) && !busy);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) setOpen(null); };
    const onKeyDown = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") setOpen(null); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("keydown", onKeyDown); };
  }, [open]);

  const onItemKey = (event: KeyboardEvent<HTMLDivElement>, key: PanelKey) => {
    const item = event.currentTarget;
    const toggle = item.querySelector<HTMLButtonElement>("button[aria-controls]");
    if (event.key === "Escape") {
      if (open === key) { event.preventDefault(); close(); toggle?.focus(); }
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const inPanel = (target: Element | null) => !!target?.closest("[data-mega-panel]");
    if (event.key === "ArrowUp" && !inPanel(document.activeElement)) return;
    event.preventDefault();
    if (open !== key) flushSync(() => show(key));
    const links = Array.from(item.querySelectorAll<HTMLElement>("[data-mega-panel] a"));
    const at = links.findIndex((link) => link === document.activeElement);
    if (event.key === "ArrowDown") links[Math.min(at + 1, links.length - 1)]?.focus();
    else if (at <= 0) toggle?.focus();
    else links[at - 1]?.focus();
  };

  return <header ref={headerRef} data-hidden={hidden && !menuOpen ? "true" : undefined} onFocus={() => setHidden(false)} className="site-header">
    <nav aria-label="Primary" className={`${containerClass} flex h-16 items-center justify-between gap-6`}>
      <Link to="/" aria-label="MOD 12 home" className={`rounded-sm ${focusRing}`}><Wordmark /></Link>
      <div className="hidden h-full items-center gap-5 text-xs font-semibold uppercase tracking-[0.14em] lg:flex xl:gap-7">
        {siteNav.map(({ to, name }) => {
          const link = <Link to={to} aria-current={pathname === to ? 'page' : undefined} className="site-nav-link transition-opacity hover:opacity-50">{name}</Link>;
          const key = megaPanels[to];
          if (!key) return <div key={to} className="flex h-full items-center">{link}</div>;
          const isOpen = open === key;
          return (
            <div key={to} className="flex h-full items-center gap-0.5" onMouseEnter={() => { if (open !== key) show(key, false); else cancelClose(); }} onMouseLeave={closeSoon} onKeyDown={(event) => onItemKey(event, key)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen((current) => (current === key ? null : current)); }}>
              {link}
              <button type="button" aria-label={`${name} menu`} aria-expanded={isOpen} aria-controls={`mega-${key}`} onClick={() => (isOpen && pressedOpen.current ? close() : show(key))} className={`flex size-7 items-center justify-center rounded-full ${focusRing}`}>
                <ChevronDown aria-hidden="true" className={`size-3.5 motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`} strokeWidth={2.5} />
              </button>
              <div id={`mega-${key}`} data-mega-panel hidden={!isOpen} className="mega-panel absolute inset-x-0 top-full border-y border-ink/15 bg-paper text-ink normal-case tracking-normal">
                {key === "services" ? <ServicesPanel onNavigate={close} /> : <InsightsPanel onNavigate={close} />}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="site" size="site" type="button" onClick={onStartProject} className="group hidden items-center gap-3 rounded-full bg-ink px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:flex">Start a project <Arrow /></Button>
        <Button ref={menuButtonRef} variant="site" size="site" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls={menuOpen ? 'mobile-menu' : undefined} onClick={onOpenMenu} className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-full bg-ink lg:hidden"><span className="h-[2px] w-5 bg-snow" /><span className="h-[2px] w-5 bg-snow" /></Button>
      </div>
    </nav>
  </header>;
}
