import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { audiences } from "@/lib/audiences";
import { INSIGHT_TYPE, type Insight } from "@/lib/insights";
import { InsightGraphic } from "./card-graphics";

/** Page content column: about 1400px wide with 24px side padding on phones and 48px on desktop. Full-bleed bands put this inside. */
export const containerClass = "mx-auto w-full max-w-[1400px] px-6 lg:px-12";
export const eyebrowClass = "mb-4 text-xs font-bold uppercase tracking-[0.2em]";
export const sectionHeadingClass = "text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl";
export { textLinkClass } from "./styles";

/**
 * The one card pattern for Insights. The whole card is a single link: title, summary and meta
 * first, then the article's 3:2 poster with its format chip. Equal height in any grid row.
 */
export function InsightCard({ insight, headingLevel: Heading = "h3" }: { insight: Insight; headingLevel?: "h2" | "h3" }) {
  const id = useId();
  return (
    <Link to="/insights/$slug" params={{ slug: insight.slug }} aria-labelledby={`${id}-title`} aria-describedby={`${id}-summary ${id}-meta`} className="group flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-ink/15 bg-cream text-ink outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1">
      <div className="flex flex-1 flex-col p-6">
        <Heading id={`${id}-title`} className="text-2xl font-semibold leading-tight tracking-[-0.03em] group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{insight.title}</Heading>
        <p id={`${id}-summary`} className="mt-4 line-clamp-4 text-sm leading-relaxed text-ink/80">{insight.summary}</p>
        <p id={`${id}-meta`} className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80"><span className="font-bold text-brand-text">{insight.kicker}</span> · {insight.readTime}</p>
      </div>
      <div className="relative aspect-[3/2] border-t border-ink/15">
        <InsightGraphic slug={insight.slug} className="h-full w-full" />
        <span className="absolute left-3 top-3 rounded-sm border border-ink/15 bg-cream px-2 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-[0.14em] text-ink">{INSIGHT_TYPE}</span>
      </div>
    </Link>
  );
}

/** The audiences as one quiet row for a dark band (the homepage intro), under the band's hairline. */
export function AudienceRow({ headingId }: { headingId: string }) {
  return (
    <div role="group" aria-labelledby={headingId} className="grid gap-x-10 gap-y-6 lg:grid-cols-4">
      <div>
        <p className={`${eyebrowClass} text-brand-on-dark`}>Who we work with</p>
        <h3 id={headingId} className="text-lg font-semibold tracking-[-0.03em]">Ready to move forward.</h3>
      </div>
      <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-3 lg:col-span-3">
        {audiences.map((audience) => (
          <li key={audience.name}>
            <h4 className="text-sm font-semibold">{audience.name}</h4>
            <p className="mt-1 text-sm leading-relaxed text-snow/80">{audience.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Who we work with: the three approved audiences, one existing line each. `contained` applies the homepage content column. */
export function AudienceStrip({ headingId, contained = false }: { headingId: string; contained?: boolean }) {
  return (
    <section aria-labelledby={headingId} className={`border-y border-ink/15 bg-paper text-ink ${contained ? "py-12 lg:py-20" : "px-5 py-16 sm:px-8 lg:px-14 lg:py-20"}`}>
      <div className={`grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 ${contained ? containerClass : ""}`}>
        <div>
          <p className={`${eyebrowClass} text-brand-text`}>Who we work with</p>
          <h2 id={headingId} className={`${sectionHeadingClass} max-w-md`}>Ready to move forward.</h2>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3">
          {audiences.map((audience) => (
            <li key={audience.name} className="border-t-2 border-brand pt-5">
              <h3 className="text-xl font-semibold tracking-[-0.03em]">{audience.name}</h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink/80">{audience.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

