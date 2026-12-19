# Remove all public prices
- [x] Removed every price, minimum, budget range and budget question from pages, FAQs, forms, metadata, mockups and Insights; scanned all 15 pages.
- [x] Pricing article renamed "What a custom website includes" at /insights/what-a-custom-website-includes, with the old address redirecting.
- [x] /services#faqs: five non-price FAQs beside a "How can we help?" box that hands its text to the shared form (help text, name, email only).

# Focused simplification
- [x] Hero: no eyebrow or availability line, shorter copy, Start a project plus a quiet Explore our work link, slightly darker overlay.
- [x] Menu: four sentence-case categories (Who we are, What we do, Our work, Our thinking) on desktop and mobile.
- [x] Homepage: hero, work, services, why us, insights, footer; process detail stays on /process, all FAQs moved to the Services page.
- [ ] Waiting on the owner: inquiry delivery by email is still not set up (the form falls back to the visitor's email app).

# Homepage reorder and case studies
- [x] Homepage: hero, Selected work, What we do best, Why MOD 12 with Who we build for, From kickoff to launch, Pricing & FAQs, Inside MOD 12, then the footer CTA. Testimonials omitted: none supplied.
- [x] Three case studies with drawn desktop and mobile mockups and a story page each at /work/[slug]; the tax firm and fitness brand are labeled concept designs.
- [x] Hero refinements, "Request an intro call" opens the inquiry form, Calendly and LinkedIn placeholders removed, $15k moved to Pricing & FAQs.

# Homepage hero video
- [x] Use the uploaded video and poster in the existing hero artwork position; poster only below 768px and for reduced motion.
- [x] Verified playback, poster-only fallbacks with no video requests, live preference changes, parallax and no horizontal overflow at 1280/768/375px; all 40 tests pass and automatic build is clean.

# Homepage consolidation
- [x] Six blocks: hero, intro band with the audience row, What we do with the how-we-work carousel under a hairline, Work slider, three Insights cards, About.
- [x] Verified six blocks, carousel controls on the dark band, services toggle, 1280/768/375px with no horizontal overflow, 37 tests.

# About block, footer and polish pass
- [x] About as a portrait-left block with a Start a project pill; four-column footer on the shared column; one pill style and hover-underline text links from styles.ts.
- [x] Verified pills (600 weight, 44px), About and footer layouts, link tap targets, 1280/768/375px with no horizontal overflow, 37 tests.

# Selected Work peek slider
- [x] Homepage Selected Work as a scroll-snap slider with a peeking next slide, progress bar, counter, round buttons and an Explore more work link; /work grid unchanged.
- [x] Verified buttons, arrow keys, scroll-driven counter, reduced motion, 1280/768/375px with no horizontal overflow, 37 tests.

# Chapter bars, Insights grid and page rhythm
- [x] Sticky chapter bars on the five homepage sections, single-link Insights cards in a 3/2/1 grid, 1400px content column with 24/48px side padding and 48/80px section spacing.
- [x] Verified sticky bars with the header shown and hidden, card sizes and navigation, 1280/768/375px with no horizontal overflow, 37 tests.

# Enterprise-style header, hero and transition band
- [x] Slim hide-on-scroll header with keyboard-accessible Services and Insights panels; full-bleed hero with left-half content; ink point-of-view band with three pill links.
- [x] Verified panels (hover, keyboard, Esc), scroll hide/show, reduced motion, hero inquiry opening, 1280px and 375px with no horizontal overflow, 37 tests.

# Footer and legal pages
- [x] Add Privacy Policy and Terms drafts, footer legal links, a configurable LinkedIn placeholder and Back to top; retain service anchors, project CTA and contact email without changing the inquiry form.
- [x] Verify both legal pages, every footer link, desktop/375px layouts, 37 route/regression tests and automatic build.

# Distinct card graphics
- [x] Replace repeated process/principle artwork with six distinct diagrams and Insights artwork with three article-specific typographic posters; keep swirl art in the hero only.
- [x] Verified decorative accessibility, fixed 176px graphic heights, six distinct carousel diagrams, expansion and article navigation, desktop/375px layouts without overflow, all 30 regression tests and automatic build. Contact-form work remains deferred at the user's request.

# MOD 12 group identity
- [x] Remove the featured project and replace its Work link with Contact.
- [x] Replace personal and local-location claims with MOD 12's nationwide group identity.
- [x] Verify all four pages, mobile navigation, 375px overflow, 17 tests and automatic build; commit changes.

# Case-study layout
- [x] Replace shared Work presentation with up to three case-study cards, desktop/mobile screenshot slots, deliverables and unfilled result fields.
- [x] Keep MOD 12 first, add editable Lighthouse/tech-stack data and two clearly marked client placeholders; remove decorative artwork and its caption.
- [x] Verify all 30 tests, automatic build, desktop/375px layout and shared Work page; commit.

# Homepage About rebuild
- [x] Keep the red band and headline; add two-column bio/portrait placeholders and three unfilled credentials without invented personal facts.
- [x] Verify desktop/375px presentation with no overflow, all 30 tests and automatic build; commit.

# Secondary CTAs
- [x] Add shared booking-placeholder and contact teardown links to hero, footer and mobile menu; retain primary project buttons and label the large footer CTA.
- [x] Verify booking and teardown links, hero/footer modal opening and focus restoration, desktop/375px layout, all 30 tests and automatic build; commit.

# Accessibility review follow-up
- [x] Correct visual validation focus order and Scope error attributes.
- [x] Improve small brand text on ink (measured 5.47:1) and remove mismatched button focus offsets.
- [x] Add actual SiteLayout opener restoration regression coverage; all 17 tests and automatic build pass. Verify desktop/mobile validation order, Scope attributes, hero/footer opener restoration and keyboard-visible outlines.

# Homepage conversion
- [x] Add hero inquiry CTA and services link, process strip, shared pricing signal and accessible FAQs with structured data.
- [x] All 16 tests and automatic build pass; verify desktop/mobile hero modal and focus restoration, section order, pricing, accordion keyboard controls, structured data and reduced motion.

# Accessibility and bug fixes
- [x] Improve inquiry focus, scroll locking, labels, validation, announcements and bounded email fallback.
- [x] Fix small-text contrast, reduced motion, menu labeling and unpublished metadata.
- [x] Run all 14 regression tests and verify desktop/mobile keyboard flows, opener focus restoration and actual submit-to-fallback (1798-character URL); automatic build passes.

# Navigation and SEO
- [x] Add Services and Contact pages and real-page navigation.
- [x] Add active links, pinned header, skip link, accessible drawer, footer navigation and branded 404.
- [x] Expand page metadata, ProfessionalService, WebSite, BreadcrumbList and Service structured data, and performance signals without changing inquiry behavior.
- [x] Verify routing tests and desktop/mobile navigation, focus handling, menu scroll lock, metadata uniqueness and shared inquiry opening.
- [x] Extract shared header, drawer, footer and unchanged inquiry modal.
- [x] Add About page with approved content and navigation.
- [x] Add route metadata, Organization data and branded 1200×630 share artwork.
- [x] Add About routing test and verify desktop/mobile flows and build status.
- [ ] Complete public URL, absolute SEO URLs, /sitemap.xml server route listing /, /services, /work, /process, /insights, /about and /contact, and robots Sitemap directive (blocked: not published; sitemap installation requires a public origin). Static robots.txt contains a clear TODO.

# Homepage publication content
- [x] Replace Selected work with the previously approved in-house project and decorative artwork.
- [x] Replace carousel placeholders with approved process and principle content, preserving all controls and motion.
- [x] Replace About stat placeholders with one point of contact and two-working-day reply facts.
- [x] No tests asserted placeholders; all 17 tests and automatic build pass. Verify headings, links, desktop/mobile carousel controls, 375px overflow and placeholder-free content in the browser.

# Homepage polish
- [x] Scroll reveals stay fully visible by default and finish at full opacity; hero spacing tightened; inline services toggle; hero trust strip.
- [x] 18 tests and automatic build pass; desktop, reduced-motion and 375px phone checks (overflow, one-card carousel, menu) pass in the browser.

# Process page, services and FAQ
- [x] Add /process with metadata, structured data, route test and links from nav, homepage process section and footer.
- [x] Add Starting points to /services and list all six services there.
- [x] Show the six FAQs with their structured data on /contact.
- [x] Desktop and 375px mobile, nav active states, footer links and inquiry modal verified in the browser; 21 tests and automatic build pass.

# Insights, Work, audiences, restraint and footer
- [x] Add /insights with three grounded articles, a homepage "Our thinking" teaser, nav link, metadata, structured data and route test.
- [x] Add /work and a homepage "Selected work" section with one in-house story (the MOD 12 website, confirmed by the user) and a reserved client slot.
- [x] Add the "Who we work with" strip to the homepage and /about.
- [x] Red only as an accent outside the homepage About band; calmer H2 sizes; higher body contrast; capped paragraph widths.
- [x] Rework the footer into Services, Company and Contact columns; add Insights and Work to header and mobile menu.
- [x] 28 tests and automatic build pass; desktop, 1024px, 800px and 375px checks (overflow, nav active states, footer links, Insights cards, Work slot, inquiry modal) pass in the browser.

# Insights article pages
- [x] Give each Insights article its own page at /insights/[slug] with full content, contents list, byline, publish date, calculated read time and closing CTA; link index and homepage cards to them.

# Launch polish
- [x] Homepage title, relative canonical and og:url on every page, brand favicon; share-image tags stay off until the public URL is set (waits on publication).
- [x] Carousel renders without a first-paint fade or layout swap; reveal and hero entrances shortened; small hero labels darkened to pass AA.
- [ ] "Edit with Lovable" badge: a project setting, not code; left for the owner to switch off.
