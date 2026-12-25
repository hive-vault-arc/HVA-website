"use client";

import { useEffect, useRef, useState } from "react";
import GhostFibers from "./GhostFibers";

const palettes = {
  immoworld: { glow: "#29445e", line: "#617b92", secondary: "#d4a437" },
  premium: { glow: "#2453d4", line: "#6585e2", secondary: "#841b36" },
  alwissam: { glow: "#b88425", line: "#d1a64f", secondary: "#e5bd68" },
  tarik: { glow: "#36766e", line: "#67958e", secondary: "#80a9a0" },
} as const;

export function WorkCardFibers({ palette }: { palette: keyof typeof palettes }) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "150px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const colors = palettes[palette];
  return <div ref={root} className="work-card-fibers" aria-hidden="true">
    {near && <GhostFibers className="work-card-fibers__renderer" glowColor={colors.glow}
      lineColor={colors.line} secondaryColor={colors.secondary} lightMode />}
  </div>;
}
