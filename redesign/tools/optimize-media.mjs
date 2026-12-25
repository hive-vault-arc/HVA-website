import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

// Run from the project root. The recovered source remains untouched.
const source = path.resolve("../originbrandstudio-original/public/_media");
const output = path.resolve("public/media");
const manifest = {};
fs.mkdirSync(output, { recursive: true });
function ffmpeg(args) {
  const result = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
  if (result.status !== 0) throw new Error("FFmpeg could not complete the conversion.");
}
for (const file of fs.readdirSync(source)) {
  if (!file.endsWith(".gif")) continue;
  const input = path.join(source, file);
  if (fs.statSync(input).size < 2 * 1024 * 1024) continue;
  const stem = file.slice(0, -4);
  const video = ["cc2588be1d3919bf", "fd84bf0d91e7729e"].includes(stem);
  const target = stem + (video ? ".mp4" : ".webp");
  const destination = path.join(output, target);
  if (!fs.existsSync(destination)) {
    const scale = "scale=w='min(1920,iw)':h=-2";
    if (video) {
      ffmpeg(["-i", input, "-vf", scale, "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-threads", "4", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", destination]);
    } else {
      ffmpeg(["-i", input, "-vf", scale, "-fps_mode", "passthrough", "-c:v", "libwebp_anim", "-quality", "82", "-loop", "0", destination]);
    }
  }
  if (video) {
    const poster = path.join(output, stem + ".poster.webp");
    if (!fs.existsSync(poster)) ffmpeg(["-i", input, "-frames:v", "1", "-vf", "scale=w='min(960,iw)':h=-2", "-quality", "82", poster]);
    manifest[file] = { type: "video", file: target, poster: stem + ".poster.webp" };
  } else manifest[file] = { type: "image", file: target };
}
fs.writeFileSync("tools/media-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
