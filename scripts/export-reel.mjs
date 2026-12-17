import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import fs from "node:fs/promises";
import { spawnSync } from "node:child_process";
import os from "node:os";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const postId = (process.argv[2] || "P11").toUpperCase();
const framesOnly = process.argv.includes("--frames-only");
const forceV1 = process.argv.includes("--force-v1");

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
  P18: [
    { label: "template", html: "posts/P18/source/p18-template.html", seconds: 0 },
  ],
  P19: [
    { label: "template", html: "posts/P19/source/p19-template.html", seconds: 0 },
  ],
};

if (!jobs[postId]) {
  console.error(`No reel jobs for ${postId}`);
  process.exit(1);
}

// Optional VO manifest (P11 talking host) overrides scene durations + muxes audio.
const voByLabel = new Map();
try {
  const voManifestPath = path.join(root, `posts/${postId}/source/vo/manifest.json`);
  const vo = JSON.parse(await fs.readFile(voManifestPath, "utf8"));
  for (const scene of vo.scenes || []) {
    voByLabel.set(scene.id, scene);
  }
  for (const job of jobs[postId]) {
    const voScene = voByLabel.get(job.label);
    if (voScene?.seconds) job.seconds = voScene.seconds;
  }
  console.log(`VO manifest loaded for ${postId} (${voByLabel.size} scenes)`);
} catch {
  // no VO for this post
}

const exportsDir = path.join(root, "posts", postId, "exports");
await fs.mkdir(exportsDir, { recursive: true });

async function versionsOf(label, ext = "png") {
  const re = new RegExp(`^${postId}_v(\\d+)_${label}\\.${ext}$`);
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
  if (forceV1 && ext === "png") {
    const outPath = path.join(exportsDir, `${postId}_v1_${label}.png`);
    await fs.writeFile(outPath, buffer);
    console.log(`Wrote ${path.relative(root, outPath)} (force v1)`);
    return { path: outPath, changed: true, v: 1 };
  }
  const last = (await versionsOf(label, ext)).at(-1);
  if (last && ext === "png") {
    const lastPath = path.join(exportsDir, last.file);
    const prev = await fs.readFile(lastPath);
    if (prev.equals(buffer)) {
      console.log(`Unchanged ${last.file}`);
      return { path: lastPath, changed: false, v: last.v };
    }
  }
  const v = (last?.v ?? 0) + 1;
  const outPath = path.join(exportsDir, `${postId}_v${v}_${label}.${ext}`);
  await fs.writeFile(outPath, buffer);
  console.log(`Wrote ${path.relative(root, outPath)}`);
  return { path: outPath, changed: true, v };
}

async function findFfmpeg() {
  const candidates = [];
  const which = spawnSync(process.platform === "win32" ? "where" : "which", ["ffmpeg"], {
    encoding: "utf8",
  });
  if (which.status === 0) {
    const line = which.stdout.trim().split(/\r?\n/)[0];
    if (line) candidates.push(line);
  }
  candidates.push(
    "C:\\ffmpeg\\bin\\ffmpeg.exe",
    path.join(os.homedir(), "AppData", "Local", "ms-playwright", "ffmpeg-1013", "ffmpeg-win64.exe")
  );
  for (const c of candidates) {
    try {
      await fs.access(c);
      return c;
    } catch {
      // try next
    }
  }
  return candidates[0];
}

const ffmpeg = await findFfmpeg();
let hasFfmpeg = true;
try {
  await fs.access(ffmpeg);
} catch {
  hasFfmpeg = false;
}

const browser = await chromium.launch();
const stillPage = await browser.newPage({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 1,
});

const framePaths = [];
const sceneClips = [];
const tmpDir = path.join(exportsDir, `_reel_tmp`);
await fs.rm(tmpDir, { recursive: true, force: true });
await fs.mkdir(tmpDir, { recursive: true });

