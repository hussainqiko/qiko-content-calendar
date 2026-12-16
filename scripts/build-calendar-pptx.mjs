import PptxGenJS from "pptxgenjs";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function latest(dir, label) {
  const files = await fs.readdir(path.join(root, dir));
  const hits = files
    .map((f) => {
      const m = f.match(new RegExp(`_v(\\d+)_${label}_`));
      return m && { v: Number(m[1]), f };
    })
    .filter(Boolean)
    .sort((a, b) => b.v - a.v);
  if (!hits.length) throw new Error(`No export for ${label} in ${dir}`);
  return path.join(root, dir, hits[0].f);
}

async function pngRatio(filePath) {
  const buf = await fs.readFile(filePath);
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  return w / h;
}

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.author = "Qiko Content Production";
pptx.title = "Qiko Content Calendar | P01 - P12";
pptx.subject = "12-post Signal-led Instagram Content Calendar (17 Dec 2026 - 15 Jan 2027). Compatible with Google Slides.";

// Palette (Qiko draft tokens)
const C = {
  navy: "0B1220",
  navySoft: "131C33",
  bg: "F4F6FB",
  white: "FFFFFF",
  tint: "EEF2FF",
  border: "DCE3F4",
  ink: "0B1220",
  muted: "4A5568",
  lightText: "CBD5E1",
  cyan: "3EC8FF",
  blue: "5B7CFA",
  violet: "8B5CF6",
  greenBg: "DCFCE7",
  greenText: "166534",
  amberBg: "FEF3C7",
  amberText: "92400E",
  slateBg: "E2E8F0",
  slateText: "334155",
};

const FONT = "Calibri";

const logoPath = path.join(root, "brand/qiko-logo.png");
const logoAspect = await pngRatio(logoPath);
const p01Path = await latest("posts/P01/exports", "option-a");
const p01File = path.basename(p01Path);

function addChrome(slide, kicker, title, pageNo, dark = false) {
  slide.background = { color: dark ? C.navy : C.bg };
  // Top accent gradient strip (3 segments)
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 4.45, h: 0.08, fill: { color: C.cyan }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 4.45, y: 0, w: 4.45, h: 0.08, fill: { color: C.blue }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 8.9, y: 0, w: 4.44, h: 0.08, fill: { color: C.violet }, line: { transparency: 100 } });

  // Kicker
  slide.addText(kicker.toUpperCase(), {
    x: 0.55, y: 0.28, w: 9.2, h: 0.28,
    fontFace: FONT, fontSize: 11, bold: true,
    color: dark ? C.cyan : C.blue, charSpacing: 1.5, margin: 0,
  });

  // Draft badge
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 11.45, y: 0.24, w: 1.33, h: 0.32, rectRadius: 0.16,
    fill: { color: dark ? C.navySoft : C.navy },
    line: { color: dark ? C.blue : C.navy, pt: 0.75 },
  });
  slide.addText("DRAFT", {
    x: 11.45, y: 0.24, w: 1.33, h: 0.32,
    fontFace: FONT, fontSize: 10, bold: true, color: C.white,
    align: "center", valign: "middle", margin: 0,
  });

  if (title) {
    slide.addText(title, {
      x: 0.55, y: 0.58, w: 11.0, h: 0.55,
      fontFace: FONT, fontSize: 26, bold: true,
      color: dark ? C.white : C.ink, margin: 0,
    });
  }

  // Footer
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55, y: 7.02, w: 12.23, h: 0,
    line: { color: dark ? "24304D" : C.border, pt: 0.75 },
  });
  slide.addText("Qiko Content Calendar  ·  P01 to P12 (17 Dec 2026 - 15 Jan 2027)  ·  For Ali review", {
    x: 0.55, y: 7.08, w: 10.5, h: 0.28,
    fontFace: FONT, fontSize: 10, color: dark ? "94A3B8" : C.muted, margin: 0,
  });
  slide.addText(`${pageNo} / 11`, {
    x: 11.5, y: 7.08, w: 1.28, h: 0.28,
    fontFace: FONT, fontSize: 10, bold: true, align: "right",
    color: dark ? C.cyan : C.blue, margin: 0,
  });
}

function addCard(slide, x, y, w, h, opts = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.14,
    fill: { color: opts.fill || C.white },
    line: { color: opts.border || C.border, pt: 1 },
  });
  if (opts.accent) {
    slide.addShape(pptx.ShapeType.rect, {
      x: x + 0.02, y: y + 0.16, w: 0.07, h: h - 0.32,
      fill: { color: opts.accent }, line: { transparency: 100 },
    });
  }
}

