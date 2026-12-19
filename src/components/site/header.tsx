import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { flushSync } from "react-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Arrow, Wordmark } from "./brand";
import { containerClass } from "./cards";
import { siteNav } from "./nav";
import { focusRingClass, pillClass, pillTone } from "./styles";

const focusRing = focusRingClass;
const navItemClass = `site-nav-link rounded-sm transition-opacity hover:opacity-60 ${focusRing}`;
/** Ignore scroll jitter smaller than this many pixels. */
const SCROLL_TOLERANCE = 6;
const HOVER_CLOSE_MS = 150;

export function SiteHeader({ onStartProject, onOpenMenu, menuButtonRef, menuOpen }: { onStartProject: () => void; onOpenMenu: () => void; menuButtonRef: RefObject<HTMLButtonElement | null>; menuOpen: boolean }) {
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [hidden, setHidden] = useState(false);
  /** Name of the category whose small panel is open. */
  const [open, setOpen] = useState<string | null>(null);
  // A panel opened by pointer hover stays open on the first click of its button; only a pressed-open panel toggles shut.
  const pressedOpen = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;

  const cancelClose = () => { if (closeTimer.current !== null) { window.clearTimeout(closeTimer.current); closeTimer.current = null; } };
  const close = () => { cancelClose(); pressedOpen.current = false; setOpen(null); };
  const show = (name: string, pressed = true) => { cancelClose(); pressedOpen.current = pressed; setOpen(name); };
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

  const onItemKey = (event: KeyboardEvent<HTMLDivElement>, name: string) => {
    const item = event.currentTarget;
    const toggle = item.querySelector<HTMLButtonElement>("button[aria-controls]");
    if (event.key === "Escape") {
      if (open === name) { event.preventDefault(); close(); toggle?.focus(); }
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const inPanel = (target: Element | null) => !!target?.closest("[data-nav-panel]");
    if (event.key === "ArrowUp" && !inPanel(document.activeElement)) return;
    event.preventDefault();
    if (open !== name) flushSync(() => show(name));
    const links = Array.from(item.querySelectorAll<HTMLElement>("[data-nav-panel] a"));
    const at = links.findIndex((link) => link === document.activeElement);
    if (event.key === "ArrowDown") links[Math.min(at + 1, links.length - 1)]?.focus();
    else if (at <= 0) toggle?.focus();
    else links[at - 1]?.focus();
  };

  return <header ref={headerRef} data-hidden={hidden && !menuOpen ? "true" : undefined} onFocus={() => setHidden(false)} className="site-header">
    <nav aria-label="Primary" className={`${containerClass} flex h-16 items-center justify-between gap-6`}>
      <Link to="/" aria-label="MOD 12 home" className={`inline-block origin-left scale-[1.15] rounded-sm ${focusRing}`}><Wordmark /></Link>
      <div className="hidden h-full items-center gap-7 text-sm font-medium lg:flex xl:gap-9">
        {siteNav.map((item, index) => {
          if ("to" in item) return <div key={item.name} className="flex h-full items-center"><Link to={item.to} aria-current={pathname === item.to ? "page" : undefined} className={navItemClass}>{item.name}</Link></div>;
          const isOpen = open === item.name;
          const id = `nav-panel-${index}`;
          const current = item.links.some((link) => link.to === pathname);
          return (
            <div key={item.name} className="relative flex h-full items-center" onMouseEnter={() => { if (!isOpen) show(item.name, false); else cancelClose(); }} onMouseLeave={closeSoon} onKeyDown={(event) => onItemKey(event, item.name)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen((now) => (now === item.name ? null : now)); }}>
              <button type="button" aria-expanded={isOpen} aria-controls={id} data-current={current ? "true" : undefined} onClick={() => (isOpen && pressedOpen.current ? close() : show(item.name))} className={`${navItemClass} inline-flex items-center gap-1.5`}>
                {item.name}
                <ChevronDown aria-hidden="true" className={`size-3.5 motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`} strokeWidth={2} />
              </button>
              <ul id={id} data-nav-panel hidden={!isOpen} className="nav-panel absolute -left-4 top-full min-w-52 rounded-b-lg border border-t-0 border-ink/15 bg-paper p-2 text-ink">
                {item.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.to} {...(link.hash ? { hash: link.hash } : {})} aria-current={!link.hash && pathname === link.to ? "page" : undefined} onClick={close} className={`flex min-h-11 items-center rounded-md px-3 hover:bg-ink/5 aria-[current=page]:text-brand-text ${focusRing}`}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="site" size="site" type="button" onClick={onStartProject} className={`hidden sm:flex ${pillClass} ${pillTone.ink}`}>Start a project <Arrow /></Button>
        <Button ref={menuButtonRef} variant="site" size="site" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls={menuOpen ? 'mobile-menu' : undefined} onClick={onOpenMenu} className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-full bg-ink lg:hidden"><span className="h-[2px] w-5 bg-snow" /><span className="h-[2px] w-5 bg-snow" /></Button>
      </div>
    </nav>
  </header>;
}
