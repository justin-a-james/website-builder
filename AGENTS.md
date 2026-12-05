<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Site architecture
- Gate hero video mounting until hydration and only at >=768px without reduced motion; use the uploaded poster otherwise to avoid unwanted downloads and autoplay.
- Share secondary call and teardown CTAs through src/components/site/secondary-ctas.tsx and keep the booking URL in site configuration so destinations stay consistent.
- Share the header, mobile drawer, footer and single inquiry modal through SiteLayout around the root Outlet so every page uses the same interactions.
- Keep inquiry-modal extraction behavior-identical and leave src/lib/inquiry.ts untouched during presentation changes.
- Use the site's neutral Button variant and size for existing controls so extraction preserves their original appearance.
- Use a brand-colored outline for site Button focus indicators so the shared variant works on both light and dark sections without offset halos.
- Centralize public URL and leaf metadata in src/lib/site.ts; emit self-referencing canonical and og:url as relative paths until the public URL is set, and defer absolute image tags and sitemap setup rather than use preview URLs.
- Render every carousel card on the server and choose the visible ones with breakpoint classes, animating only after a slide change, so nothing swaps or fades in on first paint.
- Keep one main landmark in SiteLayout; content routes return sections and share its inquiry context rather than create another modal.
- Share service content through src/lib/services.ts so the home teaser, full services page and structured data stay aligned.
- Keep the header a fixed slim bar that hides on scroll down and returns on scroll up, except while a panel is open, focus is inside or reduced motion is preferred; manage drawer keyboard focus and body scrolling independently of inquiry behavior.
- Build desktop mega-menu panels in header.tsx from shared services, insights and offer data, each behind an aria-expanded toggle beside its nav link, so panels match their pages.
- Style every CTA and text link from src/components/site/styles.ts (pillClass with a pillTone, textLinkClass) so pills keep one shape and links underline only on hover.
- Lead homepage sections with ChapterSection (chapter-bar.tsx) and wrap band content in containerClass; keep overflow-hidden off SiteLayout, or the sticky chapter bars stop sticking.
- Use Radix dialog primitives for inquiry focus containment and dismissal, with SiteLayout restoring the captured opener; keep sending logic unchanged to preserve delivery behavior.
- Keep bounded mailto fallback construction in a browser-safe inquiry-form helper so failure paths share one encoding implementation.
- Share pricing, homepage process and FAQs through project-offer data, deriving FAQ structured data from the displayed entries so offer changes stay consistent.
- Keep scroll reveals visible by default and play only a short one-off entrance animation on entry, so observer or script failures never leave content faded.
- Build the Services page and Service structured data from allServices in src/lib/services.ts so they always match the homepage toggle.
- Derive the /process page and its HowTo structured data from the shared inquiry steps in project-offer data; show the FAQ accordion and FAQPage data together on /contact.
- Serve each Insights article at /insights/$slug from src/lib/insights.ts (insights.index.tsx lists them), with read time derived from word count and specific claims limited to approved offer data.
- Keep Insights articles, the Work story and the audience lines as data in src/lib (insights, work, audiences) built from the shared offer and services copy, so no page states a claim the approved data lacks.
- Render Insights cards, the audience strip (/about) and the audience row (homepage intro band) from src/components/site/cards.tsx; share ProjectScreens between the /work grid (work-projects.tsx) and the homepage scroll-snap slider (work-slider.tsx), whose controls only read and set scroll position.
- Keep case-study fields in src/lib/work.ts, with null for unfilled screenshots, scores, stack and results; cap the shared presentation at three projects to avoid invented evidence or extra slots.
- List header and mobile-menu links from src/components/site/nav.ts, and show the desktop nav from the lg breakpoint so six links never crowd the header.
- Use brand red only as an accent (rules, links, buttons) outside the homepage About band; section backgrounds alternate ink, paper and cream.
- Share decorative card diagrams and article-keyed typographic posters through card-graphics.tsx in fixed-size boxes with semantic color tokens, so cards never wait on image loading and artwork stays consistent across pages.
- Keep the homepage to six blocks (hero, intro band with audiences, What we do with the how-we-work carousel, Work, Insights, About), one background per block, joining merged content with a hairline rather than a new section, so the page stays uncluttered.
