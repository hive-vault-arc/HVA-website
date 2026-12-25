"use client";

import Link from "next/link";
import { ProjectMenuCards } from "./navigation/ProjectMenuCards";
import { IndustryDiagram } from "./navigation/IndustryDiagram";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { localHref, navCopy, type Locale, type NavGroup } from "@/site/navigation-content";

const accents = ["navy", "gold", "slate"];
const serviceGroups = [[0, 1, 5], [3, 4], [2, 6, 7, 8]];
const groupNames = {
  en: ["Strategy & platforms", "AI & data", "Infrastructure & support"],
  fr: ["Stratégie et plateformes", "IA et données", "Infrastructure et support"],
  ar: ["الاستراتيجية والمنصات", "الذكاء والبيانات", "البنية والدعم"],
};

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
        <ProjectMenuCards group={group} locale={locale} close={close} />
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
