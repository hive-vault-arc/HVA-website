"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { getNavGroups, languageDestination, languages, localHref, navCopy, splitLocale, type Locale } from "@/site/navigation-content";
import { MegaMenu } from "./MegaMenu";
import { NavbarMenu } from "./NavbarMenu";

function LanguageFlag({ code }: { code: Locale }) {
  return <svg className="hva-language__flag" viewBox="0 0 24 24" aria-hidden="true">
    {code === "fr" ? <><path fill="#21468b" d="M0 0h8v24H0z"/><path fill="#fff" d="M8 0h8v24H8z"/><path fill="#ed2939" d="M16 0h8v24h-8z"/></>
      : code === "ar" ? <><path fill="#c1272d" d="M0 0h24v24H0z"/><path d="m12 5 4.1 12.6L5.4 9.8h13.2L7.9 17.6z" fill="none" stroke="#006233" strokeWidth="1.5" strokeLinejoin="round"/></>
      : <><path fill="#21468b" d="M0 0h24v24H0z"/><path stroke="#fff" strokeWidth="5" d="m0 0 24 24M24 0 0 24"/><path stroke="#c8102e" strokeWidth="2" d="m0 0 24 24M24 0 0 24"/><path stroke="#fff" strokeWidth="8" d="M12 0v24M0 12h24"/><path stroke="#c8102e" strokeWidth="4" d="M12 0v24M0 12h24"/></>}
  </svg>;
}

export function SiteNavbar() {
  const pathname = usePathname();
  const { locale } = splitLocale(pathname);
  const groups = getNavGroups(locale);
  const c = navCopy(locale);
  const [active, setActive] = useState<string | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const languageTrigger = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const pinned = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  const close = () => { cancelClose(); pinned.current = null; setActive(null); setLanguageOpen(false); setMenuOpen(false); };
  useEffect(() => { close(); }, [pathname]);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (active) { close(); triggers.current[active]?.focus(); }
      else if (languageOpen) { close(); languageTrigger.current?.focus(); }
      else if (menuOpen) { close(); menuTrigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [active, languageOpen, menuOpen]);
  const hover = (id: string, pointerType: string) => {
    if (pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (min-width: 1161px)").matches) return;
    cancelClose();
    if (pinned.current !== id) pinned.current = null;
    setActive(id); setLanguageOpen(false); setMenuOpen(false);
  };
  const leave = (pointerType: string) => {
    if (pointerType !== "mouse" || pinned.current) return;
    cancelClose(); timer.current = setTimeout(() => setActive(null), 250);
  };
  return <header ref={header} data-origin-name="Navbar" className="site-navbar hva-navbar" data-panel-open={Boolean(active || menuOpen || languageOpen)}
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close(); }}
    onPointerLeave={event => leave(event.pointerType)}>
    <div className="site-navbar__bar">
      <Link className="site-navbar__brand" href={localHref("/", locale)} aria-label="Hive Vault Arc home" onClick={close}>
        <img src="/media/hva-horizontal.svg" alt="" width="1928" height="108" />
      </Link>
      <nav className="site-navbar__links hva-navbar__links" aria-label="Main navigation" dir={locale === "ar" ? "rtl" : "ltr"}>
        {groups.map(item => <Fragment key={item.id}>{item.kind === "cases" && <Link className="hva-navbar__project-link"
          href={localHref(item.href, locale)} onPointerEnter={event => hover(item.id, event.pointerType)} onClick={close}>{item.label}</Link>}
        <button type="button" ref={el => { triggers.current[item.id] = el; }}
          className={item.kind === "cases" ? "hva-navbar__project-toggle" : undefined}
          aria-label={item.kind === "cases" ? `${item.label} menu` : undefined}
          aria-expanded={active === item.id} aria-controls={`hva-mega-${item.id}`}
          onFocus={() => { if (active && active !== item.id) { cancelClose(); pinned.current = null; setActive(null); } }}
          onPointerEnter={event => hover(item.id, event.pointerType)}
          onClick={() => {
            cancelClose();
            if (pinned.current === item.id) { close(); return; }
            pinned.current = item.id; setActive(item.id); setLanguageOpen(false); setMenuOpen(false);
          }}>
          {item.kind !== "cases" && item.label}<span className="hva-navbar__chevron" aria-hidden="true" />
        </button>
          <MegaMenu group={item} locale={locale} close={close} open={active === item.id} />
        </Fragment>)}
        <Link href={localHref("/contact", locale)} onPointerEnter={event => { if (event.pointerType === "mouse") close(); }} onClick={close}>{c.contact}</Link>
      </nav>
      <div className="hva-navbar__actions">
        <div className="hva-language" onPointerEnter={event => { if (event.pointerType === "mouse") { cancelClose(); pinned.current = null; setActive(null); } }}>
          <button ref={languageTrigger} type="button" className="hva-language__trigger" aria-label={c.language}
            aria-expanded={languageOpen} aria-controls="hva-language-options" onClick={() => { close(); setLanguageOpen(!languageOpen); }}>
            <LanguageFlag code={locale} /> <span>{locale.toUpperCase()}</span><span className="hva-navbar__chevron" aria-hidden="true"/>
          </button>
          <div id="hva-language-options" className="hva-language__options" data-open={languageOpen} inert={!languageOpen} aria-hidden={!languageOpen} aria-label={c.language}>
            {languages.map(lang => <Link key={lang.code} href={languageDestination(splitLocale(pathname).path, lang.code)} hrefLang={lang.code}
              lang={lang.code} aria-current={locale === lang.code ? "true" : undefined} onClick={close}><LanguageFlag code={lang.code} />{lang.name}</Link>)}
          </div>
        </div>
        <button ref={menuTrigger} className="site-navbar__menu" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"}
          onPointerEnter={event => { if (event.pointerType === "mouse") { cancelClose(); pinned.current = null; setActive(null); } }}
          aria-expanded={menuOpen} aria-controls="site-navbar-menu" onClick={() => { close(); setMenuOpen(!menuOpen); }}>
          {c.menu} <span className="site-navbar__dots" aria-hidden="true"/>
        </button>
      </div>
    </div>
    <NavbarMenu close={close} locale={locale} open={menuOpen} />
  </header>;
}
