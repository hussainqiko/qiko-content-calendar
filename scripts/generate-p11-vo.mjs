import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const scriptPath = path.join(root, "posts/P11/source/vo/script.json");
const outDir = path.join(root, "posts/P11/source/vo");
await fs.mkdir(outDir, { recursive: true });

const script = JSON.parse(await fs.readFile(scriptPath, "utf8"));
const voice = script.voice || "en-GB-RyanNeural";
const manifest = [];

for (const scene of script.scenes) {
  const mp3 = path.join(outDir, `${scene.id}.mp3`);
  const wav = path.join(outDir, `${scene.id}.wav`);
  const py = `
import asyncio, edge_tts, sys
async def main():
    communicate = edge_tts.Communicate(sys.argv[1], sys.argv[2])
    await communicate.save(sys.argv[3])
asyncio.run(main())
`;
  const r = spawnSync(
    "python",
    ["-c", py, scene.text, voice, mp3],
    { encoding: "utf8" }
  );
  if (r.status !== 0) {
    console.error(r.stderr || r.stdout);
    throw new Error(`TTS failed for ${scene.id}`);
  }

  // Normalize to wav + probe duration via ffprobe/ffmpeg
  const ffmpeg = "C:\\ffmpeg\\bin\\ffmpeg.exe";
  const enc = spawnSync(
    ffmpeg,
    ["-y", "-i", mp3, "-ar", "44100", "-ac", "1", wav],
    { encoding: "utf8" }
  );
  if (enc.status !== 0) {
    console.error(enc.stderr || enc.stdout);
    throw new Error(`ffmpeg wav failed for ${scene.id}`);
  }

  const probe = spawnSync(
    "C:\\ffmpeg\\bin\\ffprobe.exe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", wav],
    { encoding: "utf8" }
  );
  const duration = Math.max(2.5, Number(probe.stdout.trim()) || 4);
  const padded = Math.ceil((duration + 0.35) * 10) / 10;
  manifest.push({ id: scene.id, text: scene.text, file: `posts/P11/source/vo/${scene.id}.wav`, seconds: padded });
  console.log(`${scene.id}: ${padded.toFixed(1)}s`);
}

await fs.writeFile(path.join(outDir, "manifest.json"), JSON.stringify({ voice, scenes: manifest }, null, 2));
console.log("Wrote posts/P11/source/vo/manifest.json");
