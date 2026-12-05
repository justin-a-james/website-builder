import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "./brand";
import { INTRO_CALL_URL } from "@/lib/site";

type CtaProps = { dark?: boolean; onNavigate?: () => void };
const tone = (dark: boolean) => (dark ? "text-snow focus-visible:outline-snow" : "text-ink");
const textLink = "underline decoration-brand underline-offset-8";

/** The intro-call booking link: an outlined pill by default, or a plain text link beside a primary button. */
export function IntroCallLink({ dark = false, text = false, onNavigate }: CtaProps & { text?: boolean }) {
  const shape = text ? textLink : `rounded-full border px-5 py-3 ${dark ? "border-snow/40" : "border-ink/30"}`;
  return (
    <Button asChild variant="site" size="site" className={`min-h-11 gap-3 whitespace-normal text-xs font-bold uppercase ${shape} ${tone(dark)}`}>
      <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" onClick={onNavigate} aria-label="Book a 15-min intro call (opens Calendly in a new tab)">Book a 15-min intro call <Arrow /></a>
    </Button>
  );
}

export function SecondaryCtas({ dark = false, onNavigate }: CtaProps) {
  return <>
    <IntroCallLink dark={dark} {...(onNavigate ? { onNavigate } : {})} />
    <Button asChild variant="site" size="site" className={`min-h-11 gap-3 whitespace-normal text-xs font-bold uppercase ${textLink} ${tone(dark)}`}>
      <Link to="/contact" hash="contact-intro" onClick={onNavigate}>Get a free site teardown <Arrow /></Link>
    </Button>
  </>;
}
