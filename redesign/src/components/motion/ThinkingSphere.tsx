"use client";

import { useEffect, useRef } from "react";

/** Small, low-density particle sphere for assistant status and replies. */
export function ThinkingSphere({ state = "breathing", size = 32 }: {
  state?: "breathing" | "composing";
  size?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = el.height = Math.round(size * dpr);
    const points = Array.from({ length: 220 }, (_, i) => {
      const y = 1 - (i / 219) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(a) * r, y, z: Math.sin(a) * r };
    });
    let frame = 0, last = 0, start = 0;
    function draw(time: number) {
      frame = 0;
      if (!start) start = time;
      if (time - last >= 32 || motion.matches) {
        last = time;
        const t = motion.matches ? 0 : (time - start) / 1000;
        const angle = t * (state === "composing" ? 1.3 : .42);
        const scale = size * .39 * (1 + .035 * Math.sin(t * 2));
        const cos = Math.cos(angle), sin = Math.sin(angle);
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx!.clearRect(0, 0, size, size);
        for (const p of points) {
          const x = p.x * cos + p.z * sin;
          const z = p.z * cos - p.x * sin;
          const wave = state === "composing" ? .09 * Math.sin(p.y * 8 + t * 4) : 0;
          ctx!.beginPath();
          ctx!.fillStyle = z > .35 ? `rgba(211,151,38,${.48 + z * .48})` : `rgba(26,48,70,${.22 + (z + 1) * .3})`;
          ctx!.arc(size / 2 + x * scale, size / 2 + (p.y + wave) * scale, Math.max(.48, size / 48) * (1 + z * .28), 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }
    const wake = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    wake();
    motion.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [size, state]);
  return <canvas ref={canvas} width={size} height={size} style={{ width: size, height: size }} aria-hidden="true" />;
}
