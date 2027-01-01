import { spawnSync } from "node:child_process";
import { readdir, mkdir, stat, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import ffmpegPath from "ffmpeg-static";

const inputDir = path.resolve("demos-raw");
const outputDir = path.resolve("public/demos");
const maxBytes = 1.5 * 1024 * 1024;
const inputs = (await readdir(inputDir)).filter((name) => name.toLowerCase().endsWith(".mp4"));
await mkdir(outputDir, { recursive: true });

function run(args) {
  const result = spawnSync(ffmpegPath, ["-hide_banner", "-loglevel", "error", "-y", ...args], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || `ffmpeg failed (${result.status})`);
}

function inputFor(name) {
  const lower = name.toLowerCase();
  if (lower.includes("campus")) return "campusassist";
  if (lower.includes("dineaus")) return "dineaus";
  return path.parse(name).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// Validate names before writing anything. Two edits of the same demo must
// never silently overwrite each other based on directory ordering.
const sources = new Map();
for (const name of inputs) {
  const base = inputFor(name);
  if (sources.has(base)) {
    throw new Error(`Both ${sources.get(base)} and ${name} map to ${base}. Move alternate cuts into demos-raw/archive/.`);
  }
  sources.set(base, name);
}

for (const [base, name] of sources) {
  const input = path.join(inputDir, name);
  const scale = "scale='min(1280,iw)':-2:flags=lanczos";
  run(["-ss", "1", "-i", input, "-frames:v", "1", "-vf", scale, "-q:v", "82", path.join(outputDir, `${base}.webp`)]);

  for (const [format, codec, startCrf] of [["mp4", "libx264", 30], ["webm", "libvpx-vp9", 39]]) {
    const output = path.join(outputDir, `${base}.${format}`);
    let done = false;
    for (let crf = startCrf; crf <= 50; crf += 3) {
      const args = ["-i", input, "-an", "-vf", scale, "-c:v", codec, "-crf", String(crf), "-b:v", "0"];
      if (format === "mp4") args.push("-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart");
      else args.push("-deadline", "realtime", "-cpu-used", "8", "-row-mt", "1");
      args.push(output);
      run(args);
      if ((await stat(output)).size < maxBytes) { done = true; break; }
    }
    if (!done) throw new Error(`${base}.${format} remains above 1.5 MB at max CRF`);
  }
  process.stdout.write(`${name} -> ${base} (poster + WebM + MP4)\n`);
}

for (const stale of await readdir(outputDir)) {
  if (stale.endsWith(".tmp")) await rm(path.join(outputDir, stale), { force: true });
}
