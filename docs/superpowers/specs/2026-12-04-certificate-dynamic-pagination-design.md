# Certificate Carousel Dynamic Pagination — Short Design

**Date:** 2026-12-04  
**Size:** Small change (`assets/js/main.js`, `assets/css/style.css`)

## Intent & Why
The Certificate section currently holds 51 slides (48 certificates + 3 template slots). Swiper's default bullet pagination renders all 51 dots at once, wrapping onto two rows and overlapping the `Check out` button because desktop spacing still targets the legacy Swiper v6 class `.swiper-container-horizontal` instead of Swiper v7's `.swiper-horizontal`.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Keep the existing 1-by-1 certificate carousel and two-level category filter intact.
  - Display a compact single-row dynamic dot indicator (maximum 5 visible main dots, with edge dots shrinking smoothly and the active dot highlighted in `--first-color`).
  - Give `.swiper-pagination` proper breathing room below the slide content on both mobile and desktop so it never overlaps the `Check out` button.
  - Keep pagination synced cleanly whenever the user switches category filters (e.g., 51 slides in `All`, 7 in `Professional`, or 2 in `AI`).
- **Non-Goals:** Changing the carousel layout to a grid, altering certificate cards, or modifying the filter buttons.
- **Anti-Goals:** Multi-row wrapping bullets, overlapping controls, or broken/stale bullet counts after switching filters.

## Constraints
- Uses bundled **Swiper 7.4.1** with `cssMode: true` and `loop: true`.
- Category filtering mutates slides via `swiper.removeAllSlides()` + `swiper.appendSlide(selectedSlides)`, so pagination must re-render and update cleanly after every filter switch (and gracefully handle filters with fewer than 5 slides, or 1 slide).
- Must look clean in both Light and Dark themes (`--first-color`, `--text-color-light`).

## Approaches Considered
1. **Option A — Minimal Pill Counter (`01 / 51`):** Cleanest, matches Projects pagination, but removes clickable dots.
2. **Option B — Counter + Progress Bar:** Informative for 50+ items, but removes the dot visual style.
3. **Option C — Dynamic Dots (Max 5) *(Picked)*:** Keeps the familiar dot aesthetic the user prefers while capping visible dots to a compact, single-row dynamic window that never wraps or crowds the UI.
4. **Option D — Hybrid Dots + Counter:** Combines both, slightly busier than Option C.

## Decided Design
- **Swiper Pagination (`assets/js/main.js`):** Enable Swiper's dynamic bullets (`dynamicBullets: true`, `dynamicMainBullets: 5`, `clickable: true`) on `.mySwiper`. In `applyCertificateFilter()`, ensure `swiper.pagination.render()` and `swiper.pagination.update()` run after `swiper.update()` and `swiper.slideTo(0, 0)` (and disable loop gracefully or update cleanly when filtered slide count is 1).
- **Styling (`assets/css/style.css`):**
  - Replace the stale `.swiper-container-horizontal > .swiper-pagination-bullets` rule with `.swiper-horizontal > .swiper-pagination-bullets` and add bottom padding/clearance on `.certificate_container` so the dynamic bullets always sit cleanly below the `Check out` button across mobile, tablet, and desktop.
  - Style the active bullet as an elongated pill (`--first-color`) with subtle muted inactive bullets, matching the previewed **Opsi C** look and respecting `prefers-reduced-motion`.
