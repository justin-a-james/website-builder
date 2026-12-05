import { Link } from "@tanstack/react-router";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { containerClass } from "./cards";
import { focusRingClass, textLinkHoverClass } from "./styles";

// Same look as the site's text links; the display is set per placement so one copy can hide per breakpoint.
const barLinkClass = `min-h-11 shrink-0 items-center gap-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] ${textLinkHoverClass} ${focusRingClass}`;

type Tone = "paper" | "cream" | "ink" | "brand";
type ChapterLink = { to: "/process" | "/work" | "/insights"; label: string };

const tones: Record<Tone, { section: string; bar: string; eyebrow: string; link: string }> = {
  paper: { section: "bg-paper text-ink", bar: "border-ink/15 bg-paper", eyebrow: "text-brand-text", link: "text-ink" },
  cream: { section: "bg-cream text-ink", bar: "border-ink/15 bg-cream", eyebrow: "text-brand-text", link: "text-ink" },
  ink: { section: "bg-ink text-snow", bar: "border-snow/20 bg-ink", eyebrow: "text-brand-on-dark", link: "text-snow" },
  brand: { section: "bg-brand text-snow", bar: "border-snow/40 bg-brand", eyebrow: "text-snow", link: "text-snow" },
};

/** Vertical rhythm for a section's content below the hero: 48px on phones, 80px on desktop. */
export const sectionSpacingClass = "py-12 lg:py-20";

function BarLink({ link, className }: { link: ChapterLink; className: string }) {
  return <Link to={link.to} className={`${barLinkClass} ${className}`}>{link.label} <span aria-hidden="true">→</span></Link>;
}

/**
 * A homepage section led by a slim "chapter bar": eyebrow and heading on the left, an optional
 * link on the right. The bar sticks under the header while its section is on screen. On phones
 * the link moves to the end of the section so the bar stays one slim row.
 */
export function ChapterSection({ tone, eyebrow, title, headingId, link, bleed = false, linkOnPhones = true, children, ...section }: {
  tone: Tone; eyebrow: string; title: string; headingId: string; link?: ChapterLink;
  /** Let the content run edge to edge; it then applies containerClass to its own parts. */
  bleed?: boolean;
  /** Repeat the bar link at the end of the section on phones. Turn off when the content ends with its own link there. */
  linkOnPhones?: boolean;
  children: ReactNode;
} & Omit<ComponentPropsWithRef<"section">, "title" | "className" | "children">) {
  const t = tones[tone];
  return (
    <section aria-labelledby={headingId} {...section} className={t.section}>
      <div className={`chapter-bar border-y ${t.bar}`}>
        <div className={`${containerClass} flex min-h-[54px] items-center justify-between gap-6 py-1.5 lg:min-h-[86px]`}>
          <div className="min-w-0">
            <p className={`text-xs font-bold uppercase tracking-[0.2em] lg:mb-1 ${t.eyebrow}`}>{eyebrow}</p>
            <h2 id={headingId} className={`text-lg font-semibold leading-tight tracking-[-0.045em] sm:text-2xl lg:text-3xl`}>{title}</h2>
          </div>
          {link && <BarLink link={link} className={`hidden sm:inline-flex ${t.link}`} />}
        </div>
      </div>
      <div className={`${bleed ? "" : containerClass} ${sectionSpacingClass}`}>
        {children}
        {link && linkOnPhones && <BarLink link={link} className={`mt-8 inline-flex sm:hidden ${t.link}`} />}
      </div>
    </section>
  );
}
