import type { ReactNode } from "react";

export const legalLinkClass = "font-semibold text-brand-text underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <section data-hero className="relative bg-paper px-5 pb-20 pt-44 text-ink sm:px-8 lg:px-14 lg:pb-24 lg:pt-56">
        <div aria-hidden="true" className="speed-line absolute right-0 top-0 h-full w-[42%] bg-brand" />
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-text"><span className="h-px w-10 bg-brand" />Website legal</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-8xl">{title}</h1>
          <div className="mt-9 flex max-w-2xl flex-col items-start gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="border-l-2 border-brand pl-4 text-sm font-bold uppercase tracking-[0.12em] text-ink">Draft: review before publishing</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/80">Prepared December 4, 2026</p>
          </div>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">{intro}</p>
        </div>
      </section>
      <section className="bg-paper px-5 py-16 text-ink sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div className="max-w-3xl">{children}</div>
      </section>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-ink/15 py-8 first:border-t-0 first:pt-0 sm:py-10">
      <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2 pl-5">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
