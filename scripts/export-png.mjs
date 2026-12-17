import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const postId = (process.argv[2] || "P01").toUpperCase();
const args = process.argv.slice(3);
const forceV1 = args.includes("--force-v1");
const onlyLabel = args.find((a) => !a.startsWith("--"));

// Output name: <POST>_v<N>_<label>.png, versioned per label.
const jobs = {
  P01: [
    { label: "option-a", html: "posts/P01/source/p01-option-a.html" },
    { label: "option-a-classic", html: "posts/P01/source/p01-option-a-classic.html" },
    { label: "option-b", html: "posts/P01/source/p01-option-b.html" },
    { label: "option-c", html: "posts/P01/source/p01-option-c.html" },
    { label: "option-c2", html: "posts/P01/source/p01-option-c2.html" },
    { label: "option-d", html: "posts/P01/source/p01-option-d.html" },
    { label: "option-e", html: "posts/P01/source/p01-option-e.html" },
  ],
  P15: [
    { label: "option-a", html: "posts/P15/source/p15-option-a.html" },
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const id = String(n).padStart(2, "0");
      return { label: `slide-${id}`, html: `posts/P15/source/slide-${id}.html` };
    }),
  ],
  P14: [
    { label: "option-a", html: "posts/P14/source/p14-option-a.html" },
    { label: "slide-01", html: "posts/P14/source/slide-01.html" },
  ],
  P10: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P10/source/slide-${id}.html` };
  }),
  P09: [1, 2, 3, 4, 5, 6, 7].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P09/source/slide-${id}.html` };
  }),

  P08: [
    { label: "option-a", html: "posts/P08/source/p08-option-a.html" },
    { label: "static", html: "posts/P08/source/p08.html" },
  ],
  P07: [
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const id = String(n).padStart(2, "0");
      return { label: `slide-${id}`, html: `posts/P07/source/slide-${id}.html` };
    }),
    { label: "option-a", html: "posts/P07/source/p07-option-a.html" },
    { label: "static", html: "posts/P07/source/p07.html" },
  ],
  P06: [1, 2, 3, 4, 5, 6].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P06/source/slide-${id}.html` };
  }),
  P05: [
    { label: "option-a", html: "posts/P05/source/p05-option-a.html" },
    { label: "option-b", html: "posts/P05/source/p05-option-b.html" },
    { label: "option-c", html: "posts/P05/source/p05-option-c.html" },
    { label: "option-d", html: "posts/P05/source/p05-option-d.html" },
    { label: "option-e", html: "posts/P05/source/p05-option-e.html" },
  ],
  P03: [
    { label: "slide-01", html: "posts/P03/source/slide-01.html" },
    { label: "slide-02", html: "posts/P03/source/slide-02.html" },
    { label: "slide-03", html: "posts/P03/source/slide-03.html" },
  ],
  P04: [1, 2, 3, 4].map((n) => {
    const id = String(n).padStart(2, "0");
    return { label: `slide-${id}`, html: `posts/P04/source/slide-${id}.html` };
  }),
  P02: [
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const id = String(n).padStart(2, "0");
      return { label: `slide-${id}`, html: `posts/P02/source/slide-${id}.html` };
    }),
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const id = String(n).padStart(2, "0");
      return { label: `studio-${id}`, html: `posts/P02/source/studio-${id}.html` };
    }),
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const id = String(n).padStart(2, "0");
      return { label: `gates-${id}`, html: `posts/P02/source/gates-${id}.html` };
    }),
  ],
  AIW01: [
    { label: "01-cover", html: "posts/AIW01/source/01-cover.html" },
    { label: "02-document", html: "posts/AIW01/source/02-document.html" },
    { label: "03-cars", html: "posts/AIW01/source/03-cars.html" },
    { label: "04-car-diagnosis", html: "posts/AIW01/source/04-car-diagnosis.html" },
    { label: "05-property-tour", html: "posts/AIW01/source/05-property-tour.html" },
    { label: "06-football", html: "posts/AIW01/source/06-football.html" },
    { label: "07-tennis", html: "posts/AIW01/source/07-tennis.html" },
    { label: "08-environment", html: "posts/AIW01/source/08-environment.html" },
    { label: "09-water-simulation", html: "posts/AIW01/source/09-water-simulation.html" },
    { label: "10-closing", html: "posts/AIW01/source/10-closing.html" },
  ],
};

if (!jobs[postId]) {
  console.error(`No export jobs for ${postId}`);
  process.exit(1);
}

const exportsDir = path.join(root, "posts", postId, "exports");
await fs.mkdir(exportsDir, { recursive: true });

async function versionsOf(label) {
  const re = new RegExp(`^${postId}_v(\\d+)_${label}\\.png$`);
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
  if (forceV1) {
    const outPath = path.join(exportsDir, `${postId}_v1_${label}.png`);
    await fs.writeFile(outPath, buffer);
    console.log(`Wrote ${path.relative(root, outPath)} (force v1)`);
    return { path: outPath, changed: true };
  }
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
  const outPath = path.join(exportsDir, `${postId}_v${v}_${label}.png`);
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
  await saveVersion(job.label, buffer);
}

await browser.close();
