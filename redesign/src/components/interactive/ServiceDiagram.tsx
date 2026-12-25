"use client";

import { useEffect, useRef, useState } from "react";

type Node = { x: number; y: number; label: string; icon: string };
type Diagram = { hub: [number, number]; nodes: Node[]; paths: string[] };

const diagrams: Diagram[] = [
  {
    hub: [180, 65],
    nodes: [
      { x: 48, y: 195, label: "Interface", icon: "browser" },
      { x: 136, y: 195, label: "Web", icon: "globe" },
      { x: 224, y: 195, label: "Mobile", icon: "phone" },
      { x: 312, y: 195, label: "Delivery", icon: "branch" },
    ],
    paths: ["M151 79 V111 Q151 122 140 122 H60 Q48 122 48 134 V170", "M168 94 V145 Q168 154 156 154 H148 Q136 154 136 166 V170", "M192 94 V145 Q192 154 204 154 H212 Q224 154 224 166 V170", "M209 79 V111 Q209 122 220 122 H300 Q312 122 312 134 V170"],
  },
  {
    hub: [180, 120],
    nodes: [
      { x: 53, y: 52, label: "Containers", icon: "layers" },
      { x: 307, y: 52, label: "Repository", icon: "branch" },
      { x: 53, y: 190, label: "Database", icon: "database" },
      { x: 307, y: 190, label: "Services", icon: "link" },
    ],
    paths: ["M78 52 H94 Q106 52 106 64 V94 Q106 108 120 108 H147", "M282 52 H266 Q254 52 254 64 V94 Q254 108 240 108 H213", "M78 190 H94 Q106 190 106 178 V146 Q106 132 120 132 H147", "M282 190 H266 Q254 190 254 178 V146 Q254 132 240 132 H213"],
  },
  {
    hub: [180, 60],
    nodes: [
      { x: 48, y: 170, label: "Capture", icon: "browser" },
      { x: 136, y: 170, label: "Connect", icon: "link" },
      { x: 224, y: 170, label: "Automate", icon: "bolt" },
      { x: 312, y: 170, label: "Review", icon: "shield" },
    ],
    paths: ["M73 170 H111", "M161 170 H199", "M249 170 H287", "M180 91 V133 Q180 145 192 145 H224"],
  },
  {
    hub: [180, 120],
    nodes: [
      { x: 50, y: 45, label: "Sources", icon: "globe" },
      { x: 50, y: 120, label: "Storage", icon: "database" },
      { x: 50, y: 195, label: "Activity", icon: "activity" },
      { x: 307, y: 120, label: "Insights", icon: "chart" },
    ],
    paths: ["M75 45 H90 Q104 45 104 59 V91 Q104 108 120 108 H147", "M75 120 H147", "M75 195 H90 Q104 195 104 181 V149 Q104 132 120 132 H147", "M213 120 H282"],
  },
  {
    hub: [180, 120],
    nodes: [
      { x: 53, y: 52, label: "Discovery", icon: "search" },
      { x: 307, y: 52, label: "Reach", icon: "globe" },
      { x: 53, y: 190, label: "Experience", icon: "browser" },
      { x: 307, y: 190, label: "Growth", icon: "chart" },
    ],
    paths: ["M78 52 H94 Q106 52 106 64 V94 Q106 108 120 108 H147", "M282 52 H266 Q254 52 254 64 V94 Q254 108 240 108 H213", "M78 190 H94 Q106 190 106 178 V146 Q106 132 120 132 H147", "M282 190 H266 Q254 190 254 178 V146 Q254 132 240 132 H213"],
  },
  {
    hub: [180, 120],
    nodes: [
      { x: 180, y: 35, label: "Monitor", icon: "activity" },
      { x: 55, y: 120, label: "Security", icon: "shield" },
      { x: 305, y: 120, label: "Updates", icon: "layers" },
      { x: 180, y: 205, label: "Delivery", icon: "branch" },
    ],
    paths: ["M180 60 V89", "M80 120 H147", "M213 120 H280", "M180 151 V180"],
  },
];

