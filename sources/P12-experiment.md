# P12 experiment log — Fact or Hype: Google vs AI

Status: **Complete** (search + two AI runs). Verdict decided after evidence.

## Protocol
- Goal: compare whether a strong Google ranking position for a query maps to an AI recommendation for the same intent.
- Record search evidence and AI responses under the same date window.
- Repeat queries. If evidence conflicts, verdict = mixed.

## Log

| Field | Value |
|-------|-------|
| Date (UAE) | 17 Dec 2026 (captured ~01:51–01:53 GST / agent local UTC+5) |
| Search engine / locale | Google Search · `hl=en` · `gl=ae` · location chip: Unknown |
| Query used | `family friendly hotel near the beach Dubai` |
| Ranking observation | **First organic web result:** Condé Nast Traveller ME listicle (*The best family hotels in Dubai for 2026*), not a hotel property. **Second organic:** Tripadvisor list. **First hotel-property organic:** Centara Mirage Beach Resort Dubai. Google AI Overview comparison (when shown) led with Rove La Mer Beach among named hotels. Sponsored carousel excluded. |
| AI model / product | Google Gemini (web, Auto, unsigned-in) |
| AI prompt | Recommend one family-friendly hotel near the beach in Dubai for a family with children aged 6 and 9. Give a single primary recommendation and a short practical why. Under 120 words. |
| AI run 1 | **Atlantis, The Palm** — private beach, Aquaventure, Lost Chambers, kids clubs on site. |
| AI run 2 | **Atlantis, The Palm (Palm Jumeirah)** — Aquaventure, beach, Explorers Club 4–12, on-site convenience. |
| Verdict | **Hype** (for automatic equivalence). Google’s top organic hotel property (Centara) and AI Overview lead (Rove) were **not** Gemini’s primary recommendation (Atlantis) in either run. |
| Screenshots / recordings path | `sources/P12-evidence/google-search-2026-12-17.png`, `google-search-notes.txt`, `ai-run1-*`, `ai-run2-*` |
| Caveats | One query, one date, one model, unsigned-in. SERP features shift. “Rank first” is ambiguous across organic blue links vs hotel packs vs AI Overviews. Snapshot only. |

## Guardrails
- Reveal evidence before the on-screen verdict.
- Share test conditions and limitations in the caption.
- Ask what claim Qiko should test next.
