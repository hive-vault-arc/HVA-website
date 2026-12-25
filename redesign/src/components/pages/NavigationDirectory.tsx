import Link from "next/link";
import { expertise, industries } from "@/site/navigation";
import { localizedDirectoryDetail } from "@/site/directory-translations";
import { localHref, navCopy, type Locale } from "@/site/navigation-content";
import { cases } from "@/site/navigation-content";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { ExpertiseDirectory } from "./ExpertisePages";

const industryImages = ["nav-industries", "hva-capability-tech-products", "hva-capability-tech-systems", "hva-capability-tech-data", "hva-capability-tech-systems", "hva-capability-tech-products", "hva-capability-tech-presence", "hva-capability-tech-support", "hva-capability-tech-automation", "hva-capability-tech-data"];
const labels = {
  en: { expertise: "Our expertise", industries: "Our industries", expertiseIntro: "Explore the technology services we use to move businesses forward.", industriesIntro: "Explore how our work adapts to the needs of different sectors.", explore: "Explore", work: "What we work on", example: "Related project", contact: "Discuss your project" },
  fr: { expertise: "Notre expertise", industries: "Nos secteurs", expertiseIntro: "Découvrez les services technologiques adaptés à votre entreprise.", industriesIntro: "Découvrez notre approche pour différents secteurs.", explore: "Découvrir", work: "Nos interventions", example: "Projet associé", contact: "Parler de votre projet" },
  ar: { expertise: "خبراتنا", industries: "قطاعاتنا", expertiseIntro: "اكتشف خدماتنا التقنية لدعم أعمالك.", industriesIntro: "اكتشف كيف نلائم عملنا مع احتياجات القطاعات المختلفة.", explore: "اكتشف", work: "مجالات العمل", example: "مشروع ذو صلة", contact: "ناقش مشروعك" },
};

export function NavigationDirectory({ kind, locale = "en" }: { kind: "expertise" | "industries"; locale?: Locale }) {
  if (kind === "expertise") return <SiteFrame scope="hva-editorial-page" mainClass=""><ExpertiseDirectory locale={locale} /></SiteFrame>;
  const service = false;
  const items = service ? expertise : industries;
  const t = labels[locale];
  const names = navCopy(locale)[kind];
  const href = (path: string) => localHref(path, locale);
  return <SiteFrame scope="hva-editorial-page" mainClass="">
    <div className="hva-editorial hva-directory-editorial" dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
      <header className="hva-editorial__head hva-editorial__wrap">
        <h1>{t[kind]}</h1><p className="hva-editorial__lead">{service ? t.expertiseIntro : t.industriesIntro}</p>
      </header>
      <div className="hva-editorial__wrap">
        <nav className="hva-editorial__index" aria-label={t.explore}>{items.map((item, i) =>
          <a key={item.id} href={"#" + item.id}>{names[i]} <span aria-hidden="true">↓</span></a>)}</nav>
        {items.map((item, i) => {
          const detail = localizedDirectoryDetail(item.id, locale);
          const image = industryImages[i];
          const example = cases.find(c => c.slug === detail?.example);
          return <section className="hva-editorial__feature" id={item.id} key={item.id} data-reveal="">
            <div className="hva-editorial__feature-image"><img src={"/media/" + image + ".webp"} alt="" loading="lazy" /></div>
            <div className="hva-editorial__feature-copy">
              <p className="hva-editorial__eyebrow">{String(i + 1).padStart(2, "0")} / {t[kind]}</p>
              <h2>{names[i]}</h2>
              <p>{detail.intro}</p>
              <Link className="hva-editorial__link" href={href("/" + kind + "/" + item.id)}>{t.explore} ↗</Link>
              <h3>{t.work}</h3>
              <ul className="hva-editorial__list">{detail.work.map(w => <li key={w}>{w}</li>)}</ul>
              {example && <Link className="hva-editorial__link" href={href("/case-studies/" + example.slug)}>{t.example} · {example.title} ↗</Link>}
              <Link className="hva-editorial__link" href={href("/contact")}>{t.contact} ↗</Link>
            </div>
          </section>;
        })}
      </div>
    </div>
  </SiteFrame>;
}
