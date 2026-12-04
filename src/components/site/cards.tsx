import { Link } from "@tanstack/react-router";
import heroSpeed from "@/assets/hero-speed.jpg";
import heroSpeedAlt from "@/assets/hero-speed-alt.jpg";
import { audiences } from "@/lib/audiences";
import { INSIGHT_TYPE, type Insight } from "@/lib/insights";

const artwork = [heroSpeed, heroSpeedAlt, heroSpeed];
export const eyebrowClass = "mb-4 text-xs font-bold uppercase tracking-[0.2em]";
export const sectionHeadingClass = "text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl";
export const textLinkClass = "inline-flex min-h-11 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] underline decoration-brand underline-offset-8";

/** The one card pattern for Insights: artwork, kicker, title, then a type + read time meta line. */
export function InsightCard({ insight, index, headingLevel: Heading = "h3" }: { insight: Insight; index: number; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-ink/10 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
      <img src={artwork[index % artwork.length]} alt="" width={1600} height={800} loading="lazy" decoding="async" className="h-44 w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-text">{insight.kicker}</p>
        <Heading className="text-2xl font-semibold leading-tight tracking-[-0.03em]">
          <Link to="/insights" hash={insight.slug} className="outline-none after:absolute after:inset-0 group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{insight.title}</Link>
        </Heading>
        <p className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80">{INSIGHT_TYPE} · {insight.readTime}</p>
      </div>
    </article>
  );
}

/** Who we work with: the three approved audiences, one existing line each. */
export function AudienceStrip({ headingId }: { headingId: string }) {
  return (
    <section aria-labelledby={headingId} className="border-y border-ink/15 bg-paper px-5 py-16 text-ink sm:px-8 lg:px-14 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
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

