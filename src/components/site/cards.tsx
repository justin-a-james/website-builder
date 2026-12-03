import { Link } from "@tanstack/react-router";
import heroSpeed from "@/assets/hero-speed.jpg";
import heroSpeedAlt from "@/assets/hero-speed-alt.jpg";
import { audiences } from "@/lib/audiences";
import { INSIGHT_TYPE, type Insight } from "@/lib/insights";
import { workStory } from "@/lib/work";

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

/** The single Work story slot, shared by the homepage and /work. */
export function WorkStory({ headingLevel: Heading = "h3", showLink = false }: { headingLevel?: "h2" | "h3"; showLink?: boolean }) {
  const Sub = Heading === "h2" ? "h3" : "h4";
  return (
    <article className="grid overflow-hidden rounded-[1.5rem] bg-cream text-ink ring-1 ring-ink/10 lg:grid-cols-2">
      <figure className="flex flex-col">
        <img src={heroSpeedAlt} alt="" width={1600} height={800} loading="lazy" decoding="async" className="h-56 w-full flex-1 object-cover lg:h-full" />
        <figcaption className="px-6 py-3 text-xs leading-relaxed text-ink/80">{workStory.artworkNote}</figcaption>
      </figure>
      <div className="p-6 sm:p-10">
        <p className="mb-4 inline-flex rounded-full border border-ink/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-text">{workStory.label}</p>
        <Heading className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{workStory.title}</Heading>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/80">{workStory.what}</p>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink/80">{workStory.processIntro}</p>
        <ol className="mt-6 border-t border-ink/15">
          {workStory.process.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-ink/15 py-4">
              <span className="font-mono text-xs leading-7 text-brand-text">0{index + 1}</span>
              <div><Sub className="text-lg font-semibold tracking-[-0.02em]">{item.title}</Sub><p className="mt-1 max-w-prose text-sm leading-relaxed text-ink/80">{item.text}</p></div>
            </li>
          ))}
        </ol>
        {showLink && <Link to="/work" className={`${textLinkClass} mt-6 text-ink`}>See the work page <span aria-hidden="true">→</span></Link>}
      </div>
    </article>
  );
}