function addPill(slide, x, y, w, text, bg, fg) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h: 0.28, rectRadius: 0.14,
    fill: { color: bg }, line: { transparency: 100 },
  });
  slide.addText(text, {
    x, y, w, h: 0.28,
    fontFace: FONT, fontSize: 9.5, bold: true, color: fg,
    align: "center", valign: "middle", margin: 0,
  });
}

// ============================================================
// SLIDE 1: COVER
// ============================================================
const s1 = pptx.addSlide();
s1.background = { color: C.navy };
s1.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 4.45, h: 0.1, fill: { color: C.cyan }, line: { transparency: 100 } });
s1.addShape(pptx.ShapeType.rect, { x: 4.45, y: 0, w: 4.45, h: 0.1, fill: { color: C.blue }, line: { transparency: 100 } });
s1.addShape(pptx.ShapeType.rect, { x: 8.9, y: 0, w: 4.44, h: 0.1, fill: { color: C.violet }, line: { transparency: 100 } });

// Logo (preserve exact aspect ratio)
const logoH = 0.56;
s1.addImage({ path: logoPath, x: 0.7, y: 0.65, w: logoH * logoAspect, h: logoH });

addPill(s1, 10.65, 0.72, 1.98, "DRAFT · FOR REVIEW", C.navySoft, C.cyan);

s1.addText("SIGNAL & AI VISIBILITY", {
  x: 0.7, y: 1.85, w: 10, h: 0.32,
  fontFace: FONT, fontSize: 13, bold: true, color: C.cyan, charSpacing: 2, margin: 0,
});
s1.addText("Qiko Content Calendar", {
  x: 0.7, y: 2.25, w: 11.8, h: 0.95,
  fontFace: FONT, fontSize: 48, bold: true, color: C.white, margin: 0,
});
s1.addText("P01 to P12  |  17 December 2026 to 15 January 2027", {
  x: 0.7, y: 3.3, w: 11.5, h: 0.5,
  fontFace: FONT, fontSize: 22, color: C.lightText, margin: 0,
});
s1.addText("Primary channel: Instagram (12:00 UAE proposed)  ·  Adapt approved copy for LinkedIn if requested  ·  No autonomous publishing", {
  x: 0.7, y: 3.9, w: 11.8, h: 0.4,
  fontFace: FONT, fontSize: 13.5, color: "94A3B8", margin: 0,
});

// 4 summary KPI tiles
const kpis = [
  ["12", "Core posts", "P01 to P12"],
  ["5 + 5", "Static & carousels", "1080 × 1350 PNG"],
  ["2", "Experiment reels", "1080 × 1920 · built last"],
  ["P01 + P02", "Ready for gate", "Awaiting Ali approval"],
];
kpis.forEach(([num, lbl, sub], i) => {
  const x = 0.7 + i * 3.05;
  addCard(s1, x, 4.95, 2.8, 1.65, { fill: C.navySoft, border: "24304D", accent: i === 3 ? C.cyan : C.blue });
  s1.addText(num, {
    x: x + 0.25, y: 5.15, w: 2.35, h: 0.55,
    fontFace: FONT, fontSize: 28, bold: true, color: C.white, margin: 0,
  });
  s1.addText(lbl, {
    x: x + 0.25, y: 5.75, w: 2.35, h: 0.3,
    fontFace: FONT, fontSize: 13, bold: true, color: C.cyan, margin: 0,
  });
  s1.addText(sub, {
    x: x + 0.25, y: 6.08, w: 2.35, h: 0.3,
    fontFace: FONT, fontSize: 11, color: "94A3B8", margin: 0,
  });
});

// ============================================================
// SLIDE 2: CALENDAR AT A GLANCE (P01 - P06)
// ============================================================
const s2 = pptx.addSlide();
addChrome(s2, "Calendar at a glance · Part 1", "Posts P01 to P06 (17 Dec – 28 Dec 2026)", 2);

const makeTable = (rows) => [
  [
    { text: "ID", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: "Date (UAE)", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: "Format", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: "Topic", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: "Objective", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: "Status", options: { bold: true, color: C.white, fill: { color: C.navy } } },
  ],
  ...rows.map((r, idx) =>
    r.map((cell, col) => ({
      text: cell,
      options: {
        bold: col === 0,
        color: col === 0 ? C.blue : C.ink,
        fill: { color: idx % 2 === 0 ? C.white : C.tint },
      },
    }))
  ),
];

