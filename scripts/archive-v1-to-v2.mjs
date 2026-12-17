/**
 * Free the v1 filename for a new design while keeping previous files.
 * - If only v1 exists → rename to v2 (previous)
 * - If v1 exists alongside higher versions → move v1 to next free version
 * New exports should be written with --force-v1
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const posts = ["P02", "P03", "P04", "P05", "P06", "P07", "P08", "P09", "P10", "P11", "P12"];

async function nextFree(dir, postId, label, ext, from) {
  let n = from;
  while (true) {
    const candidate = path.join(dir, `${postId}_v${n}_${label}.${ext}`);
    try {
      await fs.access(candidate);
      n += 1;
    } catch {
      return n;
    }
  }
}

async function archivePost(postId) {
  const dir = path.join(root, "posts", postId, "exports");
  let files;
  try {
    files = await fs.readdir(dir);
  } catch {
    return;
  }

  const byLabel = new Map();
  for (const file of files) {
    const m = file.match(new RegExp(`^${postId}_v(\\d+)_(.+)\\.(png|mp4)$`));
    if (!m) continue;
    const v = Number(m[1]);
    const label = m[2];
    const ext = m[3];
    // Keep reel mp4 on its own version track — only archive PNG frames for theme refresh
    if (ext === "mp4") continue;
    if (!byLabel.has(label)) byLabel.set(label, []);
    byLabel.get(label).push({ v, file, ext });
  }

  for (const [label, versions] of byLabel) {
    versions.sort((a, b) => a.v - b.v);
    const latest = versions.at(-1);
    const v1 = versions.find((x) => x.v === 1);

    if (!v1) {
      console.log(`OK ${postId} ${label}: v1 free (previous v${latest.v})`);
      continue;
    }

    if (latest.v === 1) {
      const destV = await nextFree(dir, postId, label, v1.ext, 2);
      const dest = path.join(dir, `${postId}_v${destV}_${label}.${v1.ext}`);
      await fs.rename(path.join(dir, v1.file), dest);
      console.log(`Archive ${v1.file} → ${path.basename(dest)}`);
      continue;
    }

    // v1 exists but is not latest — shift old v1 out so new design can take v1
    const destV = await nextFree(dir, postId, label, v1.ext, latest.v + 1);
    const dest = path.join(dir, `${postId}_v${destV}_${label}.${v1.ext}`);
    await fs.rename(path.join(dir, v1.file), dest);
    console.log(`Shift ${v1.file} → ${path.basename(dest)} (free v1; previous remains v${latest.v})`);
  }
}

for (const id of posts) {
  console.log(`--- ${id} ---`);
  await archivePost(id);
}
console.log("Done.");
