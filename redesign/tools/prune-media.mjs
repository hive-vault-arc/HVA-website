import fs from "node:fs";
import path from "node:path";

// Only generated copies in this project may be removed. Originals stay in the archive.
const root = path.resolve("public/media");
const files = [];
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (/\.(tsx?|css|json)$/.test(file)) files.push(file);
  }
}
for (const dir of ["src", "app", "public/styles"]) collect(dir);
const content = files.map(file => fs.readFileSync(file, "utf8")).join("\n");
const unused = fs.readdirSync(root).filter(file => !content.includes(file));
let bytes = 0;
for (const file of unused) {
  const target = path.resolve(root, file);
  if (path.dirname(target) !== root || !fs.statSync(target).isFile()) throw new Error("Invalid media path");
  bytes += fs.statSync(target).size;
  if (process.argv.includes("--apply")) fs.unlinkSync(target);
}
console.log(`${process.argv.includes("--apply") ? "Removed" : "Found"} ${unused.length} unused generated media files (${(bytes / 1024 / 1024).toFixed(1)} MB).`);
