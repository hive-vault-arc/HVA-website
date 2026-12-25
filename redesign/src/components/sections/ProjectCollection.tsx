"use client";

import Link from "next/link";
import { useState } from "react";
import { WorkControls } from "@/components/interactive/WorkControls";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { cases, localHref, type Locale } from "@/site/navigation-content";

const copy = {
  en: { title: "The work,", second: "built for real businesses.", intro: "Explore the digital projects H.V.A has delivered with our clients.", all: "All categories", types: ["Real estate CRM", "Business website", "Learning platform", "Property CRM"], empty: "No projects match your search.", reset: "Clear filters" },
  fr: { title: "Nos projets,", second: "conçus pour les entreprises.", intro: "Découvrez les projets numériques réalisés par H.V.A avec ses clients.", all: "Toutes les catégories", types: ["CRM immobilier", "Site web d’entreprise", "Plateforme de formation", "CRM immobilier"], empty: "Aucun projet ne correspond à votre recherche.", reset: "Effacer les filtres" },
  ar: { title: "أعمالنا،", second: "مصممة للشركات.", intro: "اكتشف المشاريع الرقمية التي أنجزتها H.V.A مع عملائها.", all: "كل الفئات", types: ["نظام إدارة العملاء العقارية", "موقع للشركة", "منصة تعليمية", "إدارة العقارات"], empty: "لا توجد مشاريع مطابقة للبحث.", reset: "مسح عوامل التصفية" },
};

export function ProjectCollection({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [controlsVersion, setControlsVersion] = useState(0);
  const categories: [string, string][] = [[t.all, "All categories"], ...Array.from(new Set(t.types)).map((label): [string, string] => [label, label])];
  const visible = cases.map((item, i) => ({ ...item, label: t.types[i] })).filter(item =>
    (category === "All categories" || item.label === category) &&
    `${item.title} ${item.label} ${item.summary}`.toLowerCase().includes(query.toLowerCase()));

  return <section className="hva-projects" dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="projects-title">
    <div className="hva-projects__intro">
      <div>
        <h1 id="projects-title">{t.title}<span>{t.second}</span></h1>
        <p>{t.intro}</p>
      </div>
      <WorkControls key={controlsVersion} categories={categories} onSearch={setQuery} onCategory={setCategory} />
    </div>
    <div className="hva-projects__grid" aria-live="polite">
      {visible.map(item => <Link className="hva-projects__card" key={item.slug} href={localHref(`/case-studies/${item.slug}`, locale)}>
        <img src={item.image} alt="" />
        <span className="hva-projects__caption"><span><strong>{item.title}</strong><small>{item.label}</small></span><ArrowUpRight /></span>
      </Link>)}
      {!visible.length && <div className="hva-projects__empty"><p>{t.empty}</p><button type="button" onClick={() => { setQuery(""); setCategory("All categories"); setControlsVersion(value => value + 1); }}>{t.reset}</button></div>}
    </div>
  </section>;
}
