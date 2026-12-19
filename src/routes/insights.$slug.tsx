import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Arrow } from "@/components/site/brand";
import { eyebrowClass, InsightCard, sectionHeadingClass, textLinkClass } from "@/components/site/cards";
import { useSiteInquiry } from "@/components/site/layout";
import { SecondaryCtas } from "@/components/site/secondary-ctas";
import { findInsight, INSIGHT_AUTHOR, insightBreadcrumbSchema, insightPath, insights, insightSchema, movedInsightSlugs } from "@/lib/insights";
import { insightShareImage } from "@/lib/share-images";
import { jsonLd, pageHead, siteContextFrom } from "@/lib/site";

export const Route = createFileRoute("/insights/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const moved = movedInsightSlugs[params.slug];
    if (moved) throw redirect({ to: "/insights/$slug", params: { slug: moved }, statusCode: 301 });
    const insight = findInsight(params.slug);
    if (!insight) throw notFound();
    return { insight };
  },
  head: ({ loaderData, matches }) => {
    const insight = loaderData?.insight;
    if (!insight) return { meta: [{ title: "Article not found | MOD 12" }, { name: "robots", content: "noindex" }] };
    const site = siteContextFrom(matches);
    const image = insightShareImage(insight.slug);
    return {
      ...pageHead(insightPath(insight.slug), `${insight.title} | MOD 12`, insight.summary, site, {
        type: "article",
        ...(insight.publishedAt ? { publishedTime: insight.publishedAt } : {}),
        ...(image ? { image: { url: image, alt: `${insight.title} — article artwork` } } : {}),
      }),
      scripts: [jsonLd(insightSchema(insight, site.origin)), jsonLd(insightBreadcrumbSchema(insight, site.origin))],
    };
  },
  component: InsightArticle,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleShell({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section data-hero className="relative min-h-[70vh] bg-paper px-5 pb-24 pt-44 text-ink sm:px-8 lg:px-14 lg:pt-56">
      <p className={`${eyebrowClass} text-brand-text`}>{label}</p>
      <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl">{title}</h1>
      <p className="mt-9 max-w-xl border-t border-ink/15 pt-6 text-lg leading-relaxed text-ink/80">{text}</p>
      <Link to="/insights" className={`${textLinkClass} mt-6 text-ink`}>All insights <span aria-hidden="true">→</span></Link>
    </section>
  );
}

function ArticleNotFound() {
  return <ArticleShell label="404 · Article not found" title="No article here." text="This article doesn't exist or has moved. The full list is on the Insights page." />;
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return <ArticleShell label="Something went wrong" title="This article didn't load." text="Please try again, or go back to the Insights page." />;
}

function InsightArticle() {
  const { insight } = Route.useLoaderData();
  const startProject = useSiteInquiry();
  const others = insights.filter((other) => other.slug !== insight.slug);
  return (
    <>
      <article aria-labelledby="article-title">
        <header data-hero className="relative px-5 pb-14 pt-44 sm:px-8 lg:px-14 lg:pb-20 lg:pt-56">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-[0.14em] text-ink/80">
            <Link to="/insights" className="inline-flex min-h-11 items-center gap-2 underline decoration-brand underline-offset-8"><span aria-hidden="true">←</span> All insights</Link>
          </nav>
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/80"><span aria-hidden="true" className="h-px w-10 bg-brand" />{insight.kicker}</p>
          <h1 id="article-title" className="max-w-4xl text-4xl font-semibold leading-[1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">{insight.title}</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/80">{insight.summary}</p>
          <p className="mt-8 flex max-w-2xl flex-wrap gap-x-3 gap-y-1 border-t border-ink/15 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink/80">
            <span>By {INSIGHT_AUTHOR}</span>
            {insight.publishedAt && insight.publishedLabel && <>
              <span aria-hidden="true">·</span>
              <span>Published <time dateTime={insight.publishedAt}>{insight.publishedLabel}</time></span>
            </>}
            <span aria-hidden="true">·</span>
            <span>{insight.readTime}</span>
          </p>
        </header>

        <div className="grid gap-12 bg-cream px-5 py-16 text-ink sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24 lg:px-14 lg:py-24">
          <nav aria-labelledby="article-contents-heading" className="self-start lg:sticky lg:top-28">
            <h2 id="article-contents-heading" className={`${eyebrowClass} text-brand-text`}>In this article</h2>
            <ol className="border-t border-ink/15">
              {insight.sections.map((section, index) => (
                <li key={section.id} className="border-b border-ink/15">
                  <a href={`#${section.id}`} className="grid min-h-11 grid-cols-[2rem_minmax(0,1fr)] items-center gap-2 py-2 text-sm font-semibold leading-snug hover:underline hover:decoration-brand hover:underline-offset-4">
                    <span aria-hidden="true" className="text-xs text-ink/80">{String(index + 1).padStart(2, "0")}</span>{section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-2xl">
            {insight.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mb-12 scroll-mt-28 last:mb-0">
                <h2 id={`${section.id}-heading`} className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 max-w-prose text-lg leading-relaxed text-ink/80">{paragraph}</p>)}
                {section.list && <ul className="mt-5 max-w-prose space-y-3 text-base leading-relaxed text-ink/80">
                  {section.list.map((item) => <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4"><span aria-hidden="true" className="mt-[0.75em] h-[2px] w-5 bg-brand" />{item}</li>)}
                </ul>}
              </section>
            ))}
          </div>
        </div>
      </article>

      <section aria-labelledby="article-next-heading" className="bg-ink px-5 py-20 text-snow sm:px-8 lg:px-14 lg:py-28">
        <p className={`${eyebrowClass} text-brand-on-dark`}>Next step</p>
        <h2 id="article-next-heading" className={`${sectionHeadingClass} max-w-3xl`}>Have a project in mind?</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-snow/80">Tell us what you're building. You'll hear back within two working days, and a scoping call follows from there.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button variant="site" size="site" onClick={startProject} className="min-h-11 rounded-full bg-snow px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-ink focus-visible:outline-snow motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">Start a project <Arrow /></Button>
          <SecondaryCtas dark />
        </div>
      </section>

      <section aria-labelledby="article-more-heading" className="px-5 py-20 text-ink sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="article-more-heading" className={sectionHeadingClass}>Keep reading.</h2>
          <Link to="/insights" className={`${textLinkClass} text-ink`}>All insights <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="grid gap-6 md:grid-cols-2">
          {others.map((other) => <li key={other.slug} className="flex"><InsightCard insight={other} /></li>)}
        </ul>
      </section>
    </>
  );
}
