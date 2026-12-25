export function IndustryDiagram({ variant }: { variant: number }) {
  const symbols = [
    <><path d="M25 58V29l25-15 25 15v29M36 58V37h28v21M44 58V44h12v14" /></>,
    <><path d="M18 29 50 15l32 14-32 14zM29 35v16q21 15 42 0V35M79 30v22" /></>,
    <><rect x="20" y="24" width="60" height="35" rx="5"/><path d="M37 24v-8h26v8M20 38h60M44 38v6h12v-6" /></>,
    <><rect x="23" y="16" width="54" height="45" rx="7"/><path d="M44 24h12v10h10v12H56v10H44V46H34V34h10z" /></>,
    <><path d="m17 29 33-15 33 15zM22 58h56M28 34v18m15-18v18m14-18v18m15-18v18" /></>,
    <><path d="m18 28 32-14 32 14zM23 57h54M30 33v19m13-19v19m14-19v19m13-19v19" /></>,
    <><path d="M24 30h52l-5 29H29zM38 30V21q12-13 24 0v9" /></>,
    <><path d="m55 14-26 27h19l-4 20 28-32H53z" /></>,
    <><path d="M16 26h40v27H16zM56 33h13l13 13v7H56M24 57h1m44 0h1"/><circle cx="29" cy="54" r="5"/><circle cx="68" cy="54" r="5"/></>,
    <><path d="m21 30 15-14h28l15 14-29 30zM21 30h58M36 16l-5 14 19 30 19-30-5-14" /></>,
  ];
  return <svg className="hva-nav-industry-diagram" viewBox="0 0 140 105" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="industry-surface" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="white" /><stop offset="1" stopColor="currentColor" stopOpacity=".42" />
      </linearGradient>
    </defs>
    <path d="m11 76 57-22 60 22-58 25z" fill="currentColor" opacity=".13" />
    <path d="m11 70 58 23 59-23v7L70 101 11 77z" fill="currentColor" opacity=".35" />
    <path d="m11 70 58-23 59 23-58 23z" fill="url(#industry-surface)" stroke="currentColor" strokeOpacity=".45" />
    <g transform="translate(18 1) scale(1.04)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="url(#industry-surface)">{symbols[variant % symbols.length]}</g>
  </svg>;
}
