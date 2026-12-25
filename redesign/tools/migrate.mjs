import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { parse } from "parse5";
import postcss from "postcss";

// One-time migration tool. The application never reads the archived HTML.
const source = path.resolve("../originbrandstudio-original/public");
const optimizedMedia = fs.existsSync("tools/media-manifest.json")
  ? JSON.parse(fs.readFileSync("tools/media-manifest.json", "utf8")) : {};
const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const basename = path.basename(file);
  const existing = fs.readdirSync(path.dirname(file)).find(entry => entry.toLowerCase() === basename.toLowerCase());
  if (existing && existing !== basename) {
    const temporary = file + ".case-tmp";
    fs.renameSync(path.join(path.dirname(file), existing), temporary);
    fs.renameSync(temporary, file);
  }
  fs.writeFileSync(file, content);
};
const attr = (node, key) => node.attrs?.find((a) => a.name === key)?.value;
const walk = (node) => [node, ...(node.childNodes || []).flatMap(walk)];
const rename = (value) => value.replaceAll("framer-", "origin-").replaceAll("/_media/", "/media/");
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex").slice(0, 12);
const files = [];
function collect(dir, prefix = "") {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith("_")) continue;
    const relative = path.join(prefix, entry.name);
    if (entry.isDirectory()) collect(path.join(dir, entry.name), relative);
    else if (entry.name.endsWith(".html")) files.push(relative);
  }
}
collect(source);

