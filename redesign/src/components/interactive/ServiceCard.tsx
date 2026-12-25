"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export function ServiceCard({ children }: { children: ReactNode }) {
  const card = useRef<HTMLElement>(null);

  function moveHighlight(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || !card.current) return;
    const bounds = card.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100));
    const y = Math.max(0, Math.min(100, (event.clientY - bounds.top) / bounds.height * 100));
    card.current.style.setProperty("--pointer-x", `${x}%`);
    card.current.style.setProperty("--pointer-y", `${y}%`);
  }

  return <article ref={card} className="home-services__card" onPointerEnter={moveHighlight} onPointerMove={moveHighlight}>
    {children}
  </article>;
}