for (const job of jobs[postId]) {
  const htmlPath = path.join(root, job.html);
  const fileUrl = pathToFileURL(htmlPath).href;

  await stillPage.goto(fileUrl, { waitUntil: "networkidle" });
  const box = await stillPage.evaluate(() => {
    const el = document.querySelector(".canvas, body");
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  });
  if (box.w !== 1080 || box.h !== 1920) {
    throw new Error(`Unexpected canvas size for ${job.html}: ${box.w}x${box.h}`);
  }
  const buffer = await stillPage.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 1080, height: 1920 },
  });
  const saved = await saveVersion(job.label, buffer, "png");
  if (job.seconds > 0) framePaths.push({ path: saved.path, seconds: job.seconds, label: job.label });

  // Record live CSS motion for timed scenes (floating emojis + text zoom)
  if (job.seconds > 0 && !framesOnly && hasFfmpeg) {
    const context = await browser.newContext({
      viewport: { width: 1080, height: 1920 },
      deviceScaleFactor: 1,
      recordVideo: { dir: tmpDir, size: { width: 1080, height: 1920 } },
    });
    const recPage = await context.newPage();
    await recPage.goto(fileUrl, { waitUntil: "networkidle" });
    await recPage.waitForTimeout(Math.round(job.seconds * 1000) + 200);
    const video = recPage.video();
    await recPage.close();
    await context.close();
    const rawPath = await video.path();
    const clipMp4 = path.join(tmpDir, `${job.label}.mp4`);
    const voScene = voByLabel.get(job.label);
    const voFile = voScene?.file ? path.join(root, voScene.file) : null;
    const encArgs = voFile
      ? [
          "-y",
          "-i",
          rawPath,
          "-i",
          voFile,
          "-t",
          String(job.seconds),
          "-vf",
          "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p",
          "-c:v",
          "libx264",
          "-pix_fmt",
          "yuv420p",
          "-c:a",
          "aac",
          "-b:a",
          "192k",
          "-shortest",
          "-movflags",
          "+faststart",
          clipMp4,
        ]
      : [
          "-y",
          "-i",
          rawPath,
          "-t",
          String(job.seconds),
          "-vf",
          "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p",
          "-c:v",
          "libx264",
          "-pix_fmt",
          "yuv420p",
          "-an",
          clipMp4,
        ];
    const enc = spawnSync(ffmpeg, encArgs, { encoding: "utf8" });
    if (enc.status !== 0) {
      console.warn(`Scene encode failed for ${job.label}; falling back to still.`);
      console.warn(enc.stderr || enc.stdout);
    } else {
      sceneClips.push(clipMp4);
      console.log(`Recorded scene ${job.label} (${job.seconds}s${voFile ? " + VO" : ""})`);
    }
  }
}

await stillPage.close();
await browser.close();

if (framesOnly) {
  console.log("Frames only — skipped MP4 (--frames-only).");
  process.exit(0);
}

if (!hasFfmpeg) {
  console.warn(`ffmpeg not found (${ffmpeg}); PNG frames exported only.`);
  process.exit(0);
}

const reelVersions = await versionsOf("reel", "mp4");
const reelV = (reelVersions.at(-1)?.v ?? 0) + 1;
const mp4Path = path.join(exportsDir, `${postId}_v${reelV}_reel.mp4`);
const listFile = path.join(exportsDir, `_concat_tmp.txt`);

if (sceneClips.length === framePaths.length && sceneClips.length > 0) {
  const concat = sceneClips.map((p) => `file '${p.replace(/\\/g, "/")}'`).join("\n") + "\n";
  await fs.writeFile(listFile, concat, "utf8");
  const hasVo = voByLabel.size > 0;
  const result = spawnSync(
    ffmpeg,
    hasVo
      ? [
          "-y",
          "-f",
          "concat",
          "-safe",
          "0",
          "-i",
          listFile,
          "-c:v",
          "libx264",
          "-pix_fmt",
          "yuv420p",
          "-c:a",
          "aac",
          "-b:a",
          "192k",
          "-movflags",
          "+faststart",
          mp4Path,
        ]
      : [
          "-y",
          "-f",
          "concat",
          "-safe",
          "0",
          "-i",
          listFile,
          "-c",
          "copy",
          "-movflags",
          "+faststart",
          mp4Path,
        ],
    { encoding: "utf8" }
  );
  await fs.unlink(listFile).catch(() => {});
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout);
    console.warn("Animated concat failed; trying still-frame fallback.");
  } else {
    console.log(`Wrote ${path.relative(root, mp4Path)} (animated${hasVo ? " + talking VO" : ""})`);
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    process.exit(0);
  }
}

// Fallback: still-frame concat (no live motion)
const listBody = framePaths
  .map((f) => `file '${f.path.replace(/\\/g, "/")}'\nduration ${f.seconds}`)
  .join("\n");
const last = framePaths.at(-1);
const concat = `${listBody}\nfile '${last.path.replace(/\\/g, "/")}'\n`;
await fs.writeFile(listFile, concat, "utf8");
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
await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});

if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  console.warn("MP4 encode failed; PNG frames remain.");
  process.exit(0);
}

console.log(`Wrote ${path.relative(root, mp4Path)} (stills)`);