s2.addTable(
  makeTable([
    ["P01", "17 Dec", "Static", "Is your company AI ready?", "Signal / awareness", "Format approved (v9) · Ali gate"],
    ["P02", "19 Dec", "Carousel (6)", "The four layers of AI readiness", "Signal / education", "Drafted (6 slides) · Ali gate"],
    ["P03", "21 Dec", "Static", "Google visibility ≠ AI visibility", "Signal / curiosity", "Briefed · Batch 1 next"],
    ["P04", "23 Dec", "Carousel (6)", "Can AI recommend your hotel?", "Signal / hospitality", "Briefed · Batch 1 next"],
    ["P05", "25 Dec", "Static", "Christmas greeting", "Brand / goodwill", "Briefed · Approve before 24 Dec"],
    ["P06", "28 Dec", "Carousel (6)", "Are you making the most of your data?", "Intelligence / education", "Briefed · Batch 2"],
  ]),
  {
    x: 0.55, y: 1.3, w: 12.23, h: 4.35,
    colW: [0.85, 1.25, 1.55, 3.88, 2.35, 2.35],
    fontFace: FONT, fontSize: 12,
    border: { type: "solid", pt: 0.5, color: C.border },
    valign: "middle", margin: [4, 8, 4, 8],
  }
);

addCard(s2, 0.55, 5.88, 12.23, 0.92, { fill: C.white, accent: C.blue });
s2.addText("Workflow status progression", {
  x: 0.85, y: 5.98, w: 4, h: 0.28,
  fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0,
});
s2.addText("Briefed  →  Draft  →  QA  →  Review  →  Approved  →  Scheduled  →  Published  →  Measured", {
  x: 0.85, y: 6.3, w: 11.7, h: 0.34,
  fontFace: FONT, fontSize: 13.5, bold: true, color: C.ink, margin: 0,
});

// ============================================================
// SLIDE 3: CALENDAR AT A GLANCE (P07 - P12)
// ============================================================
const s3 = pptx.addSlide();
addChrome(s3, "Calendar at a glance · Part 2", "Posts P07 to P12 (30 Dec 2026 – 15 Jan 2027)", 3);

s3.addTable(
  makeTable([
    ["P07", "30 Dec", "Static", "Data is not the same as insight", "Intelligence / engagement", "Briefed · Batch 2"],
    ["P08", "1 Jan", "Static", "Make 2027 the year you become AI ready", "Signal / awareness", "Briefed · Batch 2"],
    ["P09", "4 Jan", "Carousel (7)", "Five checks for AI visibility", "Signal / saves", "Draft · Batch 3"],
    ["P10", "7 Jan", "Carousel (6)", "AI visibility: claim vs evidence", "Signal / trust", "Draft · Batch 3"],
    ["P11", "11 Jan", "Reel (25-40s)", "Two hotels, one AI question", "Signal / experiment", "Draft · Experiment logged"],
    ["P12", "15 Jan", "Reel (35-45s)", "Fact or Hype: Google vs AI", "Signal / retention", "Draft · Verdict Hype"],
  ]),
  {
    x: 0.55, y: 1.3, w: 12.23, h: 4.35,
    colW: [0.85, 1.25, 1.55, 3.88, 2.35, 2.35],
    fontFace: FONT, fontSize: 12,
    border: { type: "solid", pt: 0.5, color: C.border },
    valign: "middle", margin: [4, 8, 4, 8],
  }
);

addCard(s3, 0.55, 5.88, 12.23, 0.92, { fill: C.white, accent: C.violet });
s3.addText("Key playbook guardrails", {
  x: 0.85, y: 5.98, w: 4, h: 0.28,
  fontFace: FONT, fontSize: 12, bold: true, color: C.violet, margin: 0,
});
s3.addText("• Reels (P11-P12) are produced only after P01-P10 are complete    • Do not expand past 12 posts without Ali's approval    • UK English, no em dashes, no invented claims", {
  x: 0.85, y: 6.3, w: 11.75, h: 0.36,
  fontFace: FONT, fontSize: 12, color: C.muted, margin: 0,
});

// ============================================================
// SLIDE 4: PRODUCTION BATCHES & CADENCE
// ============================================================
const s4 = pptx.addSlide();
addChrome(s4, "Execution plan", "Four production batches & review gates", 4);

