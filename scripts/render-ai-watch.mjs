/**
 * Renders Qiko AI Watch HTML slides from content JSON.
 * Usage: node scripts/render-ai-watch.mjs [editionFolder]
 * Default: AIW01
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const postId = (process.argv[2] || "AIW01").toUpperCase();
const postDir = path.join(root, "posts", postId);
const contentPath = path.join(postDir, "content", "ai-watch-001.json");
const sourceDir = path.join(postDir, "source");
const assetsVideos = path.join(postDir, "assets", "videos");

await fs.mkdir(sourceDir, { recursive: true });
await fs.mkdir(assetsVideos, { recursive: true });
await fs.mkdir(path.join(postDir, "exports"), { recursive: true });

const data = JSON.parse(await fs.readFile(contentPath, "utf8"));
const total = String(2 + data.slides.length).padStart(2, "0");

const FILE_MAP = {
  "02": "02-document",
  "03": "03-cars",
  "04": "04-car-diagnosis",
  "05": "05-property-tour",
  "06": "06-football",
  "07": "07-tennis",
  "08": "08-environment",
  "09": "09-water-simulation",
};

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shell({ title, page, body }) {
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=1080" />
  <title>${esc(title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../../brand/tokens.css" />
  <link rel="stylesheet" href="../../../templates/ai-watch.css" />
</head>
<body>
  <main class="canvas" data-series="ai-watch" data-edition="${esc(data.edition)}" data-page="${esc(page)}">
    <div class="draft">Hussain - Draft</div>
    <div class="top">
      <div class="brand">
        <img src="../../../brand/qiko-logo.png" alt="Qiko" />
        <div class="series">${esc(data.series)}</div>
      </div>
      <div class="page">${esc(page)} / ${total}</div>
    </div>
${body}
  </main>
</body>
</html>
`;
}

async function videoExists(rel) {
  try {
    await fs.access(path.join(postDir, rel));
    return true;
  } catch {
    return false;
  }
}

function visualPanel(slide) {
  const panels = {
    "02": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row">
        <div class="viz-card glow">
          <div class="viz-label">Fragment scan</div>
          <div class="viz-title">Torn page → readable text</div>
          <div class="viz-line"><i style="width:72%"></i></div>
          <div class="viz-line"><i style="width:88%"></i></div>
          <div class="viz-line"><i style="width:64%"></i></div>
          <div class="viz-line"><i style="width:91%"></i></div>
          <div class="viz-pills"><span class="viz-pill">OCR pass</span><span class="viz-pill">Layout rebuild</span></div>
        </div>
        <div class="viz-card"><div class="viz-stat"><b>98%</b><span>structure recovered</span></div>
          <div class="viz-stat" style="margin-top:18px"><b>4×</b><span>fragment views</span></div></div>
      </div></div>`,
    "03": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row">
        <div class="viz-card glow">
          <div class="viz-label">Street frame</div>
          <div class="viz-title">Vehicle ID from motion</div>
          <div class="viz-map"><span class="dot a"></span><span class="dot b"></span><span class="path"></span></div>
        </div>
        <div class="viz-card">
          <div class="viz-label">Detected</div>
          <div class="viz-pills" style="flex-direction:column;align-items:stretch">
            <span class="viz-pill">Sedan · mid range</span>
            <span class="viz-pill">SUV · premium</span>
            <span class="viz-pill">Value estimate</span>
          </div>
        </div>
      </div></div>`,
    "04": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row stack">
        <div class="viz-card glow">
          <div class="viz-label">Audio waveform</div>
          <div class="viz-title">Fault signature from sound</div>
          <div class="viz-wave">
            <i style="height:35%"></i><i style="height:70%"></i><i style="height:48%"></i><i style="height:92%"></i>
            <i style="height:60%"></i><i style="height:40%"></i><i style="height:78%"></i><i style="height:52%"></i>
            <i style="height:88%"></i><i style="height:44%"></i><i style="height:66%"></i><i style="height:30%"></i>
          </div>
        </div>
      </div></div>`,
    "05": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row">
        <div class="viz-card glow">
          <div class="viz-label">Listing → space</div>
          <div class="viz-title">Photos + plan = walkthrough</div>
          <div class="viz-tiles">
            <div class="viz-tile">Living</div><div class="viz-tile on">Kitchen</div><div class="viz-tile">Hall</div>
            <div class="viz-tile on">Bedroom</div><div class="viz-tile">Bath</div><div class="viz-tile on">Balcony</div>
          </div>
        </div>
        <div class="viz-card"><div class="viz-stat"><b>3D</b><span>immersive tour</span></div>
          <div class="viz-stat" style="margin-top:18px"><b>360°</b><span>room coverage</span></div></div>
      </div></div>`,
    "06": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row stack">
        <div class="viz-card glow">
          <div class="viz-label">Match intelligence</div>
          <div class="viz-title">Player movement + pass lanes</div>
          <div class="viz-meters">
            <div class="viz-meter"><span>Press</span><div class="bar"><i style="width:78%"></i></div><span>78</span></div>
            <div class="viz-meter"><span>Space</span><div class="bar"><i style="width:64%"></i></div><span>64</span></div>
            <div class="viz-meter"><span>Pass</span><div class="bar"><i style="width:86%"></i></div><span>86</span></div>
          </div>
        </div>
      </div></div>`,
    "07": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row">
        <div class="viz-card glow">
          <div class="viz-label">Multimodal</div>
          <div class="viz-title">Ball path from video + sound</div>
          <div class="viz-map"><span class="dot a"></span><span class="dot b"></span><span class="path"></span></div>
        </div>
        <div class="viz-card">
          <div class="viz-stat"><b>3D</b><span>trajectory model</span></div>
          <div class="viz-pills" style="margin-top:20px;justify-content:center">
            <span class="viz-pill">Vision</span><span class="viz-pill">Audio</span>
          </div>
        </div>
      </div></div>`,
    "08": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row stack">
        <div class="viz-card glow">
          <div class="viz-label">Creative scene</div>
          <div class="viz-title">Lighting · materials · depth</div>
          <div class="viz-tiles">
            <div class="viz-tile on">Sky</div><div class="viz-tile">Glass</div><div class="viz-tile on">Metal</div>
            <div class="viz-tile">Fog</div><div class="viz-tile on">Bounce</div><div class="viz-tile">Shadow</div>
          </div>
        </div>
      </div></div>`,
    "09": `<div class="viz"><div class="viz-grid"></div>
      <div class="viz-row">
        <div class="viz-card glow">
          <div class="viz-label">Physics sim</div>
          <div class="viz-title">Water interaction model</div>
          <div class="viz-wave">
            <i style="height:28%"></i><i style="height:55%"></i><i style="height:80%"></i><i style="height:45%"></i>
            <i style="height:95%"></i><i style="height:60%"></i><i style="height:38%"></i><i style="height:72%"></i>
            <i style="height:50%"></i><i style="height:85%"></i>
          </div>
        </div>
        <div class="viz-card">
          <div class="viz-pills" style="flex-direction:column;align-items:stretch">
            <span class="viz-pill">Splash</span>
            <span class="viz-pill">Ripple</span>
            <span class="viz-pill">Displacement</span>
          </div>
        </div>
      </div></div>`,
  };
  return panels[slide.id] || `<div class="viz"><div class="viz-card glow"><div class="viz-title">${esc(slide.category)}</div></div></div>`;
}

// 01 Cover
{
  const c = data.cover;
  const body = `
    <div class="kicker"><span class="bar" aria-hidden="true"></span>${esc(c.kicker)}</div>
    <h1 class="headline">${esc(c.headline)} <span class="grad">${esc(c.subheadline)}</span></h1>
    <p class="support">${esc(c.support)}</p>
    <p class="cta-line">${esc(c.cta)} →</p>
    <section class="cover-panel">
      <div class="meta">Edition ${esc(data.edition)} · Multimedia carousel</div>
      <p>Real creator demonstrations. Original footage only — not AI-generated recreations. Credits on every slide.</p>
    </section>
    <footer class="footer">
      <div class="footer-note">Publish date · ${esc(data.date)}</div>
      <div class="footer-note">qiko.ai</div>
    </footer>`;
  await fs.writeFile(path.join(sourceDir, "01-cover.html"), shell({ title: "AI Watch Cover", page: "01", body }));
}

// Video slides
for (const slide of data.slides) {
  const fname = `${FILE_MAP[slide.id] || `${slide.id}-slide`}.html`;
  const hasVideo = await videoExists(slide.video);
  const media = hasVideo
    ? `<video src="../${esc(slide.video)}" muted playsinline loop autoplay></video>`
    : visualPanel(slide);
  const body = `
    <div class="category">${esc(slide.category)}</div>
    <h1 class="video-headline">${esc(slide.headline)}</h1>
    <div class="video-stage">${media}</div>
    <p class="desc">${esc(slide.description)}</p>
    <p class="attrib">Demo credit: <b>${esc(slide.creator)}</b></p>
    <footer class="footer">
      <div class="footer-note">${esc(data.series)} / ${esc(data.edition)}</div>
      <div class="footer-note">qiko.ai</div>
    </footer>`;
  await fs.writeFile(path.join(sourceDir, fname), shell({ title: `AI Watch ${slide.id}`, page: slide.id, body }));
}

// 10 Closing
{
  const c = data.closing;
  const body = `
    <div class="kicker"><span class="bar" aria-hidden="true"></span>${esc(c.kicker)}</div>
    <h1 class="headline">${esc(c.headline)} <span class="grad">${esc(c.question)}</span></h1>
    <section class="close-cta">
      <p>${esc(c.cta)}</p>
      <div class="site">${esc(c.website)}</div>
    </section>
    <p class="support" style="margin-top:28px">Individual creator experiments. Not independently validated performance benchmarks.</p>
    <footer class="footer">
      <div class="footer-note">${esc(data.series)} · closing</div>
      <div class="footer-note">${esc(c.website)}</div>
    </footer>`;
  await fs.writeFile(path.join(sourceDir, "10-closing.html"), shell({ title: "AI Watch Closing", page: "10", body }));
}

console.log(`Rendered AI Watch ${data.edition} → posts/${postId}/source/ (${2 + data.slides.length} slides)`);
