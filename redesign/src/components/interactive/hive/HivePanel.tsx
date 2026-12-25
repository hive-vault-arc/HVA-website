import Link from "next/link";
import type { FormEvent, RefObject } from "react";
import type { Locale } from "@/site/navigation-content";
import { HiveMascot } from "../HiveMascot";
import { chatCaption, copy, messageLabel, prompts, suggestions, welcome, type Message } from "./copy";

type Props = {
  locale: Locale;
  open: boolean;
  input: string;
  messages: Message[];
  busy: boolean;
  notice: string;
  links: { label: string; href: string }[];
  field: RefObject<HTMLTextAreaElement | null>;
  log: RefObject<HTMLDivElement | null>;
  close: () => void;
  dismiss: () => void;
  changeInput: (input: string) => void;
  submit: (event?: FormEvent, prompt?: string) => Promise<void>;
};

export function HivePanel({ locale, open, input, messages, busy, notice, links, field, log, close, dismiss, changeInput, submit }: Props) {
  const c = copy[locale];
  return (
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
        {!!links.length && <div className="hive-panel__links">{links.map(l => <Link key={l.href} href={l.href} onClick={dismiss}>{l.label}</Link>)}</div>}
      </div>
      <form className="hive-panel__form" onSubmit={submit}>
        <label className="hive-panel__input-label" htmlFor="hive-message">{messageLabel[locale]}</label>
        <textarea id="hive-message" ref={field} rows={2} value={input} onChange={e => changeInput(e.target.value)} maxLength={1000} placeholder={c.placeholder}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              if (!busy) void submit();
            }
          }} />
        <button type="submit" disabled={busy || !input.trim()} aria-label={c.send}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 11 16-7-6 16-3-6-7-3Zm7 3 9-10" /></svg></button>
      </form>
    </section>
  );
}