const batches = [
  {
    tag: "BATCH 1 · PRIORITY",
    title: "P01 – P04",
    dates: "17 Dec – 23 Dec",
    accent: C.cyan,
    badge: ["IN REVIEW (P01-P02)", C.greenBg, C.greenText],
    points: [
      "P01 & P02 delivered first for Ali's review gate.",
      "P01 approved layout updated with realistic sample brand (Aurelia Hotels).",
      "P03 & P04 build immediately after P01-P02 sign-off.",
      "Focus: Signal awareness, 4 layers, Google vs AI, hotel use case.",
    ],
  },
  {
    tag: "BATCH 2 · SEASONAL + DATA",
    title: "P05 – P08",
    dates: "25 Dec – 1 Jan",
    accent: C.blue,
    badge: ["XMAS DUE 23 DEC", C.amberBg, C.amberText],
    points: [
      "P05 Christmas greeting: 2 layout options by 23 Dec; approve before 24 Dec.",
      "P06 & P07 expand into Qiko data & intelligence storytelling.",
      "P08 New Year 2027 Signal awareness post (caption CTA only).",
      "No sales CTA on Christmas artwork.",
    ],
  },
  {
    tag: "BATCH 3 · SAVES & TRUST",
    title: "P09 – P10",
    dates: "4 Jan – 7 Jan",
    accent: C.violet,
    badge: ["READY BEFORE JAN", C.slateBg, C.slateText],
    points: [
      "P09 7-slide diagnostic checklist built for saves & shares.",
      "P10 6-slide side-by-side comparison of vague vs specific websites.",
      "Presented as practical diagnostic checks, not ranking guarantees.",
      "Completes all 10 static & carousel assets before Reel work begins.",
    ],
  },
  {
    tag: "BATCH 4 · REELS LAST",
    title: "P11 – P12",
    dates: "11 Jan – 15 Jan",
    accent: C.navy,
    badge: ["EXPERIMENT FIRST", C.slateBg, C.slateText],
    points: [
      "Run documented AI/search experiments before writing scripts.",
      "Record model, date, location settings, exact prompt & repeated runs.",
      "Two hook openings per Reel; Trial Reels only if account supports it.",
      "Export 1080 × 1920 MP4 (H.264, 30 fps) with captions & cover.",
    ],
  },
];

batches.forEach((b, i) => {
  const x = 0.55 + i * 3.12;
  addCard(s4, x, 1.35, 2.88, 5.42, { fill: C.white, accent: b.accent });
  s4.addText(b.tag, {
    x: x + 0.22, y: 1.52, w: 2.5, h: 0.25,
    fontFace: FONT, fontSize: 9.5, bold: true, color: b.accent, margin: 0,
  });
  s4.addText(b.title, {
    x: x + 0.22, y: 1.8, w: 2.5, h: 0.42,
    fontFace: FONT, fontSize: 22, bold: true, color: C.ink, margin: 0,
  });
  s4.addText(b.dates, {
    x: x + 0.22, y: 2.24, w: 2.5, h: 0.26,
    fontFace: FONT, fontSize: 12, color: C.muted, margin: 0,
  });
  addPill(s4, x + 0.22, 2.6, 2.38, b.badge[0], b.badge[1], b.badge[2]);
  s4.addText(
    b.points.map((p) => ({ text: p, options: { bullet: true, breakLine: true, paraSpaceAfter: 8 } })),
    {
      x: x + 0.2, y: 3.08, w: 2.52, h: 3.5,
      fontFace: FONT, fontSize: 11.5, color: C.ink, valign: "top", margin: 0,
    }
  );
});

// ============================================================
// SLIDE 5: P01 SHOWCASE (APPROVED FORMAT)
// ============================================================
const s5 = pptx.addSlide();
addChrome(s5, "P01  ·  17 Dec 2026  ·  Static (1080 × 1350)", "Is your company AI ready?", 5);

addPill(s5, 0.55, 1.28, 3.1, "FORMAT APPROVED (V3 → V9)", C.greenBg, C.greenText);
addPill(s5, 3.8, 1.28, 2.15, "SIGNAL / AWARENESS", C.tint, C.blue);

addCard(s5, 0.55, 1.72, 7.25, 5.05, { fill: C.white, accent: C.blue });

const p01Fields = [
  ["Hook & On-Art Copy", "Headline: Is your company AI ready?\nSupport: Can AI find, understand and trust your business?\nIcons: Find · Understand · Trust"],
  ["Visual Update Applied", "Real Qiko Signal AIO score screenshot in tilted browser frame with emoji orbs.\n'Demo User' replaced cleanly with realistic fictional brand: Aurelia Hotels (aureliahotels.com · AH)."],
  ["Caption & CTA", "Ask readers how their business appears in AI answers vs search.\nCTA: Explore Signal via approved assessment link (currently https://qiko.ai, confirm with Ali)."],
  ["Asset & Verification", `Latest export: ${p01File}\nStatus: Format approved; awaiting Ali sign-off on public use of sample 61/100 screenshot, brand tokens & CTA URL.`],
];

let py = 1.92;
for (const [hdr, body] of p01Fields) {
  s5.addText(hdr, {
    x: 0.85, y: py, w: 6.7, h: 0.28,
    fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0,
  });
  s5.addText(body, {
    x: 0.85, y: py + 0.28, w: 6.7, h: 0.88,
    fontFace: FONT, fontSize: 11.5, color: C.ink, valign: "top", margin: 0,
  });
  py += 1.18;
}

