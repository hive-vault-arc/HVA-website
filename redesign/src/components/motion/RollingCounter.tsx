"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export function RollingCounter({ value, from = 0, suffix = "", style, replay = false }: {
  value: number; from?: number; suffix?: string; style?: CSSProperties; replay?: boolean;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (replay && inView) {
          inView = false;
          cancelAnimationFrame(frame);
          setCount(null);
        }
        return;
      }
      if (inView) return;
      inView = true;
      if (!replay) observer.disconnect();
      setCount(from);
      const start = performance.now();
      const tick = (now: number) => {
        if (reduced.matches) { setCount(null); return; }
        const progress = Math.min(1, (now - start) / (replay ? 1500 : 1050));
        if (progress >= 1) { setCount(null); return; }
        setCount(from + (value - from) * (1 - Math.pow(1 - progress, 3)));
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, from, replay]);

  const digits = String(value).split("");
  return <p ref={ref} className="rolling-counter" style={style}>
    <span className="sr-only">{value}{suffix}</span>
    <span aria-hidden="true" className="counter-line">
      {digits.map((digit, index) => {
        const power = 10 ** (digits.length - index - 1);
        const current = count === null ? Number(digit) : count / power;
        const whole = Math.floor(current);
        const fraction = power === 1 ? current - whole : Math.max(0, (current - whole - .9) * 10);
        const offset = whole % 10 + fraction;
        return <span className="counter-window" key={index}>
          <span className="counter-track" style={{ transform: `translateY(-${offset * 1.3333}em)` }}>
            {Array.from({ length: 11 }, (_, n) => <span key={n}>{n % 10}</span>)}
          </span>
        </span>;
      })}{suffix}
    </span>
  </p>;
}