const glyphs: Record<string, React.ReactNode> = {
  browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  link: <><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7V2Z" />,
  branch: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="6" r="2" /><path d="M6 7v10M18 8c0 6-12 4-12 8" /></>,
  chart: <path d="M3 3v18h18M7 16l4-5 4 2 6-8" />,
  search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  shield: <><path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Z" /><path d="m8 12 3 3 5-6" /></>,
  activity: <path d="M2 12h5l3-8 4 16 3-8h5" />,
};

// Platforms used to illustrate the tools behind each service.
const platforms = [
  ["react", "typescript", "github", "google"],
  ["docker", "azure", "aws", "postgresql"],
  ["openai", "anthropic", "azure", "google"],
  ["postgresql", "aws", "google"],
  ["google", "react", "typescript", "github"],
  ["github", "docker", "kubernetes", "aws"],
];

const platformNames: Record<string, string> = {
  react: "React", typescript: "TypeScript", github: "GitHub", docker: "Docker",
  azure: "Microsoft Azure", aws: "AWS", postgresql: "PostgreSQL", openai: "OpenAI",
  anthropic: "Anthropic", kubernetes: "Kubernetes", google: "Google",
};

function Hub({ index, x, y }: { index: number; x: number; y: number }) {
  const symbols = ["browser", "layers", "bolt", "chart", "globe", "shield"];
  return <g transform={`translate(${x} ${y})`}>
    <rect className="service-diagram__hub" x="-33" y="-29" width="66" height="58" rx="15" />
    <svg x="-17" y="-17" width="34" height="34" viewBox="0 0 24 24" className="service-diagram__glyph">{glyphs[symbols[index]]}</svg>
  </g>;
}

export function ServiceDiagram({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(2);
  const diagram = diagrams[index];
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => el.classList.toggle("is-moving", visible && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(el);
    motion.addEventListener("change", update);
    return () => { observer.disconnect(); motion.removeEventListener("change", update); };
  }, []);
  return <div ref={ref} className="service-diagram" aria-hidden={index === 2 ? undefined : true}
    data-service-relay={index === 2 ? "" : undefined}>
    <div className="service-diagram__platforms" aria-label="Example technologies">
      {platforms[index].map(platform => <span key={platform} title={platformNames[platform]}>
        {/* Local SVGs preserve the platform colors at small sizes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/media/services/${platform}.svg`} alt={platformNames[platform]} width="22" height="22" />
      </span>)}
    </div>
    <svg viewBox="0 0 360 250" className="service-diagram__svg" role={index === 2 ? "group" : undefined}
      aria-label={index === 2 ? "Explore the automation workflow" : undefined}>
      {diagram.paths.map((path, i) => <g key={path} aria-hidden="true">
        <path className="service-diagram__wire" d={path} />
        <path className="service-diagram__flow" d={path} pathLength="100" style={{ animationDelay: `${-i * 0.8}s` }} />
      </g>)}
      <Hub index={index} x={diagram.hub[0]} y={diagram.hub[1]} />
      {diagram.nodes.map((node, i) => <g key={node.label} transform={`translate(${node.x} ${node.y})`}
        className={index === 2 ? "service-diagram__control" : undefined}
        role={index === 2 ? "button" : undefined} tabIndex={index === 2 ? 0 : undefined}
        aria-label={index === 2 ? node.label : undefined} aria-pressed={index === 2 ? active === i : undefined}
        onClick={index === 2 ? () => setActive(i) : undefined}
        onKeyDown={index === 2 ? e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); } } : undefined}>
        <rect className="service-diagram__node" x="-25" y="-25" width="50" height="50" rx="12" />
        <svg x="-13" y="-13" width="26" height="26" viewBox="0 0 24 24" className="service-diagram__glyph">{glyphs[node.icon]}</svg>
        <text className="service-diagram__label" x="0" y="40" textAnchor="middle">{node.label}</text>
      </g>)}
    </svg>
  </div>;
}