// Right side: crisp preview of P01 v9 (aspect 1080/1350 = 0.8)
const p01W = 4.4;
const p01H = p01W * (1350 / 1080); // 5.5
s5.addShape(pptx.ShapeType.roundRect, {
  x: 8.15, y: 1.24, w: p01W + 0.16, h: p01H + 0.16, rectRadius: 0.12,
  fill: { color: C.white }, line: { color: C.border, pt: 1.2 },
});
s5.addImage({ path: p01Path, x: 8.23, y: 1.32, w: p01W, h: p01H });

// ============================================================
// SLIDE 6: P02 SHOWCASE (6-SLIDE CAROUSEL)
// ============================================================
const s6 = pptx.addSlide();
addChrome(s6, "P02  ·  19 Dec 2026  ·  Carousel · 6 Slides (1080 × 1350)", "The four layers of AI readiness", 6);

const p02Slides = [
  ["01", "Hook"],
  ["02", "Visibility"],
  ["03", "Understanding"],
  ["04", "Trust"],
  ["05", "Transaction"],
  ["06", "Close / CTA"],
];

for (const [id, label] of p02Slides) {
  const i = Number(id) - 1;
  const x = 0.55 + i * 2.065;
  const w = 1.92;
  const h = w * (1350 / 1080); // 2.40
  const imgPath = await latest("posts/P02/exports", `slide-${id}`);
  s6.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.03, y: 1.32, w: w + 0.06, h: h + 0.06, rectRadius: 0.08,
    fill: { color: C.white }, line: { color: C.border, pt: 0.8 },
  });
  s6.addImage({ path: imgPath, x, y: 1.35, w, h });
  addPill(s6, x, 3.86, w, `${id} · ${label}`, i === 0 || i === 5 ? C.navy : C.tint, i === 0 || i === 5 ? C.white : C.blue);
}

// Bottom 2 cards
addCard(s6, 0.55, 4.35, 6.0, 2.42, { fill: C.white, accent: C.blue });
s6.addText("Narrative & Copy Summary", {
  x: 0.82, y: 4.5, w: 5.5, h: 0.3,
  fontFace: FONT, fontSize: 13, bold: true, color: C.blue, margin: 0,
});
s6.addText(
  [
    "Hook: AI can find you. But can it recommend you?",
    "Progressive 4-layer diagram highlights Visibility, Understanding, Trust and Transaction across slides 2-5.",
    "One concrete business example per layer (max 25 words per slide).",
    "CTA: Invite a Signal assessment via approved qiko.ai link.",
  ].map((t) => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } })),
  { x: 0.82, y: 4.86, w: 5.5, h: 1.8, fontFace: FONT, fontSize: 11.5, color: C.ink, margin: 0 }
);

addCard(s6, 6.78, 4.35, 6.0, 2.42, { fill: C.white, accent: C.violet });
s6.addText("Product Boundary & Review Notes", {
  x: 7.05, y: 4.5, w: 5.5, h: 0.3,
  fontFace: FONT, fontSize: 13, bold: true, color: C.violet, margin: 0,
});
s6.addText(
  [
    "Slide 5 explicitly distinguishes Signal assessment from transaction capabilities (Signal does not claim to enable bookings).",
    "Confirm official 4-layer framework wording with Ali against brand docs.",
    "Exports ready: P02_v1_slide-01 to slide-06 + P02_v1_contact-sheet.",
    "Status: Draft · awaiting Ali review alongside P01.",
  ].map((t) => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 6 } })),
  { x: 7.05, y: 4.86, w: 5.5, h: 1.8, fontFace: FONT, fontSize: 11.5, color: C.ink, margin: 0 }
);

// ============================================================
// SLIDE 7: P03 & P04 BRIEFS (BATCH 1 NEXT)
// ============================================================
const s7 = pptx.addSlide();
addChrome(s7, "Batch 1 Next  ·  21 Dec – 23 Dec 2026", "P03 & P04 Briefs (starts after P01-P02 approval)", 7);

