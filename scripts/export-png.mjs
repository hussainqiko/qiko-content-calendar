import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const postId = (process.argv[2] || "P01").toUpperCase();
const onlyLabel = process.argv[3];

const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

// Output name: <POST>_v<N>_<label>_<YYYY-MM-DD_HH-mm-ss>.png, versioned per label.
const jobs = {
  P01: [
    { label: "option-a", html: "posts/P01/source/p01-option-a.html" },
    { label: "option-b", html: "posts/P01/source/p01-option-b.html" },
    { label: "option-c", html: "posts/P01/source/p01-option-c.html" },
  ],
  P10: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P10/source/slide-${id}.html` };
  }),
  P09: [1, 2, 3, 4, 5, 6, 7].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P09/source/slide-${id}.html` };
  }),

  P08: [{ label: "static", html: "posts/P08/source/p08.html" }],
  P07: [{ label: "static", html: "posts/P07/source/p07.html" }],
  P06: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P06/source/slide-${id}.html` };
  }),
  P05: [
    { label: "option-a", html: "posts/P05/source/p05-option-a.html" },
    { label: "option-b", html: "posts/P05/source/p05-option-b.html" },
  ],
  P03: [{ label: "static", html: "posts/P03/source/p03.html" }],
  P04: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P04/source/slide-${id}.html` };
  }),
  P02: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P02/source/slide-${id}.html` };
  }),
};

if (!jobs[postId]) {
  console.error(`No export jobs for ${postId}`);
  process.exit(1);
}

const exportsDir = path.join(root, "posts", postId, "exports");
await fs.mkdir(exportsDir, { recursive: true });

async function versionsOf(label) {
  const re = new RegExp(`^${postId}_v(\\d+)_${label}_.+\\.png$`);
  const files = await fs.readdir(exportsDir);
  return files
    .map((f) => {
      const m = f.match(re);
      return m && { v: Number(m[1]), file: f };
    })
    .filter(Boolean)
    .sort((a, b) => a.v - b.v);
}

// Skips writing when the render is byte-identical to the latest version.
async function saveVersion(label, buffer) {
  const last = (await versionsOf(label)).at(-1);
  if (last) {
    const lastPath = path.join(exportsDir, last.file);
    const prev = await fs.readFile(lastPath);
    if (prev.equals(buffer)) {
      console.log(`Unchanged ${last.file}`);
      return { path: lastPath, changed: false };
    }
  }
  const v = (last?.v ?? 0) + 1;
  const outPath = path.join(exportsDir, `${postId}_v${v}_${label}_${stamp}.png`);
  await fs.writeFile(outPath, buffer);
  console.log(`Wrote ${path.relative(root, outPath)}`);
  return { path: outPath, changed: true };
}

const selected = onlyLabel ? jobs[postId].filter((j) => j.label === onlyLabel) : jobs[postId];
if (!selected.length) {
  console.error(`No job "${onlyLabel}" for ${postId}`);
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1080, height: 1350 },
  deviceScaleFactor: 1,
});

const written = [];
let anyChanged = false;
for (const job of selected) {
  const htmlPath = path.join(root, job.html);
  const url = pathToFileURL(htmlPath).href;
  await page.goto(url, { waitUntil: "networkidle" });
  const box = await page.evaluate(() => {
    const el = document.querySelector(".canvas, body");
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  });
  if (box.w !== 1080 || box.h !== 1350) {
    throw new Error(`Unexpected canvas size for ${job.html}: ${box.w}x${box.h}`);
  }
  const buffer = await page.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 1080, height: 1350 },
  });
  const saved = await saveVersion(job.label, buffer);
  written.push(saved.path);
  anyChanged ||= saved.changed;
}

if ((postId === "P02" || postId === "P04" || postId === "P06" || postId === "P09" || postId === "P10") && !onlyLabel) {
  const thumbs = [];
  for (const filePath of written) {
    const bytes = await fs.readFile(filePath);
    thumbs.push(`data:image/png;base64,${bytes.toString("base64")}`);
  }
  const cols = 3;
  const rows = Math.ceil(thumbs.length / cols);
  const sheetW = 80 + cols * 720 + (cols - 1) * 20;
  const sheetH = 154 + rows * 900 + (rows - 1) * 20;
  const total = String(thumbs.length).padStart(2, "0");
  const sheetHtml = `<!DOCTYPE html>
<html><head><meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${sheetW}px;
    height: ${sheetH}px;
    padding: 40px;
    background: #0b1220;
    font-family: "Segoe UI", sans-serif;
    color: #fff;
  }
  h1 { font-size: 34px; margin-bottom: 24px; font-weight: 700; }
  .grid {
    display: grid;
    grid-template-columns: repeat(${cols}, 720px);
    grid-template-rows: repeat(${rows}, 900px);
    gap: 20px;
  }
  figure {
    position: relative;
    margin: 0;
    width: 720px;
    height: 900px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.08);
  }
  img { width: 720px; height: 900px; object-fit: cover; display: block; }
  figcaption {
    position: absolute;
    left: 12px;
    top: 12px;
    padding: 8px 12px;
    border-radius: 999px;
    font-size: 16px;
    font-weight: 700;
    background: rgba(11, 18, 32, 0.85);
  }
</style></head>
<body>
  <h1>${postId} · Contact sheet (DRAFT)</h1>
  <div class="grid">
    ${thumbs
      .map(
        (src, i) =>
          `<figure><img src="${src}" alt="Slide ${i + 1}" /><figcaption>Slide ${String(i + 1).padStart(2, "0")} / ${total}</figcaption></figure>`
      )
      .join("\n")}
  </div>
</body></html>`;

  const sheetPage = await browser.newPage({
    viewport: { width: sheetW, height: sheetH },
    deviceScaleFactor: 1,
  });
  await sheetPage.setContent(sheetHtml, { waitUntil: "networkidle" });
  await sheetPage.evaluate(async () => {
    const imgs = [...document.images];
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res, rej) => {
              img.onload = () => res();
              img.onerror = () => rej(new Error("image failed"));
            })
      )
    );
  });
  const sheetBuffer = await sheetPage.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: sheetW, height: sheetH },
  });
  await sheetPage.close();
  await saveVersion("contact-sheet", sheetBuffer);
}

await browser.close();
