"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { localHref, navCopy, type Locale, type NavGroup } from "@/site/navigation-content";

const projectLogos: Record<string, string> = {
  "/case-studies/immoworld": "immoworld-icon-color.png",
  "/case-studies/alwissam": "alwissam-arabic-icon-color.png",
  "/case-studies/premium-advice": "premium-advice-a-icon-color.png",
  "/case-studies/tarik-rami": "tarik-rami-r-icon-color.png",
};
const projectPreviews: Record<string, string> = {
  "/case-studies/immoworld": "/media/partners/immoworld-workspace.webp",
  "/case-studies/premium-advice": "/media/partners/premium-academy.webp",
  "/case-studies/tarik-rami": "/media/partners/tarik-workspace.webp",
};
const accents = ["navy", "gold", "slate"];
const serviceGroups = [[0, 1, 5], [3, 4], [2, 6, 7, 8]];
const groupNames = {
  en: ["Strategy & platforms", "AI & data", "Infrastructure & support"],
  fr: ["Stratégie et plateformes", "IA et données", "Infrastructure et support"],
  ar: ["الاستراتيجية والمنصات", "الذكاء والبيانات", "البنية والدعم"],
};

function IndustryDiagram({ variant }: { variant: number }) {
  const symbols = [
    <><path d="M25 58V29l25-15 25 15v29M36 58V37h28v21M44 58V44h12v14" /></>,
    <><path d="M18 29 50 15l32 14-32 14zM29 35v16q21 15 42 0V35M79 30v22" /></>,
    <><rect x="20" y="24" width="60" height="35" rx="5"/><path d="M37 24v-8h26v8M20 38h60M44 38v6h12v-6" /></>,
    <><rect x="23" y="16" width="54" height="45" rx="7"/><path d="M44 24h12v10h10v12H56v10H44V46H34V34h10z" /></>,
    <><path d="m17 29 33-15 33 15zM22 58h56M28 34v18m15-18v18m14-18v18m15-18v18" /></>,
    <><path d="m18 28 32-14 32 14zM23 57h54M30 33v19m13-19v19m14-19v19m13-19v19" /></>,
    <><path d="M24 30h52l-5 29H29zM38 30V21q12-13 24 0v9" /></>,
    <><path d="m55 14-26 27h19l-4 20 28-32H53z" /></>,
    <><path d="M16 26h40v27H16zM56 33h13l13 13v7H56M24 57h1m44 0h1"/><circle cx="29" cy="54" r="5"/><circle cx="68" cy="54" r="5"/></>,
    <><path d="m21 30 15-14h28l15 14-29 30zM21 30h58M36 16l-5 14 19 30 19-30-5-14" /></>,
  ];
  return <svg className="hva-nav-industry-diagram" viewBox="0 0 140 105" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="industry-surface" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="white" /><stop offset="1" stopColor="currentColor" stopOpacity=".42" />
      </linearGradient>
    </defs>
    <path d="m11 76 57-22 60 22-58 25z" fill="currentColor" opacity=".13" />
    <path d="m11 70 58 23 59-23v7L70 101 11 77z" fill="currentColor" opacity=".35" />
    <path d="m11 70 58-23 59 23-58 23z" fill="url(#industry-surface)" stroke="currentColor" strokeOpacity=".45" />
    <g transform="translate(18 1) scale(1.04)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="url(#industry-surface)">{symbols[variant % symbols.length]}</g>
  </svg>;
}

export function MegaMenu({ group, locale, close, open }: { group: NavGroup; locale: Locale; close: () => void; open: boolean }) {
  const [selected, setSelected] = useState(0);
  const c = navCopy(locale);
  const current = group.links[selected] ?? group.links[0];
  const href = (path: string) => localHref(path, locale);
  const all = <Link className="hva-nav-all" href={href(group.href)} onClick={close}>{c.all} · {group.label} <ArrowUpRight /></Link>;
  const heading = <div className="hva-nav-heading"><h2>{group.label}</h2><p>{group.intro}</p>{all}</div>;
  const feature = (item = current) => <Link className="hva-nav-feature" href={href(item.href)} onClick={close}>
    <img src={item.image ?? group.image} alt="" />
    <span>{item.category && <em className="hva-nav-category">{item.category}</em>}<strong>{item.label}</strong><small>{item.description ?? group.intro}</small></span>
    <ArrowUpRight />
  </Link>;
  return <div className="hva-mega" id={`hva-mega-${group.id}`} data-open={open} inert={!open} aria-hidden={!open} dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className={`hva-nav-content hva-nav-content--${group.kind}`}>
      {group.kind === "expertise" ? <>
        {heading}
        <div className="hva-nav-service-groups">
          {serviceGroups.map((indices, i) => <div className="hva-nav-service-group" key={i}>
            <h3>{groupNames[locale][i]}</h3>
            <ul>
              {indices.map(index => {
                const item = group.links[index];
                return <li key={item.href}>
                  <Link href={href(item.href)} onClick={close}>{item.label}<ArrowUpRight /></Link>
                </li>;
              })}
            </ul>
          </div>)}
        </div>
      </> : group.kind === "industries" ? <>
        <div className="hva-nav-industry-list">{group.links.map((item, i) => <Link key={item.href} href={href(item.href)}
          data-selected={selected === i} onPointerEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={close}>
          {item.label}<ArrowUpRight /></Link>)}</div>
        <div className={`hva-nav-industry-preview hva-nav-tone--${accents[selected % accents.length]}`}>
          <div>
            <strong>{current.label}</strong>
            <p>{current.description ?? group.intro}</p>
            {all}
          </div>
          <IndustryDiagram variant={selected} />
        </div>
      </> : group.kind === "cases" ? <>
        {heading}
        <div className="hva-nav-projects">{group.links.map(item => <Link key={item.href} className="hva-nav-project-card" href={href(item.href)} onClick={close}>
          <img className="hva-nav-project-cover" src={projectPreviews[item.href] ?? item.image ?? group.image} alt="" />
          <span className="hva-nav-project-meta">
            {projectLogos[item.href] && <img src={`/media/partners/${projectLogos[item.href]}`} alt="" />}
            <span><strong>{item.label}</strong><small>{item.description}</small></span>
            <ArrowUpRight />
          </span>
        </Link>)}</div>
      </> : group.kind === "insights" ? <>
        {heading}
        <div className="hva-nav-insight-feature">{feature(group.links[0])}</div>
        <div className="hva-nav-insight-list">{group.links.slice(1).map(item => <Link key={item.href} href={href(item.href)} onClick={close}>
          {item.category && <em className="hva-nav-category">{item.category}</em>}
          <strong>{item.label}</strong><ArrowUpRight /></Link>)}</div>
      </> : <>
        {heading}
        <ul className="hva-nav-about-links">
          {group.links.map(item => <li key={item.href}>
            <Link href={href(item.href)} onClick={close}>
              <span><strong>{item.label}</strong><small>{item.description}</small></span>
              <ArrowUpRight />
            </Link>
          </li>)}
        </ul>
        <div className="hva-nav-about-people" aria-hidden="true">
          {["khalid", "ali", "oubaye"].map(name => <img key={name} src={`/media/hva-founder-${name}.webp`} alt="" />)}
        </div>
      </>}
    </div>
  </div>;
}
