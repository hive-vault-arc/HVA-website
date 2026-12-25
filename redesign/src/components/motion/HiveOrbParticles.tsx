"use client";

import { useEffect, useRef } from "react";

/** Gently drifting navy and yellow particles inside the assistant orb. */
export function HiveOrbParticles() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seed = 4711;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const particles = Array.from({ length: 1600 }, (_, i) => {
      const angle = random() * Math.PI * 2;
      const radius = i < 450 ? .58 + random() * .28 : Math.sqrt(random()) * .86;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        phase: random() * Math.PI * 2,
        size: 1 + random() * 1.15,
        yellow: random() < .82,
      };
    });
    const size = 96;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = el.height = Math.round(size * dpr);
    let frame = 0, last = 0, start = 0;

    function draw(now: number) {
      frame = 0;
      if (!start) start = now;
      if (reduced.matches || now - last >= 32) {
        last = now;
        const t = reduced.matches ? 0 : (now - start) / 1000;
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx!.clearRect(0, 0, size, size);
        const paths = Array.from({ length: 8 }, () => new Path2D());
        for (const p of particles) {
          const x = size / 2 + (p.x + .018 * Math.sin(t * .7 + p.phase)) * size * .48;
          const y = size / 2 + (p.y + .025 * Math.cos(t * .65 + p.phase)) * size * .48;
          const level = Math.min(3, Math.floor((.5 + .5 * Math.sin(t * 1.4 + p.phase)) * 4));
          const path = paths[level + (p.yellow ? 4 : 0)];
          path.moveTo(x + p.size / 2, y);
          path.arc(x, y, p.size / 2, 0, Math.PI * 2);
        }
        ["#243d5580", "#1a344da6", "#142a43cc", "#0b1726eb",
         "#eebd20c9", "#ffcb24e6", "#ffd43bff", "#ffe368ff"].forEach((color, i) => {
          ctx!.fillStyle = color;
          ctx!.fill(paths[i]);
        });
      }
      if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }
    const wake = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    wake();
    reduced.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  return <canvas ref={canvas} className="hive-orb-particles" aria-hidden="true" />;
}
