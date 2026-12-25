"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function TestimonialRail({ labels, descriptions, children, label = "Clients", autoPlay = true, interval = 7000, pauseOnHover = true, showAll = false, crossfade = false }: {
  labels: string[]; descriptions?: string[]; children: ReactNode; label?: string; autoPlay?: boolean; interval?: number; pauseOnHover?: boolean; showAll?: boolean; crossfade?: boolean;
}) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!autoPlay || !visible || paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), interval);
    return () => window.clearTimeout(timer);
  }, [active, paused, visible, slides.length, autoPlay, interval]);
  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => setPrevious(null), 700);
    return () => window.clearTimeout(timer);
  }, [previous, active]);
  function select(index: number, focus = false) {
    const next = (index + slides.length) % slides.length;
    if (crossfade && next !== active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPrevious(active);
    else setPrevious(null);
    setActive(next);
    if (focus) requestAnimationFrame(() => tabs.current[next]?.focus());
  }
  return <div ref={root} className={`local-testimonial-rail${crossfade ? " local-testimonial-rail--crossfade" : ""}`} onMouseEnter={() => { if (pauseOnHover) setPaused(true); }}
    onMouseLeave={() => { if (pauseOnHover) setPaused(false); }} onFocus={e => { if (pauseOnHover || e.target.matches(":focus-visible")) setPaused(true); }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
    {crossfade && previous !== null && <div className="local-testimonial-previous" aria-hidden="true" inert>{slides[previous]}</div>}
    <div className="local-testimonial-slide" key={active}>{slides[active]}</div>
    <div className="trl-index">
      <div className="trl-index-h"><span className="trl-label">{label}</span>
        <span className="trl-count"><span className="trl-count-i">{String(active + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}</span>
      </div>
      <div className="trl-ixw"><div className="trl-ixl" role="tablist" aria-label={label}>
        {labels.map((label, index) => {
          const rank = (index - active + slides.length) % slides.length;
          return <button key={index} ref={el => { tabs.current[index] = el; }} type="button" role="tab"
            aria-selected={index === active} tabIndex={index === active ? 0 : -1} hidden={!showAll && rank >= 3}
            className={index === active ? "trl-ix trl-on" : "trl-ix"} style={{ order: showAll ? index : rank }}
            onClick={() => select(index)} onKeyDown={e => {
              if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(e.key)) {
                e.preventDefault();
                select(e.key === "Home" ? 0 : e.key === "End" ? slides.length - 1 : active + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1), true);
              }
            }}>
            <span className="trl-ix-n">{String(index + 1).padStart(2, "0")}</span>
            <span className="trl-ix-t"><span className="trl-ix-c">{label}</span>
              {descriptions && <span className="trl-ix-w">{descriptions[index]}</span>}
            </span>
            <span className="trl-ix-b" aria-hidden="true">
              <i key={index === active ? `${active}-${visible}-${paused}` : "idle"}
                className={index === active && autoPlay && visible && !paused ? "trl-progress" : undefined}
                style={index === active && autoPlay ? { animationDuration: `${interval}ms` } : undefined} />
            </span>
          </button>;
        })}
      </div></div>
    </div>
  </div>;
}
