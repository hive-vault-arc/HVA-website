import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// Restore the rail styles omitted by the static page export.
const archive = "../originbrandstudio-original/public/_framer/sites/5nHdw8PA5gMG9tnpS71qa0/UKtBDCrnW.Bqyyr0Fo.mjs";
const original = fs.readFileSync(archive, "utf8");
const start = original.indexOf(".trl-root{");
const end = original.indexOf("`", start);
const css = original.slice(start, end).replaceAll("${Mt-1}", "63").replaceAll("${Mt}", "64")
  .replaceAll("${Ht}", "#1e1e1e").replaceAll("${Vt}", "#c4c4c4");
fs.writeFileSync("app/testimonials.css", css + `
.local-testimonial-rail { position: relative; width: 100%; }
.local-testimonial-slide { width: 100%; animation: rail-enter .45s cubic-bezier(.22,1,.36,1) both; }
.local-testimonial-slide .trl-index { display: none; }
.local-testimonial-slide .trl-logo img { visibility: visible !important; }
.local-testimonial-rail .trl-ix { --trl-i36: rgba(245,245,245,.36); }
.local-testimonial-rail .trl-ix-b i { transform: scaleX(0); }
.local-testimonial-rail .trl-ix.trl-on .trl-ix-b i { transform: scaleX(1); }
@keyframes rail-enter { from { opacity: .65; } to { opacity: 1; } }
`);
for (const file of fs.readdirSync("src/components/sections").filter(f => /Testimonials.*\.tsx$/.test(f))) {
  const target = path.join("src/components/sections", file);
  let source = fs.readFileSync(target, "utf8");
  if (source.includes("<TestimonialRail")) continue;
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  function visit(node) {
    if (ts.isJsxElement(node) && node.openingElement.getText(ast).includes('{"Testimonials List"}')) {
      const items = node.children.filter(n => ts.isJsxElement(n) && n.openingElement.getText(ast).includes('{"Testimonials Item"}'));
      if (!items.length) return;
      const labels = items.map(n => {
        const text = n.getText(ast);
        return text.match(/className=\{"trl-logo"\}><img[^>]*alt=\{"([^"]+)"/)?.[1] ||
          text.match(/className=\{"trl-name"\}>\{"([^"]+)"/)?.[1] || "Client";
      });
      edits.push([node.openingElement.end, node.closingElement.getStart(ast),
        `<TestimonialRail labels={${JSON.stringify(labels.slice(0, 6))}}>` +
        items.slice(0, 6).map(n => n.getText(ast)).join("\n") + "</TestimonialRail>"]);
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  if (!edits.length) continue;
  for (const [a,b,replacement] of edits.reverse()) source = source.slice(0,a) + replacement + source.slice(b);
  fs.writeFileSync(target, 'import { TestimonialRail } from "@/components/interactive/TestimonialRail";\n' + source);
}
