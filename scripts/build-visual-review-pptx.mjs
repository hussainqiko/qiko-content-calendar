/**
 * Builds a Google Slides–importable PPTX with latest P01–P12 creative exports.
 * Output: calendar/Qiko_Visual_Review_P01_to_P12.pptx
 */
import PptxGenJS from "pptxgenjs";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function latest(dir, label) {
  const files = await fs.readdir(path.join(root, dir));
  const hits = files
    .map((f) => {
      const m = f.match(new RegExp(`_v(\\d+)_${label}\\.png$`));
      return m && { v: Number(m[1]), f };
    })
    .filter(Boolean)
    .sort((a, b) => b.v - a.v);
  if (!hits.length) throw new Error(`No export for ${label} in ${dir}`);
  return path.join(root, dir, hits[0].f);
}

async function latestMany(dir, labels) {
  const out = [];
  for (const label of labels) out.push({ label, path: await latest(dir, label) });
  return out;
}

const C = {
  navy: "0B1220",
  bg: "F4F6FB",
  white: "FFFFFF",
  border: "DCE3F4",
  ink: "0B1220",
  muted: "4A5568",
  cyan: "3EC8FF",
  blue: "5B7CFA",
  violet: "8B5CF6",
};
const FONT = "Calibri";

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.author = "Qiko Content Production";
pptx.title = "Qiko Visual Review | P01 – P12";
pptx.subject = "Latest creative exports for Google Slides import";

function chrome(slide, kicker, title, page) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 4.45, h: 0.08, fill: { color: C.cyan }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 4.45, y: 0, w: 4.45, h: 0.08, fill: { color: C.blue }, line: { transparency: 100 } });
  slide.addShape(pptx.ShapeType.rect, { x: 8.9, y: 0, w: 4.44, h: 0.08, fill: { color: C.violet }, line: { transparency: 100 } });
  slide.addText(kicker.toUpperCase(), {
    x: 0.5, y: 0.22, w: 10, h: 0.26,
    fontFace: FONT, fontSize: 11, bold: true, color: C.blue, charSpacing: 1.2, margin: 0,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 11.45, y: 0.2, w: 1.33, h: 0.3, rectRadius: 0.15,
    fill: { color: C.navy }, line: { transparency: 100 },
  });
  slide.addText("DRAFT", {
    x: 11.45, y: 0.2, w: 1.33, h: 0.3,
    fontFace: FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
  });
  if (title) {
    slide.addText(title, {
      x: 0.5, y: 0.5, w: 12.2, h: 0.45,
      fontFace: FONT, fontSize: 22, bold: true, color: C.ink, margin: 0,
    });
  }
  slide.addText(String(page), {
    x: 12.2, y: 7.1, w: 0.7, h: 0.25,
    fontFace: FONT, fontSize: 11, color: C.muted, align: "right", margin: 0,
  });
  slide.addText("qiko.ai · Import this PPTX into Google Slides (File → Import slides)", {
    x: 0.5, y: 7.1, w: 10.5, h: 0.25,
    fontFace: FONT, fontSize: 11, color: C.muted, margin: 0,
  });
}

function addThumb(slide, imgPath, x, y, w) {
  const h = w * (1350 / 1080);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.03, y: y - 0.03, w: w + 0.06, h: h + 0.06, rectRadius: 0.06,
    fill: { color: C.white }, line: { color: C.border, pt: 0.8 },
  });
  slide.addImage({ path: imgPath, x, y, w, h });
  return h;
}

function addReelThumb(slide, imgPath, x, y, h) {
  const w = h * (1080 / 1920);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.03, y: y - 0.03, w: w + 0.06, h: h + 0.06, rectRadius: 0.06,
    fill: { color: C.white }, line: { color: C.border, pt: 0.8 },
  });
  slide.addImage({ path: imgPath, x, y, w, h });
  return w;
}

