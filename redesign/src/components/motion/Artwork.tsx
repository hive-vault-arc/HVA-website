"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { CrystalizedBall } from "./CrystalizedBall";

/** Loads animated gallery media only as it approaches the viewport. */
export function AnimatedMedia({ sources, poster, description, style, className, ...attributes }: {
  sources: { src: string; width: number }[]; poster: string; description: string;
  style?: CSSProperties; className?: string; [key: string]: unknown;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || !sources.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced.matches) {
        if (!video.src) {
          const target = video.clientWidth * Math.min(window.devicePixelRatio || 1, 2);
          const sorted = [...sources].sort((a, b) => a.width - b.width);
          video.src = (sorted.find(s => s.width >= target) || sorted[sorted.length - 1]).src;
        }
        void video.play().catch(() => {});
      } else video.pause();
    }, { rootMargin: "200px" });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, [sources]);
  return <video {...attributes} ref={ref} className={className} style={style} poster={poster}
    aria-label={description} role="img" preload="none" muted loop playsInline />;
}

/** The hero ribbons initialize immediately and remain hidden until ready. */
export function RibbonGallery({ side }: { side: "left" | "right" }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    void import("./ribbonRenderer").then(({ createRibbon }) => {
      if (!cancelled) stop = createRibbon(el, side);
    }).catch(error => console.warn("Ribbon unavailable", error));
    return () => { cancelled = true; stop?.(); };
  }, [side]);
  return <div className={"ribbon-art ribbon-" + side} aria-hidden="true">
    <canvas ref={canvas} />
  </div>;
}
export function VideoArtwork() {
  return <video className="video-artwork" src="/media/c59ad63939947af0.mp4"
    poster="/media/324a6312e9d8937c.png" autoPlay muted loop playsInline
    aria-hidden="true" />;
}

export function PosterArtwork() {
  return <div className="poster-artwork" aria-hidden="true">
    {/* The source image is local and is available before animation starts. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/media/aebd10f501073bea.png" alt="" loading="lazy" />
  </div>;
}

export function GlassArt({ variant, mode = "Drift", softLettering = false }: {
  variant: "process" | "studio" | "orbit" | "approach";
  mode?: "Drift" | "Cross" | "Orbit";
  softLettering?: boolean;
}) {
  if (variant === "approach") return <CrystalizedBall />;
  return <GlassCanvas variant={variant} mode={mode} softLettering={softLettering} />;
}

/** Lightweight glass lenses shown while the process renderer loads. */
function ProcessGlass({ mode, softLettering }: { mode: "Drift" | "Cross" | "Orbit"; softLettering: boolean }) {
  // SVG fragment references need an ID that works across browsers and React versions.
  const id = Array.from(useId(), character => character.codePointAt(0)!.toString(16)).join("-");
  const circles = mode === "Drift"
    ? [[166, 155, 91], [236, 85, 34], [247, 179, 51]]
    : mode === "Cross" ? [[205, 151, 91], [181, 177, 62]]
    : [[200, 153, 91], [174, 229, 25]];
  return <div className="glass-art glass-process glass-process-vector" aria-hidden="true">
    <svg viewBox="0 0 400 280" className="process-glass-svg">
      <defs>
        <radialGradient id={id + "body"} cx="43%" cy="38%" r="65%">
          <stop offset="0" stopColor="#fffef5" stopOpacity=".28" />
          <stop offset=".62" stopColor="#fff5d1" stopOpacity=".42" />
          <stop offset=".88" stopColor="#e9dfb4" stopOpacity=".48" />
          <stop offset="1" stopColor="#c9b96d" stopOpacity=".62" />
        </radialGradient>
        <linearGradient id={id + "rim"} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e9b900" stopOpacity=".9" />
          <stop offset=".48" stopColor="#ffe557" stopOpacity=".8" />
          <stop offset="1" stopColor="#a18b42" stopOpacity=".8" />
        </linearGradient>
        <radialGradient id={id + "shine"} cx="75%" cy="72%" r="38%">
          <stop stopColor="#ffd72d" stopOpacity=".32" />
          <stop offset="1" stopColor="#ffd72d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "gold"} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f6b900" />
          <stop offset=".32" stopColor="#ffec37" />
          <stop offset=".39" stopColor="#fffbc0" />
          <stop offset=".49" stopColor="#ffca00" />
          <stop offset=".78" stopColor="#ffb600" />
          <stop offset="1" stopColor="#a88e35" />
        </linearGradient>
        <mask id={id + "mark"} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="280" style={{ maskType: "alpha" }}>
          <image href="/media/hva-wordmark-process-stacked.svg" x={circles[0][0] - circles[0][2] * 10.8 * (mode === "Drift" ? .36 : mode === "Cross" ? .49 : .62)}
            y={circles[0][1] - circles[0][2] * 10.8 * 380 / 790 / 2}
            width={circles[0][2] * 10.8} height={circles[0][2] * 10.8 * 380 / 790} preserveAspectRatio="none" />
        </mask>
        {circles.map(([x,y,r], i) => <clipPath key={i} id={id + "clip" + i}><circle cx={x} cy={y} r={r} /></clipPath>)}
      </defs>
      {circles.map(([x,y,r], i) => <g key={i} className="process-glass-bubble"
        style={{ animationDelay: `-${i * 1.8 + (mode === "Cross" ? 1 : mode === "Orbit" ? 2 : 0)}s`, animationDuration: `${6 + i * 1.2}s` }}>
        <circle cx={x} cy={y} r={r} fill={"url(#" + id + "body)"} />
        <circle cx={x} cy={y} r={r} fill={"url(#" + id + "shine)"} />
        <g clipPath={"url(#" + id + "clip" + i + ")"}>
          <rect width="400" height="280" fill={"url(#" + id + "gold)"} opacity={softLettering ? .68 : undefined} mask={"url(#" + id + "mark)"} />
        </g>
        <circle cx={x} cy={y} r={r-.6} fill="none" stroke={"url(#" + id + "rim)"} strokeWidth="1.2" />
      </g>)}
    </svg>
  </div>;
}

function GlassCanvas({ variant, mode, softLettering }: {
  variant: "process" | "studio" | "orbit";
  mode: "Drift" | "Cross" | "Orbit";
  softLettering: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const artMode = variant === "orbit" ? "Orbit" : mode;
  const processStyle = variant === "process" ? (softLettering ? "soft" : "standard") : false;
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false, stop: (() => void) | undefined, loading = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || stop || loading) return;
      loading = true;
      void import("./glassRenderer").then(({ attachGlass }) => {
        if (!cancelled) stop = attachGlass(el, artMode, variant === "studio", processStyle);
      }).catch(error => console.warn("Glass unavailable", error)).finally(() => { loading = false; });
    }, { rootMargin: "300px" });
    observer.observe(el);
    return () => { cancelled = true; observer.disconnect(); stop?.(); };
  }, [artMode, variant, processStyle]);
  return <div className={"glass-art glass-" + variant + (variant === "process" ? " glass-process-renderer" : "")} aria-hidden="true">
    {variant === "process" ? <ProcessGlass mode={mode} softLettering={softLettering} /> : <div className="glass-orb"><span /></div>}
    <canvas ref={canvas} />
  </div>;
}

