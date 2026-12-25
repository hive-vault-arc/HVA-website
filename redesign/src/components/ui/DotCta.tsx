import Link from "next/link";
import type { CSSProperties } from "react";

/** Uses the same Framer markup and styles as the Meet the team CTA. */
export function DotCta({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="dot-cta-link">
      <div data-origin-name="Default" className="origin-MXsQD origin-c4IAd origin-m05kc3 origin-v-m05kc3" style={{ borderRadius: 999 }}>
        <div data-origin-name="Expand" className="origin-sivsr6" aria-hidden="true" style={{ borderRadius: 999 }} />
        <div data-origin-name="Dot Slot" className="origin-z78332" aria-hidden="true" />
        <div data-origin-name="Label" className="origin-79e60e">
          <p data-styles-preset="NwjshWVEB" dir="auto" className="origin-text origin-styles-preset-4kzaiz">{children}</p>
        </div>
        <div data-origin-name="Arrow Slot" className="origin-osguxc" aria-hidden="true">
          <div data-origin-name="Arrow" className="origin-xx6wmx" style={{ borderRadius: 999 }}>
            <svg data-origin-name="Icon" role="presentation" viewBox="0 0 24 24" className="origin-HfmfX origin-jbd1uc" style={{ "--1m973uw": "#f5f5f5", "--js9iwy": "2" } as CSSProperties}>
              <use href="#1475982494" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
