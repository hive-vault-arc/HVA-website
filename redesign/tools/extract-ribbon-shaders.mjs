import fs from "node:fs";
import path from "node:path";

// Extract only the shader source from the preserved reference. The app uses
// the resulting local TypeScript module and never loads the reference runtime.
const reference = path.resolve("../originbrandstudio-original/public/_framer/sites/5nHdw8PA5gMG9tnpS71qa0/10_KCtWZiWi7tyCP3SWyT1JcNak-yjIuyIkAodF3780.DwU48pGU.mjs");
const source = fs.readFileSync(reference, "utf8");
const vertex = source.match(/fr=`(#version 300 es[\s\S]*?)`,pr=`/);
const fragment = source.match(/,pr=`(#version 300 es[\s\S]*?)`,mr=/);
if (!vertex || !fragment) throw new Error("Reference shaders not found");
const fragmentSource = fragment[1].replace(/\$\{\(ar\/nr\)\.toFixed\(3\)\}/g, (1024 / 0.4238).toFixed(3)).replace(/\$\{or\}/g, "256");
if (fragmentSource.includes("${")) throw new Error("Unresolved shader interpolation");
const output = "// Local ribbon shader source recovered from the reference archive.\n" +
  "export const ribbonVertex = " + JSON.stringify(vertex[1]) + ";\n" +
  "export const ribbonFragment = " + JSON.stringify(fragmentSource) + ";\n";
fs.writeFileSync("src/components/motion/ribbonShaders.ts", output);