function drawTwoBriefCards(slide, left, right) {
  [left, right].forEach((item, idx) => {
    const x = idx === 0 ? 0.55 : 6.82;
    addCard(slide, x, 1.32, 5.96, 5.45, { fill: C.white, accent: item.accent });
    addPill(slide, x + 0.25, 1.52, 1.2, item.id, C.navy, C.white);
    addPill(slide, x + 1.55, 1.52, 1.65, item.dateFormat, C.tint, C.blue);
    addPill(slide, x + 3.3, 1.52, 2.35, item.theme, C.slateBg, C.slateText);

    slide.addText(item.title, {
      x: x + 0.25, y: 1.96, w: 5.45, h: 0.45,
      fontFace: FONT, fontSize: 20, bold: true, color: C.ink, margin: 0,
    });

    let y = 2.55;
    for (const [label, text] of item.sections) {
      slide.addText(label, {
        x: x + 0.25, y, w: 5.45, h: 0.26,
        fontFace: FONT, fontSize: 11.5, bold: true, color: item.accent, margin: 0,
      });
      slide.addText(text, {
        x: x + 0.25, y: y + 0.26, w: 5.45, h: 0.72,
        fontFace: FONT, fontSize: 11.5, color: C.ink, valign: "top", margin: 0,
      });
      y += 1.02;
    }
  });
}

drawTwoBriefCards(
  s7,
  {
    id: "P03",
    dateFormat: "21 Dec · Static",
    theme: "Signal / curiosity",
    accent: C.blue,
    title: "Google visibility ≠ AI visibility",
    sections: [
      ["Copy Direction", "Headline: Ranking on Google is not the same as being recommended by AI."],
      ["Visual Direction", "Dark editorial layout; two contrasting labelled paths: search results vs conversational answer. Conceptual UI labelled illustrative."],
      ["Caption & CTA", "Explain that search and AI answers are different discovery experiences; encourage checking both."],
      ["Guardrails", "Do not imply Google rankings are irrelevant. No real rankings, client logos or numeric claims."],
    ],
  },
  {
    id: "P04",
    dateFormat: "23 Dec · Carousel (6)",
    theme: "Signal / hospitality",
    accent: C.violet,
    title: "Can AI recommend your hotel?",
    sections: [
      ["Copy Narrative (6 Slides)", "1: Would AI recommend your hotel?  2: Traveller asks for family-friendly hotel near beach.  3: Find?  4: Understand amenities?  5: Verify details?  6: Find out how visible your hotel is."],
      ["Visual Direction", "Fictional hotel & traveller prompt; tasteful hotel imagery, simple chat bubbles and 3-step visual. Labelled illustrative."],
      ["Caption & CTA", "Connect AI discovery to hotel marketing; invite hotel teams to explore Signal."],
      ["Guardrails", "Do not fabricate a model answer, ranking, booking or real named hotel. Hypothetical scenario with clear payoff."],
    ],
  }
);

// ============================================================
// SLIDE 8: P05 - P08 BRIEFS (BATCH 2: SEASONAL & INTELLIGENCE)
// ============================================================
const s8 = pptx.addSlide();
addChrome(s8, "Batch 2  ·  25 Dec 2026 – 1 Jan 2027", "P05 to P08 Briefs (Seasonal Goodwill & Intelligence)", 8);

const batch2 = [
  {
    id: "P05", meta: "25 Dec · Static · Brand", accent: C.cyan,
    title: "Christmas greeting",
    copy: "Merry Christmas. Wishing you a joyful festive season. From the Qiko team.",
    visual: "Minimal festive composition; approved gradient, subtle light or star motif, generous whitespace.",
    note: "No product pitch or sales CTA. Deliver 2 options by 23 Dec; approve before 24 Dec.",
  },
  {
    id: "P06", meta: "28 Dec · Carousel (6) · Intelligence", accent: C.blue,
    title: "Are you making the most of your data?",
    copy: "1: Making the most of your data?  2: Collect info daily.  3: Disconnected systems.  4: Understand what changes.  5: Insight → action.  6: What could data tell you?",
    visual: "Conceptual flow from scattered data to patterns to decisions using fictional recurring customer enquiries.",
    note: "No client records; do not invent Qiko integrations or automated capabilities.",
  },
  {
    id: "P07", meta: "30 Dec · Static · Intelligence", accent: C.violet,
    title: "Data is not the same as insight",
    copy: "Headline: You have the data. Do you have the insight?\nSupport: Better questions lead to better decisions.",
    visual: "Split editorial layout: raw information on one side, clear pattern and decision on the other. Label illustrative.",
    note: "Simple conceptual chart without fake numeric data. Caption asks an engagement question.",
  },
  {
    id: "P08", meta: "1 Jan · Static · Signal", accent: C.navy,
    title: "Make 2027 the year you become AI ready",
    copy: "Headline: New year. New ways to be discovered.\nSupport: Make AI readiness part of your 2027 plan.",
    visual: "Large 2027 typography with subtle Qiko gradient; clean, optimistic seasonal treatment.",
    note: "Avoid predictions presented as facts. Use approved Signal CTA in caption only.",
  },
];

