"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { followPointer, HiveMascot } from "./HiveMascot";
import { hiveLinks } from "@/site/hive-assistant";
import { splitLocale } from "@/site/navigation-content";

const copy = {
  en: { ask: "Ask Hive", intro: "Ask about H.V.A services, projects or working with us.", placeholder: "Type your question…", send: "Send", close: "Close Ask Hive", top: "Back to top", unavailable: "Live AI is unavailable. Here are some useful links.", error: "I couldn’t get a reply. Please try again.", you: "You", quick: "Quick links", thinking: "Thinking…" },
  fr: { ask: "Ask Hive", intro: "Posez une question sur les services ou projets H.V.A.", placeholder: "Votre question…", send: "Envoyer", close: "Fermer Ask Hive", top: "Retour en haut", unavailable: "L’IA en direct est indisponible. Voici des liens utiles.", error: "La réponse est indisponible. Réessayez.", you: "Vous", quick: "Liens utiles", thinking: "Réflexion…" },
  ar: { ask: "اسأل Hive", intro: "اسأل عن خدمات ومشاريع H.V.A أو العمل معنا.", placeholder: "اكتب سؤالك…", send: "إرسال", close: "إغلاق المساعد", top: "العودة إلى الأعلى", unavailable: "المساعد المباشر غير متاح. إليك روابط مفيدة.", error: "تعذر الحصول على رد. حاول مجددًا.", you: "أنت", quick: "روابط سريعة", thinking: "جارٍ التفكير…" },
};
type Message = { role: "user" | "assistant"; content: string };
const prompts = {
  en: ["Explore your services", "Show me your projects", "How can we work together?"],
  fr: ["Découvrir vos services", "Voir vos projets", "Comment travailler ensemble ?"],
  ar: ["استكشف خدماتكم", "أرني مشاريعكم", "كيف نعمل معًا؟"],
};
const chatCaption = { en: "H.V.A website assistant", fr: "Assistant du site H.V.A", ar: "مساعد موقع H.V.A" };
const welcome = { en: "Hello. How can I help?", fr: "Bonjour. Comment puis-je vous aider ?", ar: "مرحبًا، كيف يمكنني مساعدتك؟" };
const suggestions = { en: "Choose a starting point", fr: "Choisissez un point de départ", ar: "اختر نقطة بداية" };
const messageLabel = { en: "Message Ask Hive", fr: "Message à Ask Hive", ar: "رسالة إلى Hive" };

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
      <section id="hive-chat-panel" className="hive-panel" data-open={open} inert={!open} aria-hidden={!open} role="dialog" aria-modal="false" aria-labelledby="hive-chat-title" aria-describedby="hive-chat-caption">
        <header className="hive-panel__header">
          <span className="hive-panel__icon"><HiveMascot /></span>
          <div className="hive-panel__heading"><h2 id="hive-chat-title">{c.ask}</h2><p id="hive-chat-caption">{chatCaption[locale]}</p></div>
          <button type="button" className="hive-icon-button" onClick={close} aria-label={c.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>
        <div className="hive-panel__log" ref={log} role="log" aria-live="polite">
          {!messages.length && <div className="hive-welcome">
            <p>{welcome[locale]}</p><span>{suggestions[locale]}</span>
            <div className="hive-prompts">{prompts[locale].map(prompt => <button type="button" key={prompt} onClick={() => submit(undefined, prompt)}>{prompt}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" /></svg></button>)}</div>
          </div>}
          {messages.map((m, i) => <div key={i} className={`hive-message-row hive-message-row--${m.role}`}>
            {m.role === "assistant" && <span className="hive-message-orb"><HiveMascot /></span>}
            <p className={`hive-message hive-message--${m.role}`}><span className="hive-sr-only">{m.role === "user" ? c.you : c.ask}: </span>{m.content}</p>
          </div>)}
          {busy && <div className="hive-thinking" role="status"><span className="hive-message-orb"><HiveMascot /></span><span>{c.thinking}</span></div>}
          {notice && <p>{notice}</p>}
          {!!links.length && <div className="hive-panel__links">{links.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}</div>}
        </div>
        <form className="hive-panel__form" onSubmit={submit}>
          <label className="hive-panel__input-label" htmlFor="hive-message">{messageLabel[locale]}</label>
          <textarea id="hive-message" ref={field} rows={2} value={input} onChange={e => setInput(e.target.value)} maxLength={1000} placeholder={c.placeholder}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (!busy) void submit();
              }
            }} />
          <button type="submit" disabled={busy || !input.trim()} aria-label={c.send}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 11 16-7-6 16-3-6-7-3Zm7 3 9-10" /></svg></button>
        </form>
      </section>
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
