# Certificate Carousel Dynamic Pagination Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the overflowing 51-dot certificate pagination with a compact single-row dynamic bullet indicator (max 5 visible dots) that stays properly spaced below the `Check out` button and stays synced across all category filters.

**Architecture:** Use Swiper 7.4.1's native `dynamicBullets: true` + `dynamicMainBullets: 1` (rendering 1 main active dot plus 2 graduating dots on each side = 5 visible dots), safely rebuild loop slides and re-render pagination on every category filter change in `assets/js/main.js`, and fix container spacing + Swiper v7 `.swiper-horizontal` selectors in `assets/css/style.css`.

**Tech Stack:** Vanilla JavaScript (Swiper 7.4.1), CSS3 custom properties.

**Spec:** `docs/superpowers/specs/2026-12-04-certificate-dynamic-pagination-design.md`

## Global Constraints
- Uses bundled **Swiper 7.4.1** with `cssMode: true` and `loop: true` — no external dependencies added.
- Keep existing 1-by-1 carousel, two-level category filters, and certificate cards unchanged.
- Must work cleanly in both Light and Dark modes and respect `prefers-reduced-motion`.
- Dynamic bullets must stay strictly single-row (`5` visible dots max) and never collide with `.certificate_button`.

## Review Focus
- Switching from `All` (51 slides) to a 1-slide filter (e.g. `Professional → Observability`) must render 1 centered dot without broken loop clones.
- Switching back from a 1-slide filter to `All` (51 slides) must restore loop mode and the 5-dot dynamic window cleanly.
- Switching between multi-slide filters (`Professional` = 7, `AI` = 2, `Cloud` = 6) must reset active slide to the first certificate and re-center the dynamic bullets.
- Desktop (`>= 1024px`) and mobile (`< 768px`) must both keep clear vertical spacing between `.certificate_button` and `.swiper-pagination`.
- `prefers-reduced-motion: reduce` must disable bullet scale transitions.

---

### Task 1: Enable Dynamic Bullets & Safe Filter Sync in `assets/js/main.js`

**Files:**
- Modify: `assets/js/main.js:234-335`

- [ ] **Step 1:** Update `new Swiper(swiperElement, ...)` pagination options to include `dynamicBullets: true` and `dynamicMainBullets: 1`.
- [ ] **Step 2:** Update `applyCertificateFilter()` to cleanly tear down loop clones (`loopDestroy()`), replace slides, recreate loop clones only when `selectedSlides.length > 1`, jump to the first real slide, and invoke `swiper.pagination.render()` + `swiper.pagination.update()`.
- [ ] **Step 3:** Run `node --check assets/js/main.js` and verify exit code `0`.

### Task 2: Fix Pagination Clearance & Polish Dynamic Bullets in `assets/css/style.css`

**Files:**
- Modify: `assets/css/style.css:577-636`, `assets/css/style.css:1120-1126`, `assets/css/style.css:2310-2330`

- [ ] **Step 1:** Add `padding-bottom: 3rem;` on `.certificate_container` and fix the stale `.swiper-container-horizontal` desktop rule to `.swiper-horizontal`.
- [ ] **Step 2:** Add scoped `#certificate` dynamic bullet rules for clean bottom positioning (`bottom: 0.25rem`), smooth color/opacity contrast across Light & Dark themes, and `prefers-reduced-motion` support.
- [ ] **Step 3:** Verify no stale `.swiper-container-horizontal` remains and confirm balanced CSS braces.
