/**
 * One PPTX slide per creative: [ image | caption ]
 * Output: calendar/Qiko_Image_Caption_P01_to_P12.pptx
 */
import PptxGenJS from "pptxgenjs";
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function latestPng(dir, label) {
  const abs = path.join(root, dir);
  let files = [];
  try {
    files = await fs.readdir(abs);
  } catch {
    return null;
  }
  const hits = files
    .map((f) => {
      const m = f.match(new RegExp(`_v(\\d+)_${label}\\.png$`, "i"));
      return m && { v: Number(m[1]), f };
    })
    .filter(Boolean)
    .sort((a, b) => b.v - a.v);
  return hits.length ? path.join(abs, hits[0].f) : null;
}

async function readCaption(postId) {
  const p = path.join(root, "posts", postId, "caption.txt");
  try {
    return (await fs.readFile(p, "utf8")).trim();
  } catch {
    return "";
  }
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

/** @type {{id:string,date:string,format:string,topic:string,dir:string,labels:string[],portrait?:boolean}[]} */
const posts = [
  {
    id: "P01",
    date: "17 Dec 2026",
    format: "Static",
    topic: "Is your company AI ready?",
    dir: "posts/P01/exports",
    labels: ["option-a", "option-c", "option-b"],
  },
  {
    id: "P02",
    date: "19 Dec 2026",
    format: "Carousel",
    topic: "The four layers of AI readiness",
    dir: "posts/P02/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
  },
  {
    id: "P03",
    date: "21 Dec 2026",
    format: "Static",
    topic: "Google visibility is not AI visibility",
    dir: "posts/P03/exports",
    labels: ["static"],
  },
  {
    id: "P04",
    date: "23 Dec 2026",
    format: "Carousel",
    topic: "Can AI recommend your hotel?",
    dir: "posts/P04/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
  },
  {
    id: "P05",
    date: "25 Dec 2026",
    format: "Static",
    topic: "Christmas greeting",
    dir: "posts/P05/exports",
    labels: ["option-a", "option-b"],
  },
  {
    id: "P06",
    date: "28 Dec 2026",
    format: "Carousel",
    topic: "Are you making the most of your data?",
    dir: "posts/P06/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
  },
  {
    id: "P07",
    date: "30 Dec 2026",
    format: "Static",
    topic: "Data is not the same as insight",
    dir: "posts/P07/exports",
    labels: ["static"],
  },
  {
    id: "P08",
    date: "1 Jan 2027",
    format: "Static",
    topic: "Make 2027 the year you become AI ready",
    dir: "posts/P08/exports",
    labels: ["static"],
  },
  {
    id: "P09",
    date: "4 Jan 2027",
    format: "Carousel",
    topic: "Five checks for AI visibility",
    dir: "posts/P09/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06", "slide-07"],
  },
  {
    id: "P10",
    date: "7 Jan 2027",
    format: "Carousel",
    topic: "AI visibility: claim vs evidence",
    dir: "posts/P10/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
  },
  {
    id: "P11",
    date: "11 Jan 2027",
    format: "Reel",
    topic: "Two hotels, one AI question",
    dir: "posts/P11/exports",
    labels: ["cover", "hook", "query", "result", "limitation", "takeaway"],
    portrait: true,
  },
  {
    id: "P12",
    date: "15 Jan 2027",
    format: "Reel",
    topic: "Fact or Hype: Google vs AI",
    dir: "posts/P12/exports",
    labels: ["cover", "hook", "claim", "google", "ai", "compare", "verdict"],
    portrait: true,
  },
];

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.author = "Qiko Content Production";
pptx.title = "Qiko Image + Caption Review | P01 – P12";
pptx.subject = "One slide per creative: image left, caption right";

function addChrome(slide, pageNum, total) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 4.45, h: 0.07, fill: { color: C.cyan }, line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 4.45, y: 0, w: 4.45, h: 0.07, fill: { color: C.blue }, line: { transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 8.9, y: 0, w: 4.433, h: 0.07, fill: { color: C.violet }, line: { transparency: 100 },
  });
  slide.addText(`Hussain - Draft · ${pageNum} / ${total}`, {
    x: 0.4, y: 7.15, w: 8, h: 0.25,
    fontFace: FONT, fontSize: 11, color: C.muted, margin: 0,
  });
  slide.addText("qiko.ai", {
    x: 11.2, y: 7.15, w: 1.7, h: 0.25,
    fontFace: FONT, fontSize: 11, color: C.muted, align: "right", margin: 0,
  });
}