batch2.forEach((item, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = col === 0 ? 0.55 : 6.82;
  const y = row === 0 ? 1.32 : 4.16;
  addCard(s8, x, y, 5.96, 2.62, { fill: C.white, accent: item.accent });
  addPill(s8, x + 0.22, y + 0.16, 0.85, item.id, C.navy, C.white);
  s8.addText(item.meta, {
    x: x + 1.18, y: y + 0.18, w: 4.5, h: 0.26,
    fontFace: FONT, fontSize: 10.5, bold: true, color: item.accent, margin: 0,
  });
  s8.addText(item.title, {
    x: x + 0.22, y: y + 0.52, w: 5.5, h: 0.34,
    fontFace: FONT, fontSize: 16, bold: true, color: C.ink, margin: 0,
  });
  s8.addText(`Copy: ${item.copy}\nVisual: ${item.visual}\nRule: ${item.note}`, {
    x: x + 0.22, y: y + 0.9, w: 5.5, h: 1.6,
    fontFace: FONT, fontSize: 10.5, color: C.muted, valign: "top", margin: 0,
  });
});

// ============================================================
// SLIDE 9: P09 & P10 BRIEFS (BATCH 3: SAVES & TRUST)
// ============================================================
const s9 = pptx.addSlide();
addChrome(s9, "Batch 3  ·  4 Jan – 7 Jan 2027", "P09 & P10 Briefs (Practical Checklist & Evidence)", 9);

drawTwoBriefCards(
  s9,
  {
    id: "P09",
    dateFormat: "4 Jan · Carousel (7)",
    theme: "Signal / saves",
    accent: C.blue,
    title: "Five checks for AI visibility",
    sections: [
      ["Slide Narrative (7 Slides)", "1: Five AI visibility checks.  2: Public website accessible?  3: Services clearly described?  4: Key details consistent?  5: Claims supported?  6: What do AI answers say?  7: Save this checklist."],
      ["Visual Direction", "Numbered checklist with one icon and one practical action per slide. Final slide recaps all five checks."],
      ["Caption & CTA", "Encourage saving and sharing; offer Signal as a next step if the approved assessment covers these checks."],
      ["Guardrails", "Present as diagnostic checks, not guaranteed ranking factors. Verify technical claims before export."],
    ],
  },
  {
    id: "P10",
    dateFormat: "7 Jan · Carousel (6)",
    theme: "Signal / trust",
    accent: C.violet,
    title: "AI visibility: claim vs evidence",
    sections: [
      ["Slide Narrative (6 Slides)", "1: Does a beautiful website make you AI ready?  2: Design helps people navigate.  3: AI needs accessible, meaningful info.  4: Check what your site communicates.  5: Test what AI says.  6: Measure before assuming."],
      ["Visual Direction", "Two fictional website mockups, one with vague copy and one with specific details. Labelled illustrative."],
      ["Caption & CTA", "Invite readers to compare their website against actual AI answers using a simple repeatable test."],
      ["Guardrails", "Highlight information differences, not a fabricated score. Never imply a design tweak guarantees recommendations."],
    ],
  }
);

// ============================================================
// SLIDE 10: P11 & P12 REELS (BATCH 4: EXPERIMENT-LED)
// ============================================================
const s10 = pptx.addSlide();
addChrome(s10, "Batch 4 · Reels Last  ·  11 Jan – 15 Jan 2027", "P11 & P12 Reels (Experiment-Led · 1080 × 1920 MP4)", 10, true);

