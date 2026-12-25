"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { followPointer, HiveMascot } from "./HiveMascot";
import { hiveLinks } from "@/site/hive-assistant";
import { splitLocale } from "@/site/navigation-content";

import { HivePanel } from "./hive/HivePanel";
import { copy, type Message } from "./hive/copy";

export function HiveControls() {
  const pathname = usePathname();
  const { locale } = splitLocale(pathname);
  const c = copy[locale];
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [links, setLinks] = useState<{ label: string; href: string }[]>([]);
  const sentinel = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);

  function mascotPose() {
    if (!open) return "rest";
    if (busy) return "thinking";
    if (notice) return "unavailable";
    return messages.at(-1)?.role === "assistant" ? "reply" : "open";
  }

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowTop(entry.boundingClientRect.top <= 0));
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => () => pending.current?.abort(), []);

  useEffect(() => {
    if (open) field.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy, notice]);
  const close = () => { setOpen(false); launcher.current?.focus(); };
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); launcher.current?.focus(); } };
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !controls.current?.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  async function submit(e?: FormEvent, prompt = input) {
    e?.preventDefault();
    const question = prompt.trim();
    if (!question || busy) return;
    const next: Message[] = [...messages, { role: "user", content: question }];
    setMessages(next); setInput(""); setBusy(true); setNotice(""); setLinks([]);
    const controller = new AbortController(); pending.current = controller;
    try {
      const response = await fetch("/api/ask-hive", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: next.slice(-8).map(m => ({ ...m, content: m.content.slice(0, 1000) })) }), signal: controller.signal });
      if (!response.ok) throw new Error("Unavailable");
      const data = await response.json();
      if (controller.signal.aborted) return;
      if (data.available === false) { setNotice(c.unavailable); setLinks(hiveLinks(question, locale)); }
      else if (typeof data.answer === "string") setMessages([...next, { role: "assistant", content: data.answer }]);
      else throw new Error("Invalid reply");
    } catch { if (!controller.signal.aborted) { setNotice(c.error); setLinks(hiveLinks(question, locale)); } }
    finally { if (!controller.signal.aborted) setBusy(false); }
  }

  function toTop() {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <>
    <div ref={sentinel} className="hive-scroll-sentinel" aria-hidden="true" />
    <div ref={controls} className="hive-controls" dir={locale === "ar" ? "rtl" : "ltr"}>
      <HivePanel locale={locale} open={open} input={input} messages={messages} busy={busy} notice={notice} links={links}
        field={field} log={log} close={close} dismiss={() => setOpen(false)} changeInput={setInput} submit={submit} />
      <div className="hive-controls__actions">
        <button type="button" className="hive-top hive-icon-button" data-visible={showTop} tabIndex={showTop ? 0 : -1} aria-hidden={!showTop} onClick={toTop} aria-label={c.top} title={c.top}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
        </button>
        <button
          type="button"
          ref={launcher}
          className="hive-launcher"
          data-pose={mascotPose()}
          data-writing={open && !busy && !!input.trim()}
          aria-label={open ? c.close : c.ask}
          aria-haspopup="dialog"
          aria-controls="hive-chat-panel"
          aria-expanded={open}
          onPointerMove={open ? undefined : followPointer}
          onClick={() => open ? close() : setOpen(true)}
        >
          <HiveMascot />
        </button>
      </div>
    </div>
  </>;
}
