import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Arrow, Wordmark } from "./brand";
import { siteNav } from "./nav";
import { SecondaryCtas } from "./secondary-ctas";
import { focusRingClass, pillClass, pillTone } from "./styles";

const itemClass = `site-nav-link text-3xl font-semibold tracking-[-0.04em] transition-colors hover:text-brand-on-dark ${focusRingClass}`;

export function MobileMenu({ onClose, onStartProject }: { onClose: () => void; onStartProject: () => void }) {
  const drawer = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  // The category holding the current page starts open, so visitors see where they are.
  const [openGroup, setOpenGroup] = useState<string | null>(() => siteNav.find((item) => "links" in item && item.links.some((link) => link.to === pathname))?.name ?? null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawer.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
      if (event.key !== 'Tab') return;
      const items = drawer.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', keydown);
    const desktop = window.matchMedia('(min-width: 1024px)');
    const resized = () => { if (desktop.matches) closeRef.current(); };
    desktop.addEventListener('change', resized);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', keydown); desktop.removeEventListener('change', resized); };
  }, []);
  return <div className="fixed inset-0 z-50 lg:hidden">
    <div aria-hidden="true" className="absolute inset-0 bg-ink/50" onClick={onClose} />
    <div id="mobile-menu" ref={drawer} role="dialog" aria-modal="true" aria-label="Menu" className="drawer-in absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col overflow-y-auto bg-ink p-6 text-snow">
      <div className="flex items-center justify-between"><Wordmark /><Button variant="site" size="site" aria-label="Close menu" onClick={onClose} className="flex size-11 items-center justify-center rounded-full border border-snow/25 text-xl">×</Button></div>
      <nav aria-label="Primary mobile" className="mt-10">
        <ul className="flex flex-col gap-4">
          {siteNav.map((item, index) => {
            if ("to" in item) return <li key={item.name}><Link to={item.to} onClick={onClose} aria-current={pathname === item.to ? 'page' : undefined} className={`${itemClass} inline-block`}>{item.name}</Link></li>;
            const isOpen = openGroup === item.name;
            const id = `mobile-nav-${index}`;
            return (
              <li key={item.name}>
                <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpenGroup(isOpen ? null : item.name)} className={`${itemClass} flex w-full items-center justify-between gap-4 text-left`}>
                  {item.name}
                  <ChevronDown aria-hidden="true" className={`size-5 shrink-0 motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`} strokeWidth={2} />
                </button>
                <ul id={id} hidden={!isOpen} className="mt-2 border-l border-snow/20 pl-4">
                  {item.links.map((link) => (
                    <li key={link.name}><Link to={link.to} {...(link.hash ? { hash: link.hash } : {})} onClick={onClose} aria-current={!link.hash && pathname === link.to ? 'page' : undefined} className={`flex min-h-11 w-fit items-center text-lg text-snow/85 hover:text-snow aria-[current=page]:text-brand-on-dark ${focusRingClass}`}>{link.name}</Link></li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto pt-10"><p className="mb-5 text-sm text-snow/70">Nationwide / Remote</p><Button variant="site" size="site" type="button" onClick={() => { onClose(); onStartProject(); }} className={`w-full ${pillClass} ${pillTone.brand}`}>Start a project <Arrow /></Button><div className="mt-5 flex flex-col items-start gap-4"><SecondaryCtas dark onNavigate={onClose} /></div></div>
    </div>
  </div>;
}
