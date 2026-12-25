import type { CSSProperties } from "react";

const facts = [
  { value: "3", label: "Co-founders", detail: "One team across leadership, technology and operations.", x: 12.5, y: 38 },
  { value: "6", label: "Service areas", detail: "From digital products to ongoing support.", x: 37.5, y: 65 },
  { value: "4", label: "Client partners", detail: "Businesses connected through H.V.A projects.", x: 62.5, y: 32 },
  { value: "1", label: "One team", detail: "Working together from discovery through launch.", x: 87.5, y: 53 },
];

export function StudioFacts() {
  return (
    <section className="hva-studio-facts" aria-label="H.V.A at a glance">
      <div className="hva-facts-scan" aria-hidden="true">
        <div className="hva-facts-scan__grid" />
        <svg className="hva-facts-scan__trace" viewBox="0 0 1000 240" preserveAspectRatio="none" focusable="false">
          <path d="M0 145 C70 150 80 78 125 91 S200 212 265 180 S310 158 375 156 S440 25 520 48 S580 92 625 77 S692 194 760 157 S825 73 875 127 S950 159 1000 117" />
        </svg>
        <div className="hva-facts-scan__sweep" />
        {facts.map(({ label, x, y }, index) => (
          <div className="hva-facts-scan__finding" key={label} style={{ left: `${x}%`, top: `${y}%`, "--ping-delay": `${(0.8 + x * 0.072 - 0.12).toFixed(2)}s`, "--finding-index": index } as CSSProperties}>
            <span className="hva-facts-scan__ping" />
            <span className="hva-facts-scan__stem" />
          </div>
        ))}
      </div>
      <dl>
        {facts.map(({ value, label, detail }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="hva-studio-facts__value">{value}</dd>
            <dd className="hva-studio-facts__detail">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
