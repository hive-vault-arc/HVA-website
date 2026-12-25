"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createOrbitRenderer } from "@/components/motion/orbitRenderer";

export function ClientStoryOrbit({ images }: { images: string[] }) {
  const orbit = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const sources = images.join("|");
  useEffect(() => {
    const element = orbit.current;
    const surface = canvas.current;
    if (!element || !surface) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pictures = sources.split("|").filter(Boolean).map(src => {
      const image = new Image();
      image.src = `/media/${src}`;
      return image;
    });
    let renderer: ReturnType<typeof createOrbitRenderer> = null;
    let frame = 0, elapsed = 0, last = 0, visible = false, disposed = false;
    let width = 0, height = 0;
    function stop() { cancelAnimationFrame(frame); frame = 0; last = 0; }
    function draw(time: number) {
      frame = 0;
      if (!renderer || disposed || document.hidden) return;
      if (last && visible && !motion.matches) elapsed += Math.min(time - last, 100);
      last = time;
      if (width && height && renderer.draw(width, height, elapsed, motion.matches)) setReady(true);
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      stop();
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      if (visible && renderer && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function initialize() {
      if (disposed || !surface || !pictures.every(image => image.complete && image.naturalWidth > 0)) return;
      renderer?.dispose();
      renderer = createOrbitRenderer(surface, pictures);
      setReady(!!renderer);
      refresh();
    }
    function lost(event: Event) {
      event.preventDefault(); stop(); renderer = null; setReady(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      element.classList.toggle("is-visible", visible);
      refresh();
    }, { threshold: 0.15 });
    const resize = new ResizeObserver(refresh);
    observer.observe(element);
    resize.observe(element);
    pictures.forEach(image => image.addEventListener("load", initialize));
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", initialize);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    initialize();
    return () => {
      disposed = true; stop(); observer.disconnect(); resize.disconnect(); renderer?.dispose();
      pictures.forEach(image => image.removeEventListener("load", initialize));
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", initialize);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [sources]);

  return <div ref={orbit} className={"home-client-stories__orbit" + (ready ? " is-rendered" : "")} aria-hidden="true">
    <canvas ref={canvas} className="home-client-stories__orbit-canvas" />
    <div className="home-client-stories__orbit-track">
      {images.map((src, index) => <div className="home-client-stories__orbit-position" key={src}
        style={{ "--orbit-angle": `${index * 360 / images.length}deg` } as CSSProperties}>
        <div className="home-client-stories__orbit-bubble"><img src={`/media/${src}`} alt="" /></div>
      </div>)}
    </div>
  </div>;
}
