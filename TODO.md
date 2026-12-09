# Rising Tide Timber Frames

Family favor build for a timber framer in Reading, PA. Replaces the WordPress site at risingtidetimberframes.com. Audit and competitor analysis: `beacon-workspace/outreach/consults/rising-tide-timber-frames.md`.

## Confirm with the owner (copy from the March 2026 draft, not verified)
- [ ] Owner name, background, years cutting frames, how the business started (LLC filed 2019) [high] @client
- [ ] Phone (484) 955-1587 and info@risingtidetimberframes.com are real and the ones to publish [high] @client
- [ ] Still at the shop, 1639 Mulberry St, Reading 19604? (LoopNet listed it for lease in 2024.) Fix `geo` in `src/config/site.ts` to match [high] @client
- [ ] "Hand-cut joinery": literally true? What's cut by hand vs machine? [high] @client
- [ ] Do they raise frames themselves, or ship to a GC? How far do they travel or ship? (Sets the service-area content) [high] @client
- [ ] Services list: is Restoration & Repair real? Design & Engineering in-house or partnered? [med] @client
- [ ] FAQ claims: timelines (3-6 months design, 2-4 fabrication, 1-2 weeks raising), "30% less wood", 3D renderings, shop visits by appointment, shop hours 7-5 [med] @client
- [ ] Real client testimonials with permission (placeholders removed) [med] @client
- [ ] Project details for the portfolio photos: type, town, species, size, year (for 8-12 case studies) [high] @client
- [ ] Any connection to "Green Mountain Timber Frames" at 1206 Carbon St, Reading? [low] @client

## Build
- [ ] Voice and content pass: replace generic copy with the owner's answers [high] @bl
- [ ] Turn portfolio photos into project case-study pages [high] @bl
- [ ] Pages for pool houses, pergolas, entryways (only residences, trusses, barns, pavilions have pages) [med] @bl
- [ ] Process and pricing guidance page (cost drivers, lead times) [med] @bl
- [ ] Privacy policy page (contact form collects personal data; old /privacy-policy/ currently 404s) [med] @bl
- [ ] Real logo and OG image (`public/images/og-image.jpg` 1200x630) [med] @both
- [ ] Bump Astro to 7.4.x once Windows Smart App Control trusts the newer rolldown binary (7.4.14 pins rolldown 1.3.4, whose arm64 .node file was blocked locally on 2026-12-09) [low] @bl

## Launch
- [ ] Netlify project named `rising-tide-timber` (or update `public/_redirects`), `staging` branch with branch deploys [high] @bl
- [ ] DNS cutover from the WordPress host (screenshot all records first, leave MX/TXT alone) [high] @both
- [ ] Search Console + GA4 (existing GA property GT-MBGFQ4V via Site Kit) [med] @bl
- [ ] Google Business Profile at the shop address, then ask past clients for reviews [high] @both
- [ ] Consolidate Instagram (@rising_tide_timber_frames vs abandoned @rttimberframes) [low] @client
- [x] Unpublish the March 2026 GitHub Pages draft (was indexable at mckee80.github.io/rising-tide)
