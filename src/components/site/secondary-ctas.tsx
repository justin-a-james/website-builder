import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "./brand";
import { useSiteInquiry } from "./layout";
import { pillClass, pillTone, textLinkHoverClass } from "./styles";

type CtaProps = { dark?: boolean; onNavigate?: () => void };
const tone = (dark: boolean) => (dark ? "text-snow focus-visible:outline-snow" : "text-ink");
const textLink = `min-h-11 gap-3 whitespace-normal text-xs font-bold uppercase ${textLinkHoverClass}`;

/** "Request an intro call" opens the shared inquiry form: an outlined pill by default, or a plain text link beside a primary button. */
export function IntroCallLink({ dark = false, text = false, onNavigate }: CtaProps & { text?: boolean }) {
  const openInquiry = useSiteInquiry();
  const shape = text ? `${textLink} ${tone(dark)}` : `whitespace-normal ${pillClass} ${dark ? pillTone.outlineOnDark : pillTone.outline}`;
  return (
    <Button variant="site" size="site" type="button" onClick={() => { onNavigate?.(); openInquiry(); }} className={shape}>Request an intro call <Arrow /></Button>
  );
}

export function SecondaryCtas({ dark = false, onNavigate }: CtaProps) {
  return <>
    <IntroCallLink dark={dark} {...(onNavigate ? { onNavigate } : {})} />
    <Button asChild variant="site" size="site" className={`${textLink} ${tone(dark)}`}>
      <Link to="/contact" hash="contact-intro" onClick={onNavigate}>Get a free site teardown <Arrow /></Link>
    </Button>
  </>;
}
