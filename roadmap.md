# Launch follow-ups
- [x] A doubled leading slash now folds into the same single permanent redirect as trailing slashes and renamed pages (handled ahead of the framework in src/server.ts).
- [x] Legal drafts checked against the site; Terms now says "requesting" an intro call, since nothing is booked.
- [ ] Owner: confirm the production address (then set SITE_URL), choose inquiry email delivery, and have the legal drafts reviewed (business name, governing law, date).

# Homepage refinements
- [x] Added four distinct decorative red line icons to Why MOD 12.
- [x] Tightened service rows and kept the intro sticky on desktop.
- [x] Faded the hero artwork's bottom-right corner to ink and used the approved custom-website sentence on two balanced desktop lines.
- [x] Balanced footer link columns and moved legal links beside the copyright; confirmed visible keyboard focus.
- [x] Verified 1280/768/375px layouts with no overflow, keyboard controls and unchanged video/poster behavior; 55 tests and production build pass.

# Prelaunch audit (20 checks)
- [x] Audited the built site on every static route and every article and case-study page; fixed titles, share tags and images, preview noindex, robots and sitemap routes, unknown-address title, image formats and font-swap layout shift.
- [x] 51 tests pass; desktop and phone smoke, keyboard and lab loading checks run against the production build.
- [x] Follow-up: three long descriptions trimmed (132-149 chars), unverified article dates removed from pages and metadata, trailing-slash and renamed addresses fold into one 301 with the query kept, stylesheet cut from 102 to 55 KB (throttled phone LCP 3.25/2.65 s to 2.1/1.9 s); 55 tests pass.
- [ ] Add a real publish date per article in src/lib/insights.ts once confirmed.
- [ ] After the first publish: confirm HTTPS, response security headers, and the live robots.txt and sitemap.xml on the real address; set SITE_URL if a custom domain becomes the main address.
- [ ] SPF and DMARC for mod12.co: needs a DNS check once email sending is set up.

# Law firm concept branding
- [x] Named the fictional firm Alder & Vale; generated courthouse-inspired imagery and two logo concepts, using the column-and-scales logo.
- [x] Added the imagery and logo to both mockups; verified image loading, story navigation and no overflow at 1280/768/375px; 45 tests pass.

# Law firm portfolio replacement
- [x] Replace the in-house project with a clearly labeled law firm concept across the homepage, Work, story and related links; update both mockups.
- [x] Preserve the previous story address with a permanent redirect.
- [x] All 45 tests pass; verified homepage, Work, story, legacy redirect and no overflow at 1280/768/375px.

# Waiting on the owner
- [ ] Inquiry email delivery setup; preserve the existing email-app fallback meanwhile.
- [ ] Lovable badge publishing preference.
