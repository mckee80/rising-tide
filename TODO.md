# Rising Tide Timber Frames

Family favor build for Jim, a timber framer in Reading, PA. Replaces the WordPress site at risingtidetimberframes.com. Audit and competitor analysis: `beacon-workspace/outreach/consults/rising-tide-timber-frames.md`.

## Confirm with the owner
Answers from the 2026-12-09 call are in `owner-interview-notes.md`. Still open:
- [ ] Phone and email to publish (site still shows the March draft's (484) 955-1587 and info@) [high] @client
- [ ] Mike's last name, and how each of them wants to be named and described on the site [high] @client
- [ ] Project details for the photos: type, town, year, size, species, joinery, duration, rough cost, problem solved (for 8-12 case studies) [high] @client
- [ ] Past clients willing to give a quote or review, ideally from those projects [med] @client
- [ ] Client OK to show each photographed project before launch; home page uses photo #259 (hero, barn frame; a car and road are visible at the edge), #25, #233, #76 (numbers from the photo contact sheets) [high] @client
- [ ] Which prices and timelines can be published (call numbers were ballpark; pergola "30 to 50" garbled) [med] @client
- [ ] Engineer's name: "Perry Built Consulting PLLC", Boise (spelling from the transcript) [low] @client
- [ ] Jim's frames-raised count (garbled: 75 or 200; Mike said about 300) [low] @client
- [ ] Remaining FAQ/process claims from the March draft: home timelines, "30% less wood", 3D renderings, SIPs efficiency, species list (pine? cedar types?) [med] @client
- [ ] New shop address when they find one, then add it back to `site.ts` and the GBP [med] @client

## Build
- [ ] Voice and content pass from `owner-interview-notes.md`: lead with custom detail, restoration, and the architect-builder role rather than hand-cut alone [high] @bl
- [x] Match the old WordPress site's colors, fonts, header, footer and buttons (dark heroes, cream for long reading, dark text on green for contrast)
- [ ] Old site's photo-and-text row layouts on home and service pages, during the content pass [med] @bl
- [ ] Replace the logo images taken from the old site (`public/images/logo-light.webp`, `logo-dark.png`) with Jim's source files; favicon and schema logo still use the template `logo.svg` [med] @bl [blocker: waiting on logo files]
- [ ] Restoration & Repair service page (confirmed: a large share of current work) [med] @bl
- [ ] Turn portfolio photos into project case-study pages [high] @bl
- [ ] Pages for pool houses, pergolas, entryways (only residences, trusses, barns, pavilions have pages) [med] @bl
- [ ] Process and pricing guidance page (cost drivers, lead times) [med] @bl
- [ ] Privacy policy page (contact form collects personal data; old /privacy-policy/ currently 404s) [med] @bl
- [ ] OG image (`public/images/og-image.jpg` 1200x630) [med] @bl
- [ ] Bump Astro to 7.4.x once Windows Smart App Control trusts the newer rolldown binary (7.4.14 pins rolldown 1.3.4, whose arm64 .node file was blocked locally on 2026-12-09) [low] @bl

## Launch
- [ ] Remove the placeholder Mulberry St address (`contact.address.full` in `site.ts`; shows in footer and contact page) or replace it with the new shop [high] @bl
- [ ] Netlify project named `rising-tide-timber` (or update `public/_redirects`), `staging` branch with branch deploys [high] @bl
- [ ] DNS cutover from the WordPress host (screenshot all records first, leave MX/TXT alone) [high] @both
- [ ] Search Console + GA4 (existing GA property GT-MBGFQ4V via Site Kit) [med] @bl
- [ ] Google Business Profile as a service-area business (no shop address yet), then ask past clients for reviews [high] @both
- [ ] Instagram: owner wants to start fresh; pick one handle and drop the other (@rising_tide_timber_frames, @rttimberframes) [low] @client
- [x] Unpublish the March 2026 GitHub Pages draft (was indexable at mckee80.github.io/rising-tide)
