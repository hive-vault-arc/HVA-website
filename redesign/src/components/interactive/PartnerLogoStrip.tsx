"use client";

import { useEffect, useRef } from "react";

const partners = [
  { name: "ALWISSAM", file: "alwissam.png" },
  { name: "Immoworld", file: "immoworld.png" },
  { name: "Tarik Rami", file: "tarik-rami.png" },
  { name: "Premium Advice & Training", file: "premium-advice-training.png" },
  { name: "Keepzen", file: "keepzen.png" },
  { name: "Pack Design", file: "pack-design-compact.png" },
  { name: "Trans 4", file: "trans-4.png" },
];

export function PartnerLogoStrip({ rows = 1 }: { rows?: 1 | 2 }) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const logoRows = rows === 2
    ? [[partners[0], partners[1], partners[3]], [partners[2], partners[4], partners[5], partners[6]]]
    : [partners];
  return <div ref={strip} className={`partner-logo-strip partner-logo-strip--marquee${rows === 2 ? " partner-logo-strip--rows" : ""}`} aria-label="Client partners">
    {logoRows.map((row, index) => <div className="partner-logo-strip__row" key={index}><div className="partner-logo-strip__track">
      {[0, 1].map(copy => <ul key={copy} className="partner-logo-strip__group" aria-hidden={copy > 0 || undefined}>
        {row.map(({ name, file }) => <li key={name}>
          <img src={`/media/partners/trusted-by-logos/carousel/${file}`} alt={copy ? "" : name} />
        </li>)}
      </ul>)}
    </div></div>)}
  </div>;
}
