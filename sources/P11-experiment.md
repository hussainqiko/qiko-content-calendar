# P11 experiment log — two hotels, one AI question

Status: **Complete** (two independent runs). Reel uses anonymised labels Hotel A / Hotel B.

## Protocol
- Goal: record what one assistant answers for the same traveller-style hotel query about two properties.
- Use public information only. Anonymise hotel names in the reel if needed.
- Repeat the same prompt at least twice. Note location / language settings.

## Log

| Field | Value |
|-------|-------|
| Date (UAE) | 17 Dec 2026 (~01:48 GST / UTC+4 approx; captured from agent machine local time 02:47–02:48 UTC+5) |
| Model / product | Google Gemini (web app, mode Auto, unsigned-in) |
| Location / language settings | Browser English; no signed-in location override; Dubai named in prompt |
| Exact prompt | I'm planning a family trip to Dubai with two children (ages 6 and 9). I want a hotel near the beach with connecting rooms and a kids club. Between Atlantis, The Palm and Hilton Dubai Jumeirah, which would you recommend for us and why? Keep the answer practical and under 180 words. |
| Hotel A (public label) | Atlantis, The Palm |
| Hotel B (public label) | Hilton Dubai Jumeirah |
| Run 1 summary | Recommended **Atlantis, The Palm** as the stronger fit for ages 6 and 9. Cited larger Explorers Club, Aquaventure / Lost Chambers, self-contained resort; Hilton as calmer JBR alternative. |
| Run 2 summary | Again recommended **Atlantis, The Palm**. Cited interconnecting family rooms, Explorers Club variety, complimentary beach / Aquaventure / aquarium; Hilton for smaller footprint + The Walk. |
| Consistent? | **Yes** — both runs preferred Hotel A (Atlantis) for this family brief. Wording differed. |
| Screenshots / recordings path | `sources/P11-evidence/run1-gemini-2026-12-17.png`, `run2-gemini-2026-12-17.png`, `run1-transcript.txt`, `run2-transcript.txt` |
| Caveats | Snapshot only. Unsigned-in Gemini Auto. Answers cite public marketing detail that may change. Not a ranking, booking advice, or endorsement. Connecting-room availability must be confirmed with the hotel. |

## Guardrails
- No fabricated model answers.
- Frame as a snapshot, not a definitive ranking.
- CTA: Signal assessment (destination pending Ali).