const attrNames = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", srcset: "srcSet",
  crossorigin: "crossOrigin", referrerpolicy: "referrerPolicy", fetchpriority: "fetchPriority",
  readonly: "readOnly", maxlength: "maxLength", autocomplete: "autoComplete",
  autofocus: "autoFocus", spellcheck: "spellCheck", contenteditable: "contentEditable",
  colspan: "colSpan", rowspan: "rowSpan", usemap: "useMap", frameborder: "frameBorder",
  datetime: "dateTime",
  "xlink:href": "xlinkHref", "xml:space": "xmlSpace",
};
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const headingId = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const voidTags = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
const booleanAttrs = new Set(["disabled","required","multiple","checked","selected","hidden","readOnly","autoFocus","controls","loop","muted","playsInline"]);
const omitted = new Set(["script","style","noscript","link","meta"]);
function styleObject(raw) {
  const result = {};
  try {
    postcss.parse("a{" + raw + "}").first.each((decl) => {
      if (decl.type !== "decl") return;
      const prop = decl.prop.startsWith("--") ? rename(decl.prop) : camel(decl.prop.replace(/^-ms-/, "ms-"));
      result[prop] = rename(decl.value);
    });
  } catch { /* malformed inline style is omitted */ }
  return result;
}
function jsx(node, state = { letters: 0, art: "" }) {
  if (node.nodeName === "#text") return node.value ? "{" + JSON.stringify(node.value) + "}" : "";
  if (!node.tagName || omitted.has(node.tagName)) return "";
  const frameworkCredit = node.tagName === "a" && attr(node, "href") === "https://framer.link/lauren-julianne";
  const name = attr(node, "data-framer-name");
  let childState = state;
  if (name === "Ribbon Gallery Left" || name === "Ribbon Gallery Right") {
    childState = { ...state, art: name.endsWith("Left") ? "left" : "right" };
  }
  if (name === "Decoration" && walk(node).some((n) => n.tagName === "canvas")) {
    childState = { ...state, art: "process" };
  }
  if (name === "3d Glass" || name === "3D Glass") childState = { ...state, art: "studio" };
  if (name === "Poster" && walk(node).some(n => n.tagName === "canvas")) childState = { ...state, art: "poster" };
  if (name === "Orbit" && walk(node).some((n) => n.tagName === "canvas")) {
    childState = { ...state, art: "orbit" };
  }
  if (name === "Faq Accordion") return '<FaqItem question={' +
    JSON.stringify(walk(node).filter((n) => n.nodeName === "#text").map((n) => n.value).join("").trim()) + '} />';
  if (name === "Search Field") return "<CollectionSearch />";
  if (name === "Category Dropdown") return "<CollectionCategory />";
  if (name === "Journal Category Dropdown") return '<CollectionCategory kind="journal" />';
  if (name === "Focus Glass") return "";
  if (name === "Status" && walk(node).some((n) => /^\d{2}:\d{2} [AP]M$/.test(n.value || ""))) {
    return "<StudioStatus />";
  }
  if (node.tagName === "canvas") {
    if (state.art === "left" || state.art === "right") return '<RibbonGallery side="' + state.art + '" />';
    if (state.art === "poster") return '<PosterArtwork />';
    if (["process","studio","orbit"].includes(state.art)) return '<GlassArt variant="' + state.art + '" />';
    return '<VideoArtwork />';
  }
  if (node.tagName === "form") {
    // Keep the original field layout. The local interaction layer handles submission.
  }
  const attrs = [];
  const imageSource = node.tagName === "img" ? attr(node, "src") : null;
  const optimized = imageSource?.startsWith("/_media/") ? optimizedMedia[path.basename(imageSource)] : null;
  const animatedVideo = optimized?.type === "video";
  let style, className = "";
  for (const a of node.attrs || []) {
    if (a.name === "style") { style = styleObject(a.value); continue; }
    if (a.name === "class") { className = rename(a.value); continue; }
    if (animatedVideo && ["src", "srcset", "sizes", "loading", "decoding", "draggable", "alt"].includes(a.name)) continue;
    if (a.name.startsWith("on") || a.name === "data-code-component-plugin-id") continue;
    if (a.name === "name" && !["input","select","textarea","button","iframe","form","map","meta","param","output"].includes(node.tagName)) continue;
    if (["pixelwidth","pixelheight"].includes(a.name)) continue;
    if (a.name === "type" && !["input","button","source","script","style","ol","ul","li","object","embed"].includes(node.tagName)) continue;
    const key = a.name === "value" && node.tagName === "input" ? "defaultValue" :
      attrNames[a.name] || (a.name.startsWith("data-") || a.name.startsWith("aria-") ? rename(a.name) : camel(a.name));
    let val = rename(a.value);
    if (frameworkCredit && a.name === "href") val = "https://nextjs.org";
    if (a.name === "href" && val === "#") {
      const label = walk(node).filter(n => n.nodeName === "#text").map(n => n.value).join("").trim();
      if (label) val = "#" + headingId(label);
    }
    if (a.name === "href" && attr(node, "data-share-network") === "x") val = "https://x.com/intent/post";
    if (node.tagName === "img" && optimized && !animatedVideo) {
      if (a.name === "src") val = "/media/" + optimized.file;
      if (a.name === "srcset") val = val.replace(/([a-f0-9]+\.gif)/g, (file) => optimizedMedia[file]?.file || file);
    }
    if (["aria-posinset","aria-setsize","aria-level","aria-valuenow","aria-valuemin","aria-valuemax","width","height","rows","cols","size","span","start","maxLength","tabIndex"].includes(key) && /^-?\d+$/.test(val)) attrs.push(key + "={" + Number(val) + "}");
    else if (booleanAttrs.has(key)) attrs.push(key + "={true}");
    else attrs.push(key + "={" + JSON.stringify(val) + "}");
  }
  if (style) {
    const animated = ("willChange" in style && (Number(style.opacity) < 1 || (style.transform && style.transform !== "none"))) ||
      (style.opacity !== undefined && Number(style.opacity) < 0.01 && !["svg","path","stop"].includes(node.tagName));
    const letter = style.display === "inline-block" && Number(style.opacity) < 0.1;
    if (animated || letter) {
      delete style.willChange;
      delete style.opacity;
      delete style.transform;
      delete style.filter;
      attrs.push('data-reveal=""');
      if (letter) {
        style["--letter-delay"] = String((state.letters++ % 18) * 12) + "ms";
        attrs.push('data-letter=""');
      }
    }
    if (Object.keys(style).length) {
      attrs.push("style={" + JSON.stringify(style) + " as unknown as CSSProperties}");
    }
  }
  if (className.trim()) attrs.push("className={" + JSON.stringify(className.trim()) + "}");
  if (node.tagName === "a" && attr(node, "aria-label") === "Play showreel") {
    attrs.push('role="button"', 'tabIndex={0}');
  }
  if (name === "Closed" && walk(node).filter((n) => n.nodeName === "#text").map((n) => n.value).join("").trim() === "Menu") {
    if (!attr(node, "role")) attrs.push('role="button"');
    if (attr(node, "tabindex") === undefined) attrs.push('tabIndex={0}');
    if (!attr(node, "aria-label")) attrs.push('aria-label="Open menu"');
  }
  if (node.tagName === "h1" || node.tagName === "h2" || node.tagName === "h3") {
    const text = walk(node).filter((n) => n.nodeName === "#text").map((n) => n.value).join("").trim();
    if (text && !attr(node, "aria-label")) attrs.push("aria-label={" + JSON.stringify(text) + "}");
    if (text && !attr(node, "id")) attrs.push("id={" + JSON.stringify(headingId(text)) + "}");
  }
  if (animatedVideo) {
    const variants = (attr(node, "srcset") || "").split(",").filter(Boolean).map((entry) => {
      const [url, size] = entry.trim().split(/\s+/);
      const item = optimizedMedia[path.basename(url)];
      return item ? { src: "/media/" + item.file, width: parseInt(size) } : null;
    }).filter(Boolean);
    attrs.push("sources={" + JSON.stringify(variants) + "}", "poster=" + JSON.stringify("/media/" + optimized.poster),
      "description=" + JSON.stringify(attr(node, "alt") || ""));
    return "<AnimatedMedia " + attrs.join(" ") + " />";
  }
  if (node.tagName === "img" && !attr(node, "loading")) {
    attrs.push('loading="lazy"');
    if (!attr(node, "decoding")) attrs.push('decoding="async"');
  }
  const internalLink = node.tagName === "a" && (attr(node, "href") || "").startsWith("/");
  const tag = internalLink ? "Link" : attr(node, "type") === "submit" && node.tagName === "div" ? "button" : node.tagName;
  if (internalLink) attrs.push("prefetch={false}");
  if (tag === "button" && node.tagName === "div") attrs.push('type="submit"');
  const open = "<" + tag + (attrs.length ? " " + attrs.join(" ") : "");
  if (voidTags.has(tag)) return open + " />";
  const children = frameworkCredit ? ['{"Built with Next.js"}'] : (node.childNodes || []).map((n) => jsx(n, childState)).filter(Boolean);
  const separator = children.length > 1 && children.some((s) => s.startsWith("<")) ? "\n" : "";
  return open + ">" + separator + children.join(separator) + separator + "</" + tag + ">";
}
function component(name, node, imports = true) {
  const code = jsx(node);
  let header = "";
  if (imports) {
    if (code.includes("as unknown as CSSProperties")) header += 'import type { CSSProperties } from "react";\n';
    if (code.includes("<Link ")) header += 'import Link from "next/link";\n';
    const motion = ["RibbonGallery", "GlassArt", "VideoArtwork", "PosterArtwork", "AnimatedMedia"].filter(n => code.includes("<" + n));
    const interactive = ["FaqItem", "CollectionSearch", "CollectionCategory", "StudioStatus"].filter(n => code.includes("<" + n));
    if (motion.length) header += 'import { ' + motion.join(", ") + ' } from "@/components/motion/Artwork";\n';
    if (interactive.length) header += 'import { ' + interactive.join(", ") + ' } from "@/components/interactive/Forms";\n';
  }
  return header + "export function " + name + "() { return (" + code + "); }\n";
}
const pascal = (s) => s.split(/[^a-zA-Z0-9]+/).filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join("");
function styles(doc) {
  const all = walk(doc).filter((n) => n.tagName === "style");
  return all.slice(0, 5).map((n) => n.childNodes?.[0]?.value || "").join("\n");
}
function scopedCss(css, scope) {
  const root = postcss.parse(rename(css));
  root.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes/i.test(rule.parent.name)) return;
    rule.selectors = postcss.list.comma(rule.selector).map((selector) => {
      const s = selector.trim();
      if (/^(html|body|#main|:root)(?=$|[\s:{.#[])/.test(s)) {
        return "." + scope + s.replace(/^(html|body|#main|:root)/, "").replace(/^\s+body\b/, "");
      }
      return "." + scope + " " + s;
    });
  });
  return root.toString();
}
const routeData = [];
const sectionCache = new Map();
const usedNames = new Set();
for (const file of files.sort()) {
  const doc = parse(fs.readFileSync(path.join(source, file), "utf8"));
  const all = walk(doc);
  const main = all.find((n) => n.tagName === "main");
  const layout = all.find((n) => attr(n, "data-layout-template") !== undefined);
  if (!main || !layout) continue;
  const route = file === "index.html" ? "/" : "/" + file.replaceAll("\\", "/").replace(/\.html$/, "");
  const id = route === "/" ? "home" : route.slice(1).replace(/[^a-zA-Z0-9]+/g, "-").replace(/-$/, "");
  const scope = "origin-route-" + id;
  const sections = [];
  for (const node of main.childNodes || []) {
    if (!node.tagName || omitted.has(node.tagName)) continue;
    const code = jsx(node);
    const digest = hash(code);
    let name = sectionCache.get(digest);
    if (!name) {
      const inner = walk(node).find(n => n.tagName === "section");
      const variant = attr(inner || {}, "data-framer-name") || "";
      const isFaq = walk(node).some(n => attr(n, "data-framer-name") === "Faq Accordion");
      const label = pascal(attr(node, "data-framer-name") || ((isFaq ? "Faq" : "") + (variant || "Responsive")));
      const prefix = id === "home" ? "Home" : id.replace(/(^|-)([a-zA-Z0-9])/g, (_, _dash, c) => c.toUpperCase());
      name = prefix + (label || "Section");
      if (usedNames.has(name)) {
        const base = name;
        let index = 2;
        while (usedNames.has(name)) name = base + "Variant" + index++;
      }
      usedNames.add(name);
      sectionCache.set(digest, name);
      write("src/components/sections/" + name + ".tsx", component(name, node));
    }
    sections.push(name);
  }
  const layoutChildren = layout.childNodes || [];
  const shared = layoutChildren.filter((n) => attr(n, "data-framer-name") === "CTA" || (attr(n, "class") || "").includes("ssr-variant") && walk(n).some((x) => attr(x, "data-framer-name") === "Footer"));
  if (route === "/") {
    for (let i = 0; i < shared.length; i++) {
      const name = i === 0 ? "ClosingCall" : "FooterVariant" + i;
      write("src/components/layout/" + name + ".tsx", component(name, shared[i]));
    }
    const defs = all.find((n) => attr(n, "id") === "svg-templates");
    if (defs) write("src/components/layout/SvgDefinitions.tsx", component("SvgDefinitions", defs));
    const navbar = layoutChildren.find((n) => attr(n, "data-framer-name") === "Navbar");
    if (navbar) write("src/components/layout/SiteNavbar.tsx", component("SiteNavbar", navbar));
  }
  const title = all.find((n) => n.tagName === "title")?.childNodes?.[0]?.value || "Origin Brand Studio";
  const description = attr(all.find((n) => n.tagName === "meta" && attr(n, "name") === "description") || {}, "content") || "";
  const mainAttrs = attr(main, "class") || "";
  routeData.push({ route, id, scope, title, description });
  const imports = sections.map((name) => 'import { ' + name + ' } from "@/components/sections/' + name + '";').join("\n");
  write("src/components/pages/Page" + pascal(id) + ".tsx",
    imports + '\nimport { SiteFrame } from "@/components/layout/SiteFrame";\n' +
    'export function Page' + pascal(id) + '() { return <SiteFrame scope="' + scope +
    '" stylesheet="/styles/' + id + '.css" mainClass={' + JSON.stringify(rename(mainAttrs)) + '}>' +
    "\n" + sections.map((name) => "  <" + name + " />").join("\n") + "\n</SiteFrame>; }\n");
  write("public/styles/" + id + ".css", scopedCss(styles(doc), scope));
}
write("src/content/routes.json", JSON.stringify(routeData, null, 2));
for (const route of routeData) {
  const name = "Page" + pascal(route.id);
  const dir = route.route === "/" ? "app" : "app" + route.route;
  write(dir + "/page.tsx", 'import { ' + name + ' } from "@/components/pages/' + name + '";\n' +
    "export const metadata = " + JSON.stringify({ title: route.title, description: route.description }) + ";\n" +
    "export default function Page() { return <" + name + " />; }\n");
}
// Remove superseded files produced by earlier migration passes.
const sectionDir = path.resolve("src/components/sections");
for (const file of fs.readdirSync(sectionDir)) {
  if (/^[a-zA-Z0-9]+\.tsx$/.test(file) && ![...sectionCache.values()].includes(file.slice(0, -4))) {
    fs.unlinkSync(path.join(sectionDir, file));
  }
}
const pageDir = path.resolve("src/components/pages");
const pageNames = new Set(routeData.map(route => ("Page" + pascal(route.id) + ".tsx").toLowerCase()));
for (const file of fs.readdirSync(pageDir)) {
  if (/^Page[a-zA-Z0-9]+\.tsx$/.test(file) && !pageNames.has(file.toLowerCase())) fs.unlinkSync(path.join(pageDir, file));
}
// Copy referenced local assets, never the archived JavaScript or runtime.
const media = path.join(source, "_media");
for (const file of fs.readdirSync(media)) {
  if (!/\.(png|jpe?g|webp|avif|gif|svg|woff2?|ttf|mp4|webm)$/i.test(file)) continue;
  if (optimizedMedia[file]) continue;
  const dest = path.join("public/media", file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(media, file), dest);
}
console.log("Migrated", routeData.length, "routes and", sectionCache.size, "shared sections.");
