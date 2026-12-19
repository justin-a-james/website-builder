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
- Share the secondary CTAs through src/components/site/secondary-ctas.tsx; "Request an intro call" opens the shared inquiry modal, so no outside booking link exists.
- Share the header, mobile drawer, footer and single inquiry modal through SiteLayout around the root Outlet so every page uses the same interactions.
- Keep inquiry-modal extraction behavior-identical and leave src/lib/inquiry.ts untouched during presentation changes.
- Use the site's neutral Button variant and size for existing controls so extraction preserves their original appearance.
- Use a brand-colored outline for site Button focus indicators so the shared variant works on both light and dark sections without offset halos.
- Centralize public URL and leaf metadata in src/lib/site.ts; emit self-referencing canonical and og:url as relative paths until the public URL is set, and defer absolute image tags and sitemap setup rather than use preview URLs.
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
- Derive the /process page and its HowTo structured data from the shared inquiry steps in project-offer data; render FAQs with FaqList (all on /contact with FAQPage data, a subset in the homepage pricing block).
- Serve each Insights article at /insights/$slug from src/lib/insights.ts (insights.index.tsx lists them), with read time derived from word count and specific claims limited to approved offer data.
- Keep Insights articles, case studies and audience lines as data in src/lib (insights, work, audiences), so no page states a claim the approved data lacks.
- Render Insights cards, the audience strip (/about) and the audience row (homepage Why band) from cards.tsx; share ProjectScreens between the /work list, /work/$slug stories and the homepage slider.
- Keep case studies in src/lib/work.ts (kind in-house or concept; concepts always labeled, never with results) and draw their desktop and mobile mockups as inline SVG in project-mockups.tsx, so no screenshot files or placeholders are needed.
- List header and mobile-menu links from src/components/site/nav.ts, and show the desktop nav from the lg breakpoint so six links never crowd the header.
- Use brand red only as an accent (rules, links, buttons); section backgrounds alternate dark ink with warm paper or cream. Concept-mockup palettes (tax-*, fit-*) stay inside the mockups.
- Share decorative card diagrams and article-keyed typographic posters through card-graphics.tsx in fixed-size boxes with semantic color tokens, so cards never wait on image loading and artwork stays consistent across pages.
- Homepage order: hero, Selected work, What we do best, Why MOD 12 with audiences, From kickoff to launch, Pricing & FAQs, Inside MOD 12; one ChapterSection each, no testimonials until real ones exist.
