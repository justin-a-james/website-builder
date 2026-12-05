/** Shared class recipes so every call to action and text link on the site looks and behaves the same. */

/** Brand focus ring for links and custom controls (site Buttons already carry it). */
export const focusRingClass = "outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** The one pill: fully rounded, 600 weight, 44px tall, lifts slightly on hover unless reduced motion is on. Pair with a pillTone. */
export const pillClass = "min-h-11 gap-3 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5";
export const pillTone = {
  ink: "bg-ink text-snow",
  brand: "bg-brand text-snow focus-visible:outline-snow",
  /** Solid pill on the red About band, where a brand-colored ring would vanish. */
  inkOnBrand: "bg-ink text-snow focus-visible:outline-snow",
  outline: "border border-ink/30 text-ink",
  outlineOnDark: "border border-snow/40 text-snow focus-visible:outline-snow",
} as const;

/** Text links and text-style toggles: underline appears on hover only. */
export const textLinkHoverClass = "underline-offset-8 hover:underline hover:decoration-brand";
export const textLinkClass = `inline-flex min-h-11 items-center gap-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] ${textLinkHoverClass} ${focusRingClass}`;
