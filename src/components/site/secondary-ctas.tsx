import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "./brand";
import { INTRO_CALL_URL } from "@/lib/site";

export function SecondaryCtas({ dark = false, onNavigate }: { dark?: boolean; onNavigate?: () => void }) {
  const color = dark ? "text-snow focus-visible:outline-snow" : "text-ink";
  return <>
    <Button asChild variant="site" size="site" className={`min-h-11 gap-3 whitespace-normal rounded-full border px-5 py-3 text-xs font-bold uppercase ${dark ? "border-snow/40" : "border-ink/30"} ${color}`}>
      <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" onClick={onNavigate} aria-label="Book a 15-min intro call (opens Calendly in a new tab)">Book a 15-min intro call <Arrow /></a>
    </Button>
    <Button asChild variant="site" size="site" className={`min-h-11 gap-3 whitespace-normal text-xs font-bold uppercase underline decoration-brand underline-offset-8 ${color}`}>
      <Link to="/contact" hash="contact-intro" onClick={onNavigate}>Get a free site teardown <Arrow /></Link>
    </Button>
  </>;
}