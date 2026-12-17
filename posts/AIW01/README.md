# Qiko AI Watch — Edition 001

Reusable multimedia Instagram carousel (1080 × 1350).

## New edition workflow
1. Copy `posts/AIW01/` → `posts/AIW02/` (or keep folder and bump JSON).
2. Edit `content/ai-watch-001.json` (headlines, creators, video paths).
3. Place authorised original MP4s in `assets/videos/`.
4. `npm run render:aiw01`
5. `npm run export:aiw01`
6. Update `calendar-ui.js` / `calendar.csv` date + paths.

## Video slots
| File | Demo |
|---|---|
| `document.mp4` | Crumpled page reconstruction |
| `cars.mp4` | Passing cars ID |
| `car-diagnosis.mp4` | Sound diagnosis |
| `property-tour.mp4` | Listing → 3D tour |
| `football.mp4` | Match analysis |
| `tennis.mp4` | Rally reconstruction |
| `environment.mp4` | Immersive 3D |
| `water-simulation.mp4` | Water physics |

Until files exist, exports show a branded **video slot** placeholder for layout approval.
