// Separate the approved launcher artwork into movable arms and a stationary body.
const sharp = require("sharp");
const path = require("node:path");
const media = path.join(__dirname, "..", "public", "media");
const input = path.join(media, "hva-mascot-launcher.webp");
const shapes = {
  right: "313,170 384,155 384,257 282,257 280,242 283,229 290,216 298,205 305,194 310,181",
  left: "0,232 53,232 62,240 70,248 76,260 77,274 72,285 68,297 0,310",
};
function mask(points, overlap = 0) {
  return Buffer.from(`<svg width="384" height="384" xmlns="http://www.w3.org/2000/svg"><polygon points="${points}" fill="white" stroke="white" stroke-width="${overlap}" stroke-linejoin="round"/></svg>`);
}
async function main() {
  const source = await sharp(input).ensureAlpha().raw().toBuffer();
  for (const [side, points] of Object.entries(shapes)) {
    await sharp(input).ensureAlpha().composite([{ input: mask(points, 5), blend: "dest-in" }])
      .webp({ lossless: true }).toFile(path.join(media, `hva-mascot-${side}.webp`));
  }
  // The arms overlap the body at each shoulder to keep the joints connected.
  const shoulderMasks = await Promise.all(Object.values(shapes).map(points =>
    sharp(mask(points)).ensureAlpha().raw().toBuffer()));
  const body = Buffer.from(source);
  for (let i = 3; i < body.length; i += 4) {
    const cut = Math.max(...shoulderMasks.map(m => m[i]));
    body[i] = Math.round(body[i] * (1 - cut / 255));
  }
  await sharp(body, { raw: { width: 384, height: 384, channels: 4 } })
    .webp({ lossless: true }).toFile(path.join(media, "hva-mascot-body.webp"));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