const posts = [
  {
    id: "P01", date: "17 Dec 2026", format: "Static",
    title: "Is your company AI ready?",
    dir: "posts/P01/exports",
    labels: ["option-a", "option-c"],
    kind: "static",
  },
  {
    id: "P02", date: "19 Dec 2026", format: "Carousel · 6",
    title: "The four layers of AI readiness",
    dir: "posts/P02/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
    kind: "carousel",
  },
  {
    id: "P03", date: "21 Dec 2026", format: "Static",
    title: "Google visibility is not AI visibility",
    dir: "posts/P03/exports",
    labels: ["static"],
    kind: "static",
  },
  {
    id: "P04", date: "23 Dec 2026", format: "Carousel · 6",
    title: "Can AI recommend your hotel?",
    dir: "posts/P04/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
    kind: "carousel",
  },
  {
    id: "P05", date: "25 Dec 2026", format: "Static · 2 options",
    title: "Christmas greeting",
    dir: "posts/P05/exports",
    labels: ["option-a", "option-b"],
    kind: "static",
  },
  {
    id: "P06", date: "28 Dec 2026", format: "Carousel · 6",
    title: "Are you making the most of your data?",
    dir: "posts/P06/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
    kind: "carousel",
  },
  {
    id: "P07", date: "30 Dec 2026", format: "Static",
    title: "Data is not the same as insight",
    dir: "posts/P07/exports",
    labels: ["static"],
    kind: "static",
  },
  {
    id: "P08", date: "1 Jan 2027", format: "Static",
    title: "Make 2027 the year you become AI ready",
    dir: "posts/P08/exports",
    labels: ["static"],
    kind: "static",
  },
  {
    id: "P09", date: "4 Jan 2027", format: "Carousel · 7",
    title: "Five checks for AI visibility",
    dir: "posts/P09/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06", "slide-07"],
    kind: "carousel",
  },
  {
    id: "P10", date: "7 Jan 2027", format: "Carousel · 6",
    title: "AI visibility: claim vs evidence",
    dir: "posts/P10/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
    kind: "carousel",
  },
  {
    id: "P11", date: "11 Jan 2027", format: "Reel frames · 1080×1920",
    title: "Two hotels, one AI question",
    dir: "posts/P11/exports",
    labels: ["cover", "hook", "query", "result", "limitation", "takeaway"],
    kind: "reel",
  },
  {
    id: "P12", date: "15 Jan 2027", format: "Reel frames · 1080×1920",
    title: "Fact or Hype: Google vs AI",
    dir: "posts/P12/exports",
    labels: ["cover", "hook", "claim", "google", "ai", "compare", "verdict"],
    kind: "reel",
  },
];

// Title
{
  const s = pptx.addSlide();
  chrome(s, "Qiko Content Calendar", null, 1);
  s.addText("Visual review deck", {
    x: 0.5, y: 2.4, w: 12.3, h: 0.7,
    fontFace: FONT, fontSize: 40, bold: true, color: C.ink, margin: 0,
  });
  s.addText("P01 to P12 · latest creative exports", {
    x: 0.5, y: 3.15, w: 12.3, h: 0.45,
    fontFace: FONT, fontSize: 24, color: C.blue, margin: 0,
  });
  s.addText("Open in Google Slides: File → Import slides → Upload this PPTX\nor drag the file into drive.google.com and Open with → Google Slides.", {
    x: 0.5, y: 4.0, w: 11, h: 1.0,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });
}

let page = 2;
for (const post of posts) {
  const imgs = await latestMany(post.dir, post.labels);
  const s = pptx.addSlide();
  chrome(s, `${post.id}  ·  ${post.date}  ·  ${post.format}`, post.title, page++);

  if (post.kind === "static") {
    const n = imgs.length;
    const w = n === 1 ? 3.6 : 3.2;
    const gap = 0.35;
    const total = n * w + (n - 1) * gap;
    let x = (13.333 - total) / 2;
    for (const img of imgs) {
      const h = addThumb(s, img.path, x, 1.2, w);
      s.addText(path.basename(img.path), {
        x, y: 1.2 + h + 0.12, w, h: 0.28,
        fontFace: FONT, fontSize: 11, color: C.muted, align: "center", margin: 0,
      });
      x += w + gap;
    }
  } else if (post.kind === "carousel") {
    const n = imgs.length;
    const w = n <= 6 ? 1.92 : 1.62;
    const gap = 0.12;
    const total = n * w + (n - 1) * gap;
    let x = Math.max(0.45, (13.333 - total) / 2);
    for (const img of imgs) {
      const h = addThumb(s, img.path, x, 1.15, w);
      s.addText(img.label.replace("slide-", ""), {
        x, y: 1.15 + h + 0.08, w, h: 0.24,
        fontFace: FONT, fontSize: 11, bold: true, color: C.blue, align: "center", margin: 0,
      });
      x += w + gap;
    }
  } else {
    const n = imgs.length;
    const gap = 0.1;
    const maxW = 12.5;
    const maxH = 5.5;
    const aspect = 1080 / 1920;
    let h = maxH;
    let w = h * aspect;
    if (n * w + (n - 1) * gap > maxW) {
      w = (maxW - (n - 1) * gap) / n;
      h = w / aspect;
    }
    const total = n * w + (n - 1) * gap;
    let x = (13.333 - total) / 2;
    for (const img of imgs) {
      addReelThumb(s, img.path, x, 1.15, h);
      x += w + gap;
    }
  }
}

await fs.mkdir(path.join(root, "calendar"), { recursive: true });
const out = path.join(root, "calendar", "Qiko_Visual_Review_P01_to_P12.pptx");
await pptx.writeFile({ fileName: out });
console.log(`Wrote ${path.relative(root, out)}`);
