"use client";

import { useEffect, useId, useState } from "react";
import type { Locale } from "@/site/navigation-content";

export function StudioStatus({ locale = "en" }: { locale?: Locale }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);
  const timeZone = "Africa/Casablanca";
  const time = now ? new Intl.DateTimeFormat("en-US", { timeZone, hour: "2-digit", minute: "2-digit", hour12: true }).format(now) : "—";
  const hour = now ? Number(new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(now)) : null;
  const isOpen = hour !== null && hour >= 9 && hour < 18;
  const labels = { en: ["Checking hours", "Open now", "Closed", "Morocco"], fr: ["Horaires en cours", "Ouvert", "Fermé", "Maroc"], ar: ["جارٍ التحقق", "مفتوح الآن", "مغلق", "المغرب"] }[locale];
  return <span className="studio-status" data-open={isOpen}><i aria-hidden="true" />{hour === null ? labels[0] : isOpen ? labels[1] : labels[2]} · {time} · {labels[3]}</span>;
}

const answers: Record<string, string> = {
  "How do projects usually start?": "With a short call. We talk through what you make, what it will sit next to on the shelf, and whether we are the right fit. If we are, you get a written scope within a week.",
  "What do you need from us before we begin?": "A brief, honest answers about budget and timing, and whatever exists today: old packaging, photography, a deck. Nothing needs to be polished.",
  "How long does a brand identity take?": "Eight to twelve weeks for identity on its own, longer when packaging and photography run alongside it. We set the calendar with you before anything starts.",
  "Who will we actually be working with?": "The people who pitched. There is no handover to a junior team once the kick-off is done.",
  "How do you price work?": "Fixed fees by scope, agreed up front. Photography and print production are quoted separately once we know the quantities.",
  "Do we own the work?": "Yes. On final payment every file, every typeface licence we set up and every photograph is yours to keep.",
};

export function FaqItem({ question, answer, defaultOpen = false, template = false }: { question: string; answer?: string; defaultOpen?: boolean; template?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return <div className={template ? "local-faq local-faq--template" : "local-faq"} data-open={open ? "true" : "false"}>
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      {template ? <><span className="faq-question">{question}</span><span className="faq-dots" aria-hidden="true"><i /><i /><i /></span></> : <>{question}<span aria-hidden="true">+</span></>}
    </button>
    <div id={id} className="local-faq-content" inert={!open} aria-hidden={!open}>
      <div><p>{answer ?? answers[question]}</p></div>
    </div>
  </div>;
}

export function CollectionSearch() {
  return <label className="local-search"><span className="sr-only">Search</span>
    <input type="search" placeholder="Search" onChange={(event) =>
      window.dispatchEvent(new CustomEvent("collection-search", { detail: event.target.value }))} /></label>;
}

export function CollectionCategory({ kind = "work" }: { kind?: "work" | "journal" }) {
  const [value, setValue] = useState("All categories");
  const options = kind === "journal" ? ["All categories", "Process", "Identity", "Photography", "Thinking"] :
    ["All categories", "Brand Identity", "Packaging & Print", "Photography", "Motion & 3D"];
  return <label className="local-category"><span className="sr-only">Category</span>
    <select value={value} onChange={(event) => {
      setValue(event.target.value);
      window.dispatchEvent(new CustomEvent("collection-category", { detail: event.target.value }));
    }}>{options.map(
      (option) => <option key={option}>{option}</option>)}</select></label>;
}