[
  {
    id: "P11", date: "11 Jan · Reel · 25-40s", theme: "Signal / experiment", accent: C.cyan,
    title: "Two hotels, one AI question",
    hook: "Two hotels. One AI question. What will the answer tell us?",
    visual: "Screen recording + motion graphics first (presenter optional). Show query, actual result, limitation and takeaway. Anonymise properties if needed.",
    protocol: "Run a documented hotel discovery experiment before scripting. Log model, date, location settings, exact prompt and repeated runs. If inconclusive, say so.",
    deliverables: "Timed storyboard, captions, 2 hook variants, cover frame, MP4 (H.264, 30 fps). Caption frames output as a snapshot, not a definitive ranking.",
  },
  {
    id: "P12", date: "15 Jan · Reel · 35-45s", theme: "Signal / retention", accent: C.violet,
    title: "Fact or Hype: Google vs AI",
    hook: "If you rank first on Google, will AI recommend you too? Fact or hype?",
    visual: "Claim card → search evidence → AI responses → comparison → verdict (reveal evidence before verdict). Presenter optional; motion graphics fallback.",
    protocol: "Design a fair comparison using documented search & AI queries. Record dates, settings, models and repetitions. Never predetermine verdict; report mixed evidence honestly.",
    deliverables: "Timed script, shot list, captions, cover, 2 hook variants. Prepare Trial Reel versions only if the Instagram account supports them.",
  },
].forEach((r, idx) => {
  const x = idx === 0 ? 0.55 : 6.82;
  addCard(s10, x, 1.32, 5.96, 5.45, { fill: C.navySoft, border: "24304D", accent: r.accent });
  addPill(s10, x + 0.25, 1.52, 0.9, r.id, r.accent, C.navy);
  addPill(s10, x + 1.25, 1.52, 2.05, r.date, "1E293B", C.white);
  addPill(s10, x + 3.4, 1.52, 2.25, r.theme, "1E293B", C.lightText);

  s10.addText(r.title, {
    x: x + 0.25, y: 1.98, w: 5.45, h: 0.42,
    fontFace: FONT, fontSize: 20, bold: true, color: C.white, margin: 0,
  });

  const rows = [
    ["Hook", r.hook],
    ["Visual & Format", r.visual],
    ["Experiment Protocol", r.protocol],
    ["Deliverables & CTA", r.deliverables],
  ];
  let y = 2.52;
  for (const [lbl, txt] of rows) {
    s10.addText(lbl, {
      x: x + 0.25, y, w: 5.45, h: 0.25,
      fontFace: FONT, fontSize: 11.5, bold: true, color: r.accent, margin: 0,
    });
    s10.addText(txt, {
      x: x + 0.25, y: y + 0.25, w: 5.45, h: 0.78,
      fontFace: FONT, fontSize: 11, color: C.lightText, valign: "top", margin: 0,
    });
    y += 1.04;
  }
});

// ============================================================
// SLIDE 11: APPROVALS, QA & OPEN DEPENDENCIES
// ============================================================
const s11 = pptx.addSlide();
addChrome(s11, "Handoff & Next Steps", "Ready now vs. approvals needed before batching P03 – P12", 11);

addCard(s11, 0.55, 1.35, 5.95, 5.4, { fill: C.white, accent: C.blue });
addPill(s11, 0.82, 1.55, 2.0, "READY NOW", C.greenBg, C.greenText);
s11.addText("Delivered in working repository", {
  x: 0.82, y: 1.98, w: 5.4, h: 0.36,
  fontFace: FONT, fontSize: 18, bold: true, color: C.ink, margin: 0,
});
s11.addText(
  [
    "P01 Static (approved v3 format → v9): Aurelia Hotels realistic workspace label, editable HTML, PNG export, caption, alt text, claims & QA.",
    "P02 Carousel (6 slides): progressive 4-layer templates, numbered PNG exports, contact sheet, caption, alt text, claims & QA.",
    "Master calendar.csv covering all 12 core posts (P01 to P12) with IDs, dates, formats, hooks, CTAs and status tracking.",
    "Deterministic Playwright PNG export pipeline with automatic version & timestamp naming (no overwrites).",
    "This 11-slide PPTX content calendar ready to open directly in PowerPoint or import into Google Slides.",
  ].map((t) => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 10 } })),
  { x: 0.82, y: 2.5, w: 5.4, h: 4.05, fontFace: FONT, fontSize: 12, color: C.ink, valign: "top", margin: 0 }
);

addCard(s11, 6.82, 1.35, 5.96, 5.4, { fill: C.white, accent: C.violet });
addPill(s11, 7.09, 1.55, 2.45, "PENDING FROM ALI / ED", C.amberBg, C.amberText);
s11.addText("Required before P03 – P12 production", {
  x: 7.09, y: 1.98, w: 5.4, h: 0.36,
  fontFace: FONT, fontSize: 18, bold: true, color: C.ink, margin: 0,
});
s11.addText(
  [
    "Official Qiko brand tokens, fonts & light-background logo variant (current tokens in brand/tokens.css are marked draft).",
    "Confirmed Signal assessment CTA destination URL (currently https://qiko.ai placeholder).",
    "Ali sign-off on P01 (including public use of Aurelia Hotels sample 61/100 screenshot) & P02 framework wording.",
    "Approved Signal & Pulse descriptions and any cleared research methodology.",
    "Ed's four reference reels from Ali before scripting P11 and P12.",
    "Remove DRAFT badges and move to publish-ready folder only after Ali approval.",
  ].map((t) => ({ text: t, options: { bullet: true, breakLine: true, paraSpaceAfter: 9 } })),
  { x: 7.09, y: 2.5, w: 5.4, h: 4.05, fontFace: FONT, fontSize: 12, color: C.ink, valign: "top", margin: 0 }
);

await fs.mkdir(path.join(root, "calendar"), { recursive: true });
const out = path.join(root, "calendar", "Qiko_Content_Calendar_P01_to_P12.pptx");
await pptx.writeFile({ fileName: out });
console.log(`Wrote ${path.relative(root, out)}`);
