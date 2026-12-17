# AIW01 — Qiko AI Watch / 01 · GPT-6.3 Astra

| Field | Value |
|---|---|
| ID | AIW01 |
| Date | **17 Jan 2027** (UAE) |
| Format | Multimedia carousel · 10 slides · 1080 × 1350 |
| Series | Qiko AI Watch |
| Edition | 001 |
| Status | Hussain - Draft |
| Owner | Developer |
| Approver | Ali / Ed |

## Objective
Publish timely AI Watch coverage of early GPT-6.3 Astra creator experiments in a premium Qiko-branded multimedia carousel — without AI-generated presenters or recreated demos.

## Structure
1. Static cover  
2–9. Video demonstration slides (original creator footage)  
10. Static closing + Signal CTA  

## Production rules
- Use official Qiko branding, fonts and dark editorial template (`templates/ai-watch.css`).
- Do **not** recreate demonstration footage with generative AI.
- Drop authorised MP4s into `assets/videos/` then re-render / export.
- Creator attribution required on every video slide.
- Avoid privacy-sensitive demos (PIN, lie detection, political lip-reading).

## Editable source
- Content: `content/ai-watch-001.json`
- Render HTML: `npm run render:aiw01`
- Export PNG: `npm run export:aiw01`

## Outstanding
- [ ] Creator / OpenAI reuse permissions for all 8 clips
- [ ] Original MP4s placed in `assets/videos/`
- [ ] Ali / Ed approve cover + one video + closing samples
- [ ] Final carousel upload test on Instagram
