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
  /** Soft corner watermark — readable but not competing with caption */
  idWash: "B8C4E8",
};
const FONT = "Arial";

/** @type {{id:string,date:string,format:string,topic:string,dir:string,labels:string[],portrait?:boolean,video?:string,videoDriveUrl?:string}[]} */
const posts = [
  {
    id: "P01",
    date: "17 Dec 2026",
    format: "Static",
    topic: "Is your company AI ready?",
    dir: "posts/P01/exports",
    // Draft-only labels for MCP / Google Slides. Archive options stay in calendar-ui only.
    labels: ["option-c", "option-c2"],
  },
  {
    id: "P02",
    date: "19 Dec 2026",
    format: "Carousel",
    topic: "The four layers of AI readiness",
    dir: "posts/P02/exports",
    labels: ["gates-01", "gates-02", "gates-03", "gates-04", "gates-05", "gates-06"],
  },
  {
    id: "P03",
    date: "21 Dec 2026",
    format: "Carousel",
    topic: "Google vs AI",
    dir: "posts/P03/exports",
    labels: ["slide-01", "slide-02", "slide-03"],
  },
  {
    id: "P04",
    date: "23 Dec 2026",
    format: "Carousel",
    topic: "Would AI recommend your hotel to this guest?",
    dir: "posts/P04/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04"],
  },
  {
    id: "P05",
    date: "25 Dec 2026",
    format: "Static",
    topic: "Christmas greeting",
    dir: "posts/P05/exports",
    labels: ["option-c", "option-d", "option-e"],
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
    format: "Carousel",
    topic: "Is AI getting your business right?",
    dir: "posts/P07/exports",
    labels: ["slide-01", "slide-02", "slide-03", "slide-04", "slide-05", "slide-06"],
  },
  {
    id: "P08",
    date: "1 Jan 2027",
    format: "Static",
    topic: "A new year for how people discover",
    dir: "posts/P08/exports",
    labels: ["option-a"],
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
    topic: "Which hotel does AI actually pick?",
    dir: "posts/P11/exports",
    labels: ["option-a"],
    portrait: true,
  },
  {
    id: "P12",
    date: "15 Jan 2027",
    format: "Reel",
    topic: "Same question. Two very different answers.",
    dir: "posts/P12/exports",
    labels: ["option-a"],
    portrait: true,
  },
  {
    id: "P14",
    date: "19 Jan 2027",
    format: "Static",
    topic: "Skip the 5-year predictions. Check what AI says today.",
    dir: "posts/P14/exports",
    labels: ["option-a"],
  },
  {
    id: "P15",
    date: "21 Jan 2027",
    format: "Carousel",
    topic: "What changed in AI this week.",
    dir: "posts/P15/exports",
    labels: ["option-a"],
  },
  {
    id: "P18",
    date: "23 Jan 2027",
    format: "Reel",
    topic: "Your customer just asked AI. Did it name you?",
    dir: "posts/P18/exports",
    labels: ["template"],
    portrait: true,
    // No embedded video slide — Drive link on cover (Slides strips PPTX video).
    videoDriveUrl: "https://drive.google.com/file/d/1dR_fD6ZFg5hgqnjXJ8HoIBPCAUtiI6ZN/view?usp=drivesdk",
  },
  {
    id: "P19",
    date: "26 Jan 2027",
    format: "Reel",
    topic: "AI is unlocking hard science startups.",
    dir: "posts/P19/exports",
    labels: ["template"],
    portrait: true,
    // No embedded video slide — Drive link on cover (Slides strips PPTX video).
    videoDriveUrl: "https://drive.google.com/file/d/1OUfWP37rzp2aTP7Y_PuIXvjnAFnFyZUv/view?usp=drivesdk",
  },
  {
    id: "P20",
    date: "28 Jan 2027",
    format: "Reel",
    topic: "AI Builds Real Jobs.",
    dir: "posts/P20/exports",
    labels: ["poster"],
    portrait: true,
    // No embedded video slide — Drive link on cover (Slides strips PPTX video).
    videoDriveUrl: "https://drive.google.com/file/d/1dCcWnPl6MS2nmF0BHh4LsXWWq7lbeKYW/view?usp=drivesdk",
  },
  {
    id: "AIW01",
    date: "17 Jan 2027",
    format: "Carousel",
    topic: "Qiko AI Watch / 01 · GPT-6.3 Astra",
    dir: "posts/AIW01/exports",
    labels: [
      "01-cover", "02-document", "03-cars", "04-car-diagnosis", "05-property-tour",
      "06-football", "07-tennis", "08-environment", "09-water-simulation", "10-closing",
    ],
  },
];

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.author = "Qiko Content Production";
pptx.title = "Qiko Image + Caption Review | P01 – AIW01";
pptx.subject = "One large image per slide so creative text stays readable";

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

