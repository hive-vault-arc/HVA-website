"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Capture", detail: "Incoming work", icon: "code" },
  { title: "Automate", detail: "Connected workflow", icon: "flash" },
  { title: "Review", detail: "Human approval", icon: "shield-tick" },
];

export function ServiceRelay() {
  const [active, setActive] = useState(1);
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("is-moving", entry.isIntersecting);
    }, { rootMargin: "100px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const positions = [151, 211, 271];
  const path = (index: number) => `M150 94 V110 Q150 120 140 120 H54 Q44 120 44 130 V${positions[index] - 8} Q44 ${positions[index]} 52 ${positions[index]} H79`;
  return (
    <div ref={element} className="service-relay" data-service-relay="">
      <div className="service-relay__brand">
        {/* The stacked H.V.A wordmark is decorative here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/services/hva-rostex-profile.png" alt="" />
      </div>
      <svg className="service-relay__wires" viewBox="0 0 300 320" preserveAspectRatio="none" aria-hidden="true">
        {positions.map((_, index) => <path key={index} d={path(index)} className={index === active ? "is-active" : ""} />)}
        <path key={active} d={path(active)} pathLength="100" className="service-relay__current" />
      </svg>
      <div className="service-relay__steps" role="group" aria-label="Explore the automation workflow">
        {steps.map((step, index) => (
          <button key={step.title} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            <span className="service-relay__icon" style={{ maskImage: `url(/media/iconsax/${step.icon}.svg)`, WebkitMaskImage: `url(/media/iconsax/${step.icon}.svg)` }} aria-hidden="true" />
            <span><strong>{step.title}</strong><small>{step.detail}</small></span>
          </button>
        ))}
      </div>
    </div>
  );
}
