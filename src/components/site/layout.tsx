import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { SiteHeader } from "./header";
import { MobileMenu } from "./mobile-menu";
import { SiteFooter } from "./footer";
import { InquiryModal } from "./inquiry-modal";

const SiteInquiryContext = createContext<((notes?: string) => void) | null>(null);
/** Opens the shared inquiry form with the given text already in "How can we help?". */
export function useSiteInquiryWithText(): (notes: string) => void {
  const open = useContext(SiteInquiryContext);
  if (!open) throw new Error("Inquiry controls must be inside SiteLayout");
  return open;
}
/** Opens the shared inquiry form empty. Safe to pass straight to onClick. */
export function useSiteInquiry(): () => void {
  const open = useSiteInquiryWithText();
  return () => open("");
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryNotes, setInquiryNotes] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const inquiryOpenerRef = useRef<HTMLElement | null>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };
  const startProject = (notes?: string) => {
    setInquiryNotes(typeof notes === "string" ? notes : "");
    inquiryOpenerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setInquiryOpen(true);
  };
  return (
    <SiteInquiryContext.Provider value={startProject}>
    <div id="top" className="relative overflow-x-clip bg-paper text-ink">
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader menuOpen={menuOpen} menuButtonRef={menuButtonRef} onStartProject={() => startProject()} onOpenMenu={() => setMenuOpen(true)} />
      <main id="main" tabIndex={-1} className="bg-paper text-ink outline-none">{children}</main>
      <SiteFooter onStartProject={() => startProject()} />
      {menuOpen && <MobileMenu onClose={closeMenu} onStartProject={() => startProject()} />}
      {inquiryOpen && <InquiryModal initialNotes={inquiryNotes} onClose={() => setInquiryOpen(false)} onRestoreFocus={() => inquiryOpenerRef.current?.focus()} />}
    </div>
    </SiteInquiryContext.Provider>
  );
}