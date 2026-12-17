# P11 timed storyboard (Draft)

Runtime target: **~50 seconds** · 1080 × 1920 · H.264 · 30 fps · AAC VO  
Evidence: `sources/P11-experiment.md` (Gemini Auto, 17 Dec 2026, 2 consistent runs)

## Hook variants
1. **Primary:** Two hotels. One AI question. What will the answer tell us?
2. **Alt A:** Same family brief. Two beach hotels. Which one does the assistant pick?
3. **Alt B:** We asked an AI to choose between two Dubai hotels. Here is what happened.

## Timeline

| Time | Frame | On-screen | Voice / caption |
|------|-------|-----------|-----------------|
| 0.0–3.0 | `hook` | Two hotels. One AI question. What will the answer tell us? | Open curiosity loop |
| 3.0–9.0 | `query` | Family beach brief + Hotel A vs Hotel B (anonymised) | Exact prompt, shortened |
| 9.0–18.0 | `result` | Both runs preferred Hotel A | Quote takeaway from logged answer |
| 18.0–25.0 | `limitation` | Snapshot, not a ranking · models vary · confirm rooms with hotel | Resolve loop honestly |
| 25.0–32.0 | `takeaway` | Clear public details help assistants compare | Soft Signal CTA |

## Cover
`cover` still: same hook + DRAFT + Signal eyebrow. Used as Instagram cover.

## Production notes
- Talking-host reel: floating emojis, text zoom, speaking avatar (mouth + waveform), British TTS VO (`en-GB-RyanNeural`).
- VO script: `posts/P11/source/vo/script.json` · generate with `npm run vo:p11` · muxed in `npm run export:p11`.
- Real hotel names stay in the experiment log; reel uses Hotel A / Hotel B.
- Do not invent extra model quotes beyond the logged summaries.
