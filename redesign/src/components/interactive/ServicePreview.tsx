"use client";

import { useId } from "react";

// Small, service-specific illustrations. The icons use the familiar 24px
// outline conventions of the site's other interface icons.
const icons: Record<string, React.ReactNode> = {
  browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  link: <><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z" />,
  branch: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="6" r="2" /><path d="M6 7v10M18 8c0 6-12 4-12 8" /></>,
  chart: <><path d="M3 3v18h18M7 16l4-5 4 2 6-8" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  shield: <><path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Z" /><path d="m8 12 3 3 5-6" /></>,
  activity: <path d="M2 12h5l3-8 4 16 3-8h5" />,
};

function Icon({ name, x, y, size = 24 }: { name: string; x: number; y: number; size?: number }) {
  return <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {icons[name]}
  </svg>;
}

function Tile({ x, y, icon, label }: { x: number; y: number; icon: string; label: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect className="service-preview__surface" width="88" height="64" rx="10" />
    <Icon name={icon} x={32} y={9} size={24} />
    <text className="service-preview__caption" x="44" y="51" textAnchor="middle">{label}</text>
  </g>;
}

function TechnologyBadges({ names, x, y }: { names: string[]; x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    {names.map((name, i) => {
      const featured = names.length === 5 && i === 2;
      const radius = featured ? 15 : 12;
      return <g key={name} transform={`translate(${i * 30 + 12} 12)`}>
        <circle className="service-preview__tech-disc" r={radius} />
        <image className="service-preview__tech-logo" href={`/media/services/${name}.svg`}
          x={featured ? -9 : -7} y={featured ? -9 : -7} width={featured ? 18 : 14} height={featured ? 18 : 14} />
      </g>;
    })}
  </g>;
}

function Illustration({ index }: { index: number }) {
  switch (index) {
    case 0: return <>
      <rect className="service-preview__surface" x="53" y="23" width="190" height="122" rx="11" />
      <path className="service-preview__line" d="M54 47h188" />
      {[66, 76, 86].map(x => <circle key={x} className="service-preview__muted" cx={x} cy="35" r="2.5" />)}
      <Icon name="browser" x={72} y={65} size={48} />
      <path className="service-preview__line" d="M133 76h85m-85 12h65m-65 12h75" />
      <rect className="service-preview__surface" x="235" y="65" width="54" height="93" rx="10" />
      <Icon name="phone" x={245} y={77} size={32} />
      <path className="service-preview__line" d="M246 121h32m-25 9h18" />
      <TechnologyBadges names={["react", "typescript"]} x={136} y={113} />
    </>;
    case 1: return <>
      <TechnologyBadges names={["cloud", "azure", "aws"]} x={138} y={13} />
      <rect className="service-preview__surface" x="48" y="51" width="132" height="91" rx="11" />
      <Icon name="layers" x={60} y={61} size={23} />
      <text className="service-preview__caption" x="89" y="77">Systems</text>
      <path className="service-preview__line" d="M62 96h95m-95 11h73m-73 11h82" />
      <path className="service-preview__connector" d="M180 98h18" />
      <rect className="service-preview__surface" x="198" y="72" width="114" height="74" rx="11" />
      <Icon name="link" x={208} y={82} size={22} />
      <text className="service-preview__caption" x="235" y="97">Connect</text>
      <TechnologyBadges names={["docker", "postgresql"]} x={216} y={110} />
    </>;
    case 2: return <>
      <TechnologyBadges names={["cloud", "anthropic", "openai", "azure", "aws"]} x={108} y={12} />
      <path className="service-preview__connector" d="M133 104h20m54 0h20" />
      <Tile x={45} y={72} icon="branch" label="Trigger" />
      <g transform="translate(153 77)">
        <rect className="service-preview__highlight" width="54" height="54" rx="16" />
        <Icon name="bolt" x={13} y={13} size={28} />
      </g>
      <Tile x={227} y={72} icon="activity" label="Action" />
    </>;
    case 3: return <>
      <rect className="service-preview__surface" x="72" y="22" width="216" height="137" rx="12" />
      <Icon name="chart" x={88} y={34} size={23} />
      <text className="service-preview__caption" x="119" y="50">Overview</text>
      <path className="service-preview__line" d="M91 130h176M91 105h176M91 80h176" />
      {[26, 42, 34, 61, 49, 73].map((h, i) =>
        <rect key={i} className={i === 5 ? "service-preview__highlight" : "service-preview__bar"}
          x={98 + i * 28} y={140 - h} width="16" height={h} rx="4" />)}
    </>;
    case 4: return <>
      <rect className="service-preview__surface" x="52" y="29" width="194" height="120" rx="11" />
      <path className="service-preview__line" d="M53 52h192M69 71h88m-88 11h69m-69 11h80" />
      <Icon name="globe" x={176} y={66} size={45} />
      <g transform="translate(213 90)">
        <rect className="service-preview__highlight" width="90" height="53" rx="12" />
        <Icon name="search" x={9} y={13} size={25} />
        <path className="service-preview__line" d="M42 22h35m-35 9h25" />
      </g>
    </>;
    default: return <>
      <rect className="service-preview__surface" x="60" y="32" width="240" height="116" rx="12" />
      <Icon name="shield" x={77} y={49} size={42} />
      <path className="service-preview__line" d="M78 112h74m-74 12h52" />
      <rect className="service-preview__highlight" x="165" y="50" width="118" height="73" rx="9" />
      <Icon name="activity" x={177} y={62} size={29} />
      <path className="service-preview__line" d="M179 105h88" />
    </>;
  }
}

export function ServicePreview({ index }: { index: number }) {
  const id = useId();
  return <div className={`service-preview service-preview--${index}`} aria-hidden="true">
    <svg className="service-preview__art" viewBox="0 0 360 180">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="var(--scene-surface, #f2f7fd)" />
        </linearGradient>
      </defs>
      <g style={{ "--scene-fill": `url(#${id})` } as React.CSSProperties}>
        <Illustration index={index} />
      </g>
    </svg>
  </div>;
}
