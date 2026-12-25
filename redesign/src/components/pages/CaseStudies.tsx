import Link from "next/link";
import { cases, localHref, navCopy, type Locale } from "@/site/navigation-content";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { HvaFooter } from "@/components/layout/HvaFooter";
import { SvgDefinitions } from "@/components/layout/SvgDefinitions";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { ProjectDetail } from "./ProjectDetail";

const titles = { en: "Case Studies", fr: "Études de cas", ar: "دراسات الحالة" };
const types = {
  en: ["Real estate CRM", "Business website", "Learning platform", "Property CRM"],
  fr: ["CRM immobilier", "Site web d’entreprise", "Plateforme de formation", "CRM immobilier"],
  ar: ["نظام إدارة علاقات العملاء العقارية", "موقع للشركة", "منصة تعليمية", "نظام إدارة العقارات"],
};

export function CaseStudies({ slug, locale = "en" }: { slug?: string; locale?: Locale }) {
  const item = cases.find(entry => entry.slug === slug);
  if (slug && !item) return null;
  if (item) return <SiteFrame scope="hva-editorial-page" mainClass="">
    <ProjectDetail slug={item.slug} locale={locale} />
  </SiteFrame>;
  return <div id="main"><main className="hva-directory hva-case-page" dir={locale === "ar" ? "rtl" : "ltr"}>
    <>
      <header><h1>{titles[locale]}</h1><p>{navCopy(locale).intros[3]}</p></header>
      <div className="hva-case-page__grid">{cases.map((entry, i) => <Link key={entry.slug} href={localHref(`/case-studies/${entry.slug}`, locale)}>
        <img src={entry.image} alt="" /><h2>{entry.title}</h2><p>{types[locale][i]}</p>
      </Link>)}</div>
    </>
  </main><ClosingCall /><HvaFooter /><SvgDefinitions /></div>;
}