function addFittedImage(slide, imgPath, x, y, w, h) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.03, y: y - 0.03, w: w + 0.06, h: h + 0.06, rectRadius: 0.06,
    fill: { color: C.white }, line: { color: C.border, pt: 0.8 },
  });
  slide.addImage({ path: imgPath, x, y, w, h });
}

function designIdFromPath(imgPath) {
  const file = path.basename(imgPath).replace(/\.[a-z0-9]+$/i, "");
  const match = file.match(/^([A-Za-z0-9]+)_v(\d+)_(.+)$/);
  if (match) return `${match[1]}-${match[3]} · v${match[2]}`;
  return file;
}

/** One large image: fill left column; keep aspect so small creative text stays readable. */
function largeImageBox(portrait) {
  const aspect = portrait ? 1080 / 1920 : 1080 / 1350;
  const maxH = 6.35;
  const maxW = 8.35;
  let h = maxH;
  let w = h * aspect;
  if (w > maxW) {
    w = maxW;
    h = w / aspect;
  }
  return { w, h, x: 0.35, y: 0.95 + (maxH - h) / 2 };
}

const decks = [];
for (const post of posts) {
  const caption = await readCaption(post.id);
  const imgs = [];
  for (const label of post.labels) {
    const img = await latestPng(post.dir, label);
    if (!img) {
      console.warn(`Skip missing ${post.id} ${label}`);
      continue;
    }
    imgs.push({ label, img });
  }
  if (!imgs.length) continue;
  const videoPath = post.video ? path.join(root, post.video) : null;
  decks.push({ post, caption, imgs, videoPath });
}

const imagePages = decks.reduce((n, d) => n + d.imgs.length + (d.videoPath ? 1 : 0), 0);
const total = imagePages + 1;

{
  const s = pptx.addSlide();
  addChrome(s, 1, total);
  s.addText("Image + Caption review", {
    x: 0.6, y: 2.35, w: 12, h: 0.7,
    fontFace: FONT, fontSize: 40, bold: true, color: C.ink, margin: 0,
  });
  s.addText("One large image per slide so creative text stays readable.", {
    x: 0.6, y: 3.15, w: 12, h: 0.45,
    fontFace: FONT, fontSize: 22, color: C.blue, margin: 0,
  });
  s.addText(`P01–P12, P14, P15, AIW01 · ${decks.length} posts · ${imagePages} images · Hussain - Draft`, {
    x: 0.6, y: 3.8, w: 12, h: 0.4,
    fontFace: FONT, fontSize: 16, color: C.muted, margin: 0,
  });
}