function fitImage(slide, imgPath, boxX, boxY, boxW, boxH, portrait) {
  // Feed 1080x1350 vs reel 1080x1920
  const aspect = portrait ? 1080 / 1920 : 1080 / 1350;
  let w = boxW;
  let h = w / aspect;
  if (h > boxH) {
    h = boxH;
    w = h * aspect;
  }
  const x = boxX + (boxW - w) / 2;
  const y = boxY + (boxH - h) / 2;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.04,
    y: y - 0.04,
    w: w + 0.08,
    h: h + 0.08,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, pt: 1 },
  });
  slide.addImage({ path: imgPath, x, y, w, h });
}

// Collect pages first so we know total
const pages = [];
for (const post of posts) {
  const caption = await readCaption(post.id);
  for (const label of post.labels) {
    const img = await latestPng(post.dir, label);
    if (!img) {
      console.warn(`Skip missing ${post.id} ${label}`);
      continue;
    }
    pages.push({ post, label, img, caption });
  }
}

const total = pages.length + 1; // + title

// Title
{
  const s = pptx.addSlide();
  addChrome(s, 1, total);
  s.addText("Image + Caption review", {
    x: 0.6, y: 2.35, w: 12, h: 0.7,
    fontFace: FONT, fontSize: 40, bold: true, color: C.ink, margin: 0,
  });
  s.addText("Each slide = [ creative image  |  Instagram caption ]", {
    x: 0.6, y: 3.15, w: 12, h: 0.45,
    fontFace: FONT, fontSize: 22, color: C.blue, margin: 0,
  });
  s.addText(`P01–P12 · ${pages.length} creative slides · Hussain - Draft`, {
    x: 0.6, y: 3.8, w: 12, h: 0.4,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });
}

let pageNum = 2;
for (const item of pages) {
  const { post, label, img, caption } = item;
  const s = pptx.addSlide();
  addChrome(s, pageNum, total);

  // Left panel — image
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.35, y: 0.28, w: 6.7, h: 6.7,
    rectRadius: 0.12,
    fill: { color: C.white },
    line: { color: C.border, pt: 1 },
  });
  fitImage(s, img, 0.5, 0.42, 6.4, 6.4, Boolean(post.portrait));

  // Divider
  s.addShape(pptx.ShapeType.rect, {
    x: 7.2, y: 0.45, w: 0.02, h: 6.4,
    fill: { color: C.border },
    line: { transparency: 100 },
  });

  // Right panel — caption
  s.addText(`${post.id}  ·  ${post.date}  ·  ${post.format}`, {
    x: 7.5, y: 0.35, w: 5.4, h: 0.32,
    fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0,
  });
  s.addText(post.topic, {
    x: 7.5, y: 0.7, w: 5.4, h: 0.7,
    fontFace: FONT, fontSize: 20, bold: true, color: C.ink, margin: 0,
  });
  s.addText(`Asset · ${label}`, {
    x: 7.5, y: 1.4, w: 5.4, h: 0.28,
    fontFace: FONT, fontSize: 12, color: C.muted, margin: 0,
  });
  s.addText("CAPTION", {
    x: 7.5, y: 1.85, w: 5.4, h: 0.28,
    fontFace: FONT, fontSize: 11, bold: true, color: C.violet, charSpacing: 1.2, margin: 0,
  });
  s.addText(caption || "(no caption.txt)", {
    x: 7.5, y: 2.2, w: 5.4, h: 4.55,
    fontFace: FONT, fontSize: 13, color: C.ink, valign: "top", margin: 0,
  });

  pageNum += 1;
}

await fs.mkdir(path.join(root, "calendar"), { recursive: true });
const out = path.join(root, "calendar", "Qiko_Image_Caption_P01_to_P12.pptx");
await pptx.writeFile({ fileName: out });
console.log(`Wrote ${path.relative(root, out)} (${pages.length} image|caption slides + title)`);
