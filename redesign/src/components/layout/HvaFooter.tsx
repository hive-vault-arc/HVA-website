"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { FooterBrandLetters } from "./FooterBrandLetters";
import { localHref, navCopy, siteNavigation, splitLocale, type Locale } from "@/site/navigation-content";

const footerCopy = {
  en: { available: "Available for projects", notes: "Notes from the studio", updates: "Updates on our work and ideas.", email: "Email for studio notes", subscribe: "Subscribe to studio notes", thanks: "Thank you for subscribing.", error: "Subscription is unavailable right now. Please email contact@hivevaultarc.com.", terms: "Terms of Service", privacy: "Privacy Policy", location: "Tangier, Morocco" },
  fr: { available: "Disponible pour des projets", notes: "Notes du studio", updates: "Actualités de nos projets et idées.", email: "E-mail pour les notes du studio", subscribe: "S’abonner aux notes", thanks: "Merci pour votre inscription.", error: "Inscription indisponible. Écrivez à contact@hivevaultarc.com.", terms: "Conditions d’utilisation", privacy: "Confidentialité", location: "Tanger, Maroc" },
  ar: { available: "متاح للمشاريع", notes: "ملاحظات الاستوديو", updates: "آخر أخبار أعمالنا وأفكارنا.", email: "البريد الإلكتروني للملاحظات", subscribe: "الاشتراك في الملاحظات", thanks: "شكراً لاشتراكك.", error: "الاشتراك غير متاح الآن. راسل contact@hivevaultarc.com.", terms: "شروط الاستخدام", privacy: "الخصوصية", location: "طنجة، المغرب" },
};

function Newsletter({ locale }: { locale: Locale }) {
  const c = footerCopy[locale];
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") || "");
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/submit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "newsletter", email })
      });
      if (!response.ok) throw new Error("Unavailable");
      setStatus(c.thanks);
      form.reset();
    } catch {
      setStatus(c.error);
    } finally { setSending(false); }
  }
  return (
    <form className="hva-footer__form" onSubmit={submit}>
      <div className="hva-footer__field">
        <input type="email" name="email" aria-label={c.email} placeholder="you@company.com" required maxLength={254}
          onPointerDown={event => { event.currentTarget.dataset.pointerFocus = "true"; }}
          onKeyDown={event => { delete event.currentTarget.dataset.pointerFocus; }}
          onBlur={event => { delete event.currentTarget.dataset.pointerFocus; }} />
        <button type="submit" disabled={sending} aria-label={c.subscribe}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <span className="hva-footer__status" role="status">{status}</span>
    </form>
  );
}

export function HvaFooter({ locale: suppliedLocale }: { locale?: Locale }) {
  const pathname = usePathname();
  const locale = suppliedLocale ?? splitLocale(pathname).locale;
  const c = footerCopy[locale];
  const nav = navCopy(locale);
  const { primary, secondary } = siteNavigation(locale);
  const footerLinks = [{ label: nav.home, href: "/" }, ...primary, ...secondary];
  return (
    <footer className="hva-footer" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="hva-footer__columns">
        <div className="hva-footer__contact">
          <div className="hva-footer__availability"><span /> {c.available}</div>
          <div className="hva-footer__details">
            <a href="tel:+212688270772" className="hva-footer__phone">+212 688 270 772</a>
            <a href="mailto:contact@hivevaultarc.com" className="hva-footer__email">contact@hivevaultarc.com</a>
          </div>
          <div className="hva-footer__location">{c.location} <span aria-hidden="true">·</span> <LocalTime locale={locale} /></div>
          <div className="hva-footer__socials" aria-label="Social links">
            <a href="https://www.facebook.com/hivevaultarc" aria-label="Hive Vault Arc on Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 1.75 19.85v-7h2.34l.45-2.85h-2.79v-1.85c0-.78.38-1.62 1.62-1.62h1.3V6.18s-1.18-.2-2.3-.2c-2.35 0-3.9 1.42-3.9 4.02v2H8v2.85h2.47v7A10 10 0 0 0 12 2Z"/></svg></a>
            <a href="https://x.com/Hivevaultarc" aria-label="Hive Vault Arc on X"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h4.5L20 20h-4.5L4 4Zm16 0L4 20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg></a>
            <a href="https://www.instagram.com/hivevaultarc/" aria-label="Hive Vault Arc on Instagram"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg></a>
          </div>
        </div>
        <div className="hva-footer__right">
          <div className="hva-footer__menu-label">{nav.menu} · {new Date().getFullYear()}</div>
          <nav aria-label="Footer navigation" className="hva-footer__nav">
            {footerLinks.map(({ label, href }) => <Link key={href} href={localHref(href, locale)}>{label}</Link>)}
          </nav>
          <div className="hva-footer__newsletter">
            <div>{c.notes}</div>
            <p>{c.updates}</p>
            <Newsletter locale={locale} />
          </div>
          <div className="hva-footer__legal">
            <span>© {new Date().getFullYear()} H.V.A</span>
            <Link href={localHref("/legal/terms-of-service", locale)}>{c.terms}</Link>
            <Link href={localHref("/legal/privacy-policy", locale)}>{c.privacy}</Link>
          </div>
          <div className="hva-footer__credit">Hive Vault Arc</div>
        </div>
      </div>
      <div className="hva-footer__mark" aria-hidden="true">
        <svg viewBox="-18 0 1200 220" focusable="false">
          <defs>
            <g id="hva-footer-lettering" className="hva-footer__outline">
              <FooterBrandLetters />
              <g className="hva-footer__registered" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="1101" cy="48" r="22" />
                <path d="M1094 59V37h9c5 0 8 3 8 7s-3 7-8 7h-9m9 0 9 8" />
              </g>
            </g>
            <linearGradient id="hva-footer-ink" gradientUnits="userSpaceOnUse" x1="-450" x2="0" y1="0" y2="180">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".28" stopColor="#fff" />
              <stop offset=".43" stopColor="#fff6b0" />
              <stop offset=".5" stopColor="#ffdf00" />
              <stop offset=".58" stopColor="#ffc400" />
              <stop offset=".68" stopColor="#fff7bf" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
          </defs>
          <use href="#hva-footer-lettering" className="hva-footer__edge" />
          <use href="#hva-footer-lettering" className="hva-footer__shine" />
        </svg>
      </div>
    </footer>
  );
}

function LocalTime({ locale }: { locale: Locale }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat(locale, {
      timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit", hour12: true
    }).format(new Date()));
    update();
    const interval = window.setInterval(update, 15000);
    return () => window.clearInterval(interval);
  }, [locale]);
  return <span>{time || "Morocco local time"}</span>;
}

