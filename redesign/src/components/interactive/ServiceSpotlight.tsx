"use client";

import { useRef, type ComponentPropsWithoutRef, type PointerEvent } from "react";

export function ServiceSpotlight({ className = "", onPointerMove, onPointerLeave, ...props }: ComponentPropsWithoutRef<"div">) {
  const frame = useRef<number | null>(null);
  const position = useRef({ x: 0, y: 0 });

  function move(event: PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event);
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    position.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      card.style.setProperty("--spotlight-x", `${position.current.x}px`);
      card.style.setProperty("--spotlight-y", `${position.current.y}px`);
      card.dataset.spotlight = "active";
      frame.current = null;
    });
  }

  function leave(event: PointerEvent<HTMLDivElement>) {
    onPointerLeave?.(event);
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    delete event.currentTarget.dataset.spotlight;
  }

  return <div {...props} className={`${className} service-spotlight`} onPointerMove={move} onPointerLeave={leave} />;
}