let pageNum = 2;
for (const { post, caption, imgs, videoPath } of decks) {
  const portrait = Boolean(post.portrait);
  const box = largeImageBox(portrait);
  const sideX = box.x + box.w + 0.28;
  const sideW = 12.95 - sideX;
  const mediaCount = imgs.length + (videoPath ? 1 : 0);

  imgs.forEach((item, i) => {
    const s = pptx.addSlide();
    addChrome(s, pageNum, total);
    const designId = designIdFromPath(item.img);

    s.addText(`${post.id}  ·  ${post.date}  ·  ${post.format}  ·  ${i + 1}/${mediaCount}`, {
      x: 0.35, y: 0.16, w: 12.5, h: 0.26,
      fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0,
    });
    s.addText(post.topic, {
      x: 0.35, y: 0.42, w: box.w + 0.1, h: 0.42,
      fontFace: FONT, fontSize: 18, bold: true, color: C.ink, margin: 0,
    });

    addFittedImage(s, item.img, box.x, box.y, box.w, box.h);

    // Corner Design ID — large light wash (post id) for fast flip-through
    s.addText(post.id, {
      x: 8.6,
      y: 0.08,
      w: 4.5,
      h: 1.35,
      fontFace: FONT,
      fontSize: 96,
      bold: true,
      color: C.idWash,
      align: "right",
      valign: "middle",
      margin: 0,
    });

    s.addText("DESIGN ID", {
      x: sideX, y: 1.35, w: sideW, h: 0.22,
      fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
    });
    s.addText(designId, {
      x: sideX, y: 1.56, w: sideW, h: 0.34,
      fontFace: FONT, fontSize: 14, bold: true, color: C.ink, margin: 0,
    });
    s.addText(`Label · ${item.label}`, {
      x: sideX, y: 1.92, w: sideW, h: 0.26,
      fontFace: FONT, fontSize: 12, color: C.muted, margin: 0,
    });
    let captionY = 2.35;
    if (post.videoDriveUrl) {
      s.addText("REEL VIDEO", {
        x: sideX, y: captionY, w: sideW, h: 0.22,
        fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
      });
      s.addText("▶ Play reel on Google Drive", {
        x: sideX, y: captionY + 0.24, w: sideW, h: 0.32,
        fontFace: FONT, fontSize: 14, bold: true, color: C.blue, margin: 0,
        hyperlink: { url: post.videoDriveUrl },
      });
      s.addText(post.videoDriveUrl, {
        x: sideX, y: captionY + 0.56, w: sideW, h: 0.55,
        fontFace: FONT, fontSize: 11, color: C.muted, margin: 0, valign: "top",
        hyperlink: { url: post.videoDriveUrl },
      });
      captionY = 3.25;
    }
    s.addText("CAPTION", {
      x: sideX, y: captionY, w: sideW, h: 0.24,
      fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
    });
    s.addText(caption || "(no caption.txt)", {
      x: sideX, y: captionY + 0.28, w: sideW, h: Math.max(2.8, 6.85 - (captionY + 0.28)),
      fontFace: FONT, fontSize: 13, color: C.ink, valign: "top", margin: 0, fit: "shrink",
    });

    pageNum += 1;
  });

  if (videoPath) {
    const s = pptx.addSlide();
    addChrome(s, pageNum, total);
    const idx = imgs.length + 1;
    s.addText(`${post.id}  ·  ${post.date}  ·  ${post.format}  ·  ${idx}/${mediaCount}`, {
      x: 0.35, y: 0.16, w: 12.5, h: 0.26,
      fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0,
    });
    s.addText(post.topic, {
      x: 0.35, y: 0.42, w: box.w + 0.1, h: 0.42,
      fontFace: FONT, fontSize: 18, bold: true, color: C.ink, margin: 0,
    });
    s.addShape(pptx.ShapeType.roundRect, {
      x: box.x - 0.03, y: box.y - 0.03, w: box.w + 0.06, h: box.h + 0.06, rectRadius: 0.06,
      fill: { color: C.white }, line: { color: C.border, pt: 0.8 },
    });
    s.addMedia({
      type: "video",
      path: videoPath,
      x: box.x,
      y: box.y,
      w: box.w,
      h: box.h,
    });
    s.addText(post.id, {
      x: 8.6, y: 0.08, w: 4.5, h: 1.35,
      fontFace: FONT, fontSize: 96, bold: true, color: C.idWash,
      align: "right", valign: "middle", margin: 0,
    });
    s.addText("DESIGN ID", {
      x: sideX, y: 1.35, w: sideW, h: 0.22,
      fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
    });
    s.addText(`${post.id}-reel`, {
      x: sideX, y: 1.56, w: sideW, h: 0.34,
      fontFace: FONT, fontSize: 14, bold: true, color: C.ink, margin: 0,
    });
    s.addText("Label · reel", {
      x: sideX, y: 1.92, w: sideW, h: 0.26,
      fontFace: FONT, fontSize: 12, color: C.muted, margin: 0,
    });
    let captionY = 2.35;
    if (post.videoDriveUrl) {
      s.addText("REEL VIDEO", {
        x: sideX, y: captionY, w: sideW, h: 0.22,
        fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
      });
      s.addText("▶ Play reel on Google Drive", {
        x: sideX, y: captionY + 0.24, w: sideW, h: 0.32,
        fontFace: FONT, fontSize: 14, bold: true, color: C.blue, margin: 0,
        hyperlink: { url: post.videoDriveUrl },
      });
      s.addText(post.videoDriveUrl, {
        x: sideX, y: captionY + 0.56, w: sideW, h: 0.55,
        fontFace: FONT, fontSize: 11, color: C.muted, margin: 0, valign: "top",
        hyperlink: { url: post.videoDriveUrl },
      });
      captionY = 3.25;
    }
    s.addText("CAPTION", {
      x: sideX, y: captionY, w: sideW, h: 0.24,
      fontFace: FONT, fontSize: 10, bold: true, color: C.violet, charSpacing: 1.1, margin: 0,
    });
    s.addText(caption || "(no caption.txt)", {
      x: sideX, y: captionY + 0.28, w: sideW, h: Math.max(2.8, 6.85 - (captionY + 0.28)),
      fontFace: FONT, fontSize: 13, color: C.ink, valign: "top", margin: 0, fit: "shrink",
    });
    pageNum += 1;
  }

  console.log(`${post.id}: ${imgs.length} image slide(s)${videoPath ? " + 1 video" : ""}`);
}

await fs.mkdir(path.join(root, "calendar"), { recursive: true });
const out = path.join(root, "calendar", "Qiko_Image_Caption_P01_to_P12.pptx");
await pptx.writeFile({ fileName: out });
console.log(`Wrote ${path.relative(root, out)} (${decks.length} posts + title)`);
