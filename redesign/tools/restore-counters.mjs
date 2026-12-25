// Recover the configured values, which are absent from the archived SSR counters.
import fs from "node:fs";
import ts from "typescript";

const values = {
  HomeAbout: [[120, "+", 0], [82, "%", 0], [4, "", 0], [2019, "", 0]],
  StudioHero: [[120, "+", 0], [82, "%", 0], [4, "", 0], [2019, "", 0]],
  HomeApproach: [[38, "%", 20]],
  WorkTokiResults: [[4, "", 0], [3, "", 0], [2, "", 0]],
  WorkFluxCoffeeResults: [[2, "", 0], [1, "", 0], [4, "", 0]],
  WorkDendezeiroResults: [[1, "", 0], [36, "", 0], [15, "s", 0]],
  WorkLegacyJewellriesResults: [[1, "", 0], [24, "", 0]],
  WorkNoirRoomCoffeVinylResults: [[1, "", 0], [17, "h", 0], [12, "", 0]],
  WorkReformClothingResults: [[1, "", 0], [8, "", 0], [100, "%", 0]],
  WorkSaltyResults: [[3, "", 0], [1, "", 0]],
  WorkSunbaseSkinResults: [[38, "%", 0]],
};
for (const [name, counters] of Object.entries(values)) {
  const file = "src/components/sections/" + name + ".tsx";
  let source = fs.readFileSync(file, "utf8");
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  function visit(node) {
    if (ts.isJsxElement(node) && node.openingElement.getText(ast).includes("Rolling counter")) {
      const index = name === "HomeAbout" ? Math.floor(edits.length / 2) : edits.length;
      const [value, suffix, from] = counters[index % counters.length];
      // Keep the original font and colour, excluding hidden measurement styles.
      const font = node.getText(ast).match(/<span style=\{\{(.*?)\} as unknown as CSSProperties\}/s)?.[1];
      const style = font ? JSON.parse("{" + font + "}") : {};
      for (const key of ["position", "visibility", "pointerEvents", "top", "left", "whiteSpace"]) delete style[key];
      edits.push([node.getStart(ast), node.end, `<RollingCounter value={${value}} from={${from}} suffix={${JSON.stringify(suffix)}} style={${JSON.stringify(style)} as CSSProperties} />`]);
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  if (!edits.length) continue;
  for (const [start, end, replacement] of edits.reverse()) source = source.slice(0, start) + replacement + source.slice(end);
  source = 'import { RollingCounter } from "@/components/motion/RollingCounter";\n' + source;
  fs.writeFileSync(file, source);
}
