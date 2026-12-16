# Qiko Content Calendar

Private working repo for the 12-post Signal-led Instagram calendar (17 Dec 2026 – 15 Jan 2027).

## Rebuild exports

```bash
npm install
npx playwright install chromium
npm run export:p01
npm run export:p02
npm run build:calendar
```

Exports are named `<POST>_v<N>_<label>_<YYYY-MM-DD_HH-mm-ss>.png`, for example `P01_v9_option-a_2026-12-16_20-45-20.png`. Versions count separately per label (`option-a`, `slide-03`, `contact-sheet`). Earlier versions are never overwritten, and a new version is only written when the render actually differs from the latest one. The highest `v` is the current version; `calendar.csv` points at it.

Export a single option only:

```bash
node scripts/export-png.mjs P01 option-a
```

## Current status

- **Calendar (`calendar.csv` & `calendar/Qiko_Content_Calendar_P01_to_P12.pptx`)** covers all 12 core posts (P01–P12, 17 Dec 2026 – 15 Jan 2027).
- **P01** Option A format approved (v3 base → `v9` with realistic fictional brand **Aurelia Hotels**). Marked DRAFT pending Ali publish approval.
- **P02–P09** drafted (statics + carousels + contact sheets where applicable). Marked DRAFT.
- **P10** six-slide claim-vs-evidence carousel drafted (vague vs specific illustrative sites). Marked DRAFT.
- **P11** reel drafted: documented Gemini experiment (2 consistent runs), anonymised Hotel A/B frames, cover, storyboard, caption. Rebuild with `npm run export:p11`.
- **P12** reel drafted: logged Google vs Gemini comparison; verdict **Hype** for automatic equivalence in this snapshot. Rebuild with `npm run export:p12`.
- Full P01–P12 draft set now exists. Do not publish without Ali approval.

## Brand

See `brand/BRAND_STATUS.md`. Tokens in `brand/tokens.css` are temporary.
