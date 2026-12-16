# P01 QA checklist (draft)

**Chosen:** Option A with real Signal screenshot. Inspected export at 1080 × 1350 after Playwright render.

| Check | Result |
|---|---|
| Dimensions 1080 × 1350 | Pass |
| Text inside 80 px safe margins | Pass |
| Hook clarity | Pass |
| Exact on-art copy matches brief | Pass |
| Find / Understand / Trust labelled | Pass |
| Product UI is authentic, not invented | Pass — real Signal AIO score screenshot |
| Demo data labelled | Pass — "Qiko Signal · demo workspace data" |
| Logo present | Pass (on dark chip) |
| Spelling (UK) | Pass |
| Contrast | Pass |
| DRAFT mark visible | Pass |
| Overflow / crop | Pass |
| Screenshot legible at phone size | Partial — heading readable, finding rows are small (acts as visual proof, not body copy) |
| Brand tokens approved | Fail — draft tokens |
| CTA URL approved | Fail — qiko.ai placeholder |
| Screenshot cleared for public use | Pending Ali |
| Ali content approval | Pending |

## Option C (3D glow)
Same checks as A. Pass on dimensions, copy, labelling, contrast (white text on dark navy) and crop. Logo PNG has a black background, blended with `mix-blend-mode: screen` so only the wordmark shows. The dark background follows the playbook's dark navy treatment, which it reserves for research posts, so Ali should confirm it is acceptable for an awareness post.

## Rebuild
`npm run export:p01`
