"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createOrbitRenderer } from "./orbitRenderer";

const pictures = [
  "hva-orbit-hero-palette-1.webp",
  "hva-orbit-hero-palette-2.webp",
  "hva-orbit-hero-palette-3.webp",
  "hva-orbit-hero-palette-4.webp",
  "hva-orbit-hero-palette-5.webp",
];

/** The archived carousel uses a glass pass followed by an edge refraction pass. */
export function CapabilityOrbit() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = root.current;
    const surface = canvas.current;
    if (!element || !surface) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof createOrbitRenderer> = null;
    let frame = 0;
    let elapsed = 0;
    let previous = 0;
    let visible = false;
    let disposed = false;
    let loaded = false;
    let painted = false;
    let width = 0;
    let height = 0;
    const images = pictures.map((name) => {
      const image = new Image();
      image.src = "/media/" + name;
      return image;
    });

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
    function draw(time: number) {
      frame = 0;
      if (!renderer || !loaded || disposed || !surface || !element) return;
      if (previous && visible && !motion.matches) elapsed += Math.min(time - previous, 100);
      previous = time;
      if (width > 0 && height > 0 && renderer.draw(width, height, elapsed, motion.matches)) {
        if (!painted) {
          painted = true;
          setReady(true);
        }
      }
      if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      stop();
      if (element) {
        const bounds = element.getBoundingClientRect();
        width = bounds.width;
        height = bounds.height;
      }
      if (!document.hidden && loaded) frame = requestAnimationFrame(draw);
    }
    function initialize() {
      if (disposed || !surface || !images.every((image) => image.complete && image.naturalWidth > 0)) return;
      renderer?.dispose();
      renderer = createOrbitRenderer(surface, images);
      loaded = !!renderer;
      if (!loaded) setReady(false);
      refresh();
    }
    function lost(event: Event) {
      event.preventDefault();
      stop();
      renderer = null;
      loaded = false;
      painted = false;
      setReady(false);
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      element.classList.toggle("is-visible", visible);
      if (visible) refresh();
      else stop();
    });
    const resize = new ResizeObserver(refresh);
    intersection.observe(element);
    resize.observe(element);
    images.forEach((image) => image.addEventListener("load", initialize));
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", initialize);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    initialize();
    return () => {
      disposed = true;
      stop();
      intersection.disconnect();
      resize.disconnect();
      images.forEach((image) => image.removeEventListener("load", initialize));
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", initialize);
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      renderer?.dispose();
    };
  }, []);

  return (
    <div ref={root} className={"hva-capabilities__orbit" + (ready ? " is-rendered" : "")} aria-hidden="true">
      <canvas ref={canvas} className="hva-capabilities__orbit-canvas" />
      <div className="hva-capabilities__orbit-track">
        {pictures.map((picture, index) => (
          <div className="hva-capabilities__orbit-position" key={picture}
            style={{ "--orbit-angle": `${index * 360 / pictures.length}deg` } as CSSProperties}>
            <div className="hva-capabilities__orbit-counter">
              {/* The images also provide a fallback when WebGL is unavailable. */}
              <img src={"/media/" + picture} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
