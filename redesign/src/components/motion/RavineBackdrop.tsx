"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/site/navigation-content";

/** A light, original canyon study for the hero. The canvas is decorative. */
export function RavineBackdrop({ locale = "en" }: { locale?: Locale }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let elapsed = elapsedRef.current;
    let visible = true;

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const horizon = height * 0.47;
      const phase = elapsed * 0.00009;
      for (let layer = 35; layer >= 0; layer--) {
        const depth = (layer + (phase % 1)) / 36;
        const spread = 0.08 + depth * depth * 1.65;
        const opacity = Math.min(0.32, depth * 0.36);
        context.beginPath();
        for (let point = 0; point <= 100; point++) {
          const u = (point / 100 - 0.5) * 4.6;
          const ripple = Math.sin(u * 5 + depth * 10 + phase * 0.4) * 0.035
            + Math.sin(u * 10 - depth * 7) * 0.012;
          const wall = Math.pow(Math.abs(u), 1.7) * (0.48 + ripple);
          const x = width * (0.5 + u * spread * 0.48);
          const y = horizon + height * spread * (0.34 - wall);
          if (point === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = layer % 7 === 0
          ? `rgba(190, 143, 52, ${opacity * 0.65})`
          : `rgba(70, 113, 151, ${opacity})`;
        context.lineWidth = layer % 7 === 0 ? 1.5 : 1;
        context.stroke();
      }
    }

    function resize() {
      if (!canvas || !context) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    function tick(time: number) {
      if (!visible || reducedMotion.matches || paused) return;
      if (!lastTime) lastTime = time;
      if (time - lastTime >= 42) {
        elapsed += Math.min(time - lastTime, 100);
        elapsedRef.current = elapsed;
        lastTime = time;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !reducedMotion.matches && !paused) frame = requestAnimationFrame(tick);
      else draw();
    }
    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    reducedMotion.addEventListener("change", sync);
    resize();
    sync();
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      reducedMotion.removeEventListener("change", sync);
    };
  }, [paused]);

  const labels = {
    en: ["Pause background animation", "Resume background animation"],
    fr: ["Suspendre l’animation du fond", "Reprendre l’animation du fond"],
    ar: ["إيقاف حركة الخلفية مؤقتًا", "استئناف حركة الخلفية"],
  };
  return <>
    <div className="home-hero__ravine" aria-hidden="true"><canvas ref={canvasRef} /></div>
    <button className="home-hero__motion-control" type="button" onClick={() => setPaused(value => !value)}
      aria-label={labels[locale][paused ? 1 : 0]} title={labels[locale][paused ? 1 : 0]}>
      <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
    </button>
  </>;
}
