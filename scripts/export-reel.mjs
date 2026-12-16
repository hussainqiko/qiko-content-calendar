import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const postId = (process.argv[2] || "P11").toUpperCase();

const pad = (n) => String(n).padStart(2, "0");
const now = new Date();
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

const jobs = {
  P11: [
    { label: "cover", html: "posts/P11/source/cover.html", seconds: 0 },
    { label: "hook", html: "posts/P11/source/hook.html", seconds: 3 },
    { label: "query", html: "posts/P11/source/query.html", seconds: 6 },
    { label: "result", html: "posts/P11/source/result.html", seconds: 9 },
    { label: "limitation", html: "posts/P11/source/limitation.html", seconds: 7 },
    { label: "takeaway", html: "posts/P11/source/takeaway.html", seconds: 7 },
  ],
  P12: [
    { label: "cover", html: "posts/P12/source/cover.html", seconds: 0 },
    { label: "hook", html: "posts/P12/source/hook.html", seconds: 4 },
    { label: "claim", html: "posts/P12/source/claim.html", seconds: 5 },
    { label: "google", html: "posts/P12/source/google.html", seconds: 8 },
    { label: "ai", html: "posts/P12/source/ai.html", seconds: 8 },
    { label: "compare", html: "posts/P12/source/compare.html", seconds: 7 },
    { label: "verdict", html: "posts/P12/source/verdict.html", seconds: 8 },
  ],
};

if (!jobs[postId]) {
  console.error(`No reel jobs for ${postId}`);
  process.exit(1);
}

const exportsDir = path.join(root, "posts", postId, "exports");
await fs.mkdir(exportsDir, { recursive: true });

async function versionsOf(label) {
  const re = new RegExp(`^${postId}_v(\\d+)_${label}_.+\\.(png|mp4)$`);
  const files = await fs.readdir(exportsDir);
  return files
    .map((f) => {
      const m = f.match(re);
      return m && { v: Number(m[1]), file: f };
    })
    .filter(Boolean)
    .sort((a, b) => a.v - b.v);
}

async function saveVersion(label, buffer, ext = "png") {
  const last = (await versionsOf(label)).at(-1);
  if (last && ext === "png") {
    const lastPath = path.join(exportsDir, last.file);
    if (last.file.endsWith(".png")) {
      const prev = await fs.readFile(lastPath);
      if (prev.equals(buffer)) {
        console.log(`Unchanged ${last.file}`);
        return { path: lastPath, changed: false, v: last.v };
      }
    }
  }
  const v = (last?.v ?? 0) + 1;
  const outPath = path.join(exportsDir, `${postId}_v${v}_${label}_${stamp}.${ext}`);
  await fs.writeFile(outPath, buffer);
  console.log(`Wrote ${path.relative(root, outPath)}`);
  return { path: outPath, changed: true, v };
}

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 1,
});

const framePaths = [];
for (const job of jobs[postId]) {
  const htmlPath = path.join(root, job.html);
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
  const box = await page.evaluate(() => {
    const el = document.querySelector(".canvas, body");
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  });
  if (box.w !== 1080 || box.h !== 1920) {
    throw new Error(`Unexpected canvas size for ${job.html}: ${box.w}x${box.h}`);
  }
  const buffer = await page.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 1080, height: 1920 },
  });
  const saved = await saveVersion(job.label, buffer, "png");
  if (job.seconds > 0) framePaths.push({ path: saved.path, seconds: job.seconds, label: job.label });
}

await browser.close();

// Build MP4 from timed frames when ffmpeg is available.
function findFfmpeg() {
  const which = spawnSync(process.platform === "win32" ? "where" : "which", ["ffmpeg"], {
    encoding: "utf8",
  });
  if (which.status === 0) {
    const line = which.stdout.trim().split(/\r?\n/)[0];
    if (line) return line;
  }
  const local = path.join(
    os.homedir(),
    "AppData",
    "Local",
    "ms-playwright",
    "ffmpeg-1013",
    "ffmpeg-win64.exe"
  );
  return local;
}

const ffmpeg = findFfmpeg();
try {
  await fs.access(ffmpeg);
} catch {
  console.warn(`ffmpeg not found (${ffmpeg}); PNG frames exported only.`);
  process.exit(0);
}

const listFile = path.join(exportsDir, `_concat_${stamp}.txt`);
const listBody = framePaths
  .map((f) => `file '${f.path.replace(/\\/g, "/")}'\nduration ${f.seconds}`)
  .join("\n");
// concat demuxer needs the last file repeated without duration for stills
const last = framePaths.at(-1);
const concat = `${listBody}\nfile '${last.path.replace(/\\/g, "/")}'\n`;
await fs.writeFile(listFile, concat, "utf8");

const mp4Name = `${postId}_v1_reel_${stamp}.mp4`;
const mp4Path = path.join(exportsDir, mp4Name);
const result = spawnSync(
  ffmpeg,
  [
    "-y",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    listFile,
    "-vf",
    "fps=30,format=yuv420p",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    mp4Path,
  ],
  { encoding: "utf8" }
);

await fs.unlink(listFile).catch(() => {});

if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  console.warn("MP4 encode failed; PNG frames remain.");
  process.exit(0);
}

console.log(`Wrote ${path.relative(root, mp4Path)}`);
