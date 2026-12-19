import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbSchema, jsonLd, pageHead, siteContextFrom } from "@/lib/site";
import { AudienceStrip } from "@/components/site/cards";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: ({ matches }) => ({ ...pageHead("/about", "About MOD 12 — A Nationwide Web Design & Development Group", "Meet MOD 12, a web design and development group with members across the country. Direct collaboration, thoughtful web design and performance-minded development for businesses everywhere.", siteContextFrom(matches)), scripts: [jsonLd(breadcrumbSchema('/about', 'About', siteContextFrom(matches).origin))] }),
  component: About,
});

const principles = [
  { title: "Direct collaboration", text: "Work directly with MOD 12 from the first conversation to launch." },
  { title: "Fast, clear communication", text: "Straight answers, clear next steps and timely updates. Less back-and-forth. More forward motion." },
  { title: "Built to perform. Ready to be found.", text: "Performance and search are part of the plan from day one, not a checklist saved for the finish line." },
  { title: "You own everything", text: "Your code, content and accounts are yours at launch. No lock-in. Just a solid foundation to move forward." },
];

function About() {
  return (
    <>
      <section data-hero className="relative px-5 pb-20 pt-44 sm:px-8 sm:pb-24 lg:px-14 lg:pb-32 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span className="h-px w-10 bg-brand" />About MOD 12</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">One group.<br />Across the country.<br /><span className="text-brand">Real momentum.</span></h1>
          <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">A web design and development group with members across the country. For small businesses, startups and established brands ready to move forward.</p>
        </div>
      </section>
      <section className="bg-cream px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-text">Who's behind it</p><h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">MOD 12.</h2></div>
          <p className="max-w-2xl self-center border-l-2 border-brand pl-6 text-2xl font-medium leading-relaxed sm:text-3xl">MOD 12 brings together a group living across the country, working together on web design and development for clients anywhere.</p>
        </div>
      </section>
      <AudienceStrip headingId="about-audiences-heading" />
      <section className="bg-ink px-5 py-24 text-snow sm:px-8 lg:px-14 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-on-dark">How we work</p><h2 className="max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl">Less friction.<br />More progress.</h2></div>
          <div className="border-t border-snow/20">{principles.map(({ title, text }) => <article key={title} className="grid gap-5 border-b border-snow/20 py-8 sm:grid-cols-2 sm:py-10"><h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3><p className="text-sm leading-relaxed text-snow/80">{text}</p></article>)}</div>
        </div>
      </section>
    </>
  );
}