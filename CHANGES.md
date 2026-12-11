# A1 Tradelines — Conversion Package (deployed 2026-12-11 via push to `main`)

Built 2026-12-11 from a fresh clone of `SavageT1/A1Tradelines2` (HEAD `25ad5e8`)
into `~/workspace/a1-website-build/`. The older local snapshot at
`~/workspace/a1-website` is behind the repo (repo has an extra blog article,
a `/contact` page, and differing `app/page.tsx`, `app/layout.tsx`,
`app/globals.css`, `lib/site.ts`, `components/site-footer.tsx`,
`next.config.mjs`, `app/sitemap.ts`, `app/blog/page.tsx`) — all work was done
against the repo state.

Build: `npm run build` passes (all 27 routes generated). `npx tsc --noEmit`
also passes (the project's build skips type validation by its own config).
No new dependencies. No changes to the Tradeline Score iframe embed or the
`/api/inventory` route logic.

## Changes by file

### New: `components/mobile-cta-bar.tsx` (item 1 — sticky mobile CTA bar)
- Fixed bottom bar, `md:hidden`, three cells: Call (`site.phoneHref`,
  tel:9087675309), Text (`site.smsHref`), "Free analysis" (primary-styled).
- Free analysis runs the existing AssessmentQuiz → BookingModal flow with
  quiz answers carried through, mirroring the homepage hero.
- Analytics: `phone_call_clicked` / `text_us_clicked` with
  `source: 'mobile_cta_bar'`; BookingModal fires `booking_started` as usual.
- Safe-area inset padding on the bar; z-40 (BookingModal is z-50).

### `app/layout.tsx` (item 1)
- Renders `<MobileCtaBar />` site-wide plus a mobile-only spacer div
  (`h-[calc(4rem+env(safe-area-inset-bottom))]`, `md:hidden`) after the page
  content so the fixed bar never covers content.

### `app/globals.css` (item 1, cosmetic)
- New `@media (max-width: 767px)` rule lifting the homepage floating
  `.score-meter` widget to `bottom: 5.25rem` so it clears the CTA bar;
  removed the now-redundant `bottom: 1rem` from the ≤640px rule.

### `components/booking-modal.tsx` (item 2 — selected tradeline context)
- New exported type `SelectedTradeline { bank, limit, age, price }` and an
  optional `tradeline` prop.
- When set, the modal shows a "You're asking about" block:
  "Bank — $limit limit · age old · $price".
- GHL prefill now merges quiz bare keys (unchanged behavior) with
  `tradeline_bank`, `tradeline_limit`, `tradeline_age`, `tradeline_price`
  (bare keys, same verified pattern as the quiz params).

### `components/live-inventory.tsx` (item 2)
- Expanding a row now also stores the selected tradeline
  (lender, limit, accountAge string, price) and passes it to BookingModal,
  so "Get my free analysis" carries the pick into the modal and the GHL
  submission. Existing `inventory_row_expanded` event untouched.

### `app/page.tsx` (items 3, 4, 6)
- Item 3: proof strip directly under the hero with the three proof points:
  "2–3 full reporting cycles included — not one month",
  "Escrow-protected payments — funds held until your tradeline posts",
  "Posting guarantee — reassignment or refund if your tradeline doesn't post".
  Styled after the hero's existing trust row (same icons/colors/classes).
- Item 4: removed the homepage FAQ item "Do you offer business services?"
  whose answer named/linked UmbrellaFormation.com. A repo-wide grep confirms
  it was the only Umbrella Formation reference on the site; zero remain.
- Item 6: discount promo line added to the homepage inventory section:
  "Buy 2 tradelines, save $100 · Buy 3 or more, save $250" (copy only).

### `app/inventory/page.tsx` (item 6)
- Same discount promo line above the live inventory table.

### New: `components/education-bridge-cta.tsx` (item 5)
- CTA block: "See live tradelines" → `/#inventory`,
  "Estimate your boost" → `/simulator`, using existing button styles.

### `components/service-page.tsx` (item 5)
- Renders `<EducationBridgeCta />` after the FAQ section (end of main
  content, before the footer) only for the `authorized-user-tradelines`
  and `seasoned-tradelines` slugs; all other service pages unchanged.

## Diff summary
- Tracked files: 8 files changed (app/globals.css, app/inventory/page.tsx,
  app/layout.tsx, app/page.tsx, components/booking-modal.tsx,
  components/live-inventory.tsx, components/service-page.tsx,
  components/tradeline-simulator.tsx).
- New files: components/mobile-cta-bar.tsx, components/education-bridge-cta.tsx,
  and this CHANGES.md.

## Notes / not done
- The tradeline simulator (`components/tradeline-simulator.tsx`) is now
  wired the same way as the live inventory: the selected tradeline is
  passed to BookingModal via the `tradeline` prop, so simulator-originated
  bookings show the "You're asking about" block and include the
  `tradeline_*` prefill params. Its existing events are unchanged.
- GHL side: the `tradeline_*` prefill params only save if matching custom
  fields exist on the A1 Contact Form in GoHighLevel (same caveat as the
  quiz fields). Verify the four fields exist in GHL before relying on them.
- Deployed 2026-12-11: the full package (including the simulator wiring)
  was committed and pushed to `main`, triggering the Vercel production
  deployment. `npm run build` and `npx tsc --noEmit` both pass.
