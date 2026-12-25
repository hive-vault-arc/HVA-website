import Link from "next/link";
import { DotCta } from "@/components/ui/DotCta";
import { expertise } from "@/site/navigation";
import { localizedDirectoryDetail } from "@/site/directory-translations";
import { expertiseExplanations, expertiseImage, expertiseRelated } from "@/site/expertise-content";
import { localHref, navCopy, type Locale } from "@/site/navigation-content";

const copy = {
  en: {
    title: "Our expertise", intro: "Explore the services we use to build, connect and support your digital operations.",
    back: "All expertise", deliver: "What we deliver", approach: "How we work", approachIntro: "We work with your team from discovery through launch and support.",
    stages: ["Understand", "Design and build", "Launch and support"],
    stageText: ["Agree on the needs, priorities and measures of success.", "Review the solution together as we design and build in stages.", "Test, hand over and support the team as the solution goes live."],
    related: "Related expertise", contact: "Book a call", explore: "Explore service",
  },
  fr: {
    title: "Notre expertise", intro: "Découvrez les services qui permettent de créer, relier et soutenir vos opérations numériques.",
    back: "Toutes les expertises", deliver: "Nos interventions", approach: "Notre méthode", approachIntro: "Nous travaillons avec votre équipe de la découverte au lancement et au support.",
    stages: ["Comprendre", "Concevoir et développer", "Lancer et accompagner"],
    stageText: ["Définir les besoins, les priorités et les critères de réussite.", "Examiner ensemble la solution pendant sa conception et son développement.", "Tester, transmettre et accompagner l’équipe lors du lancement."],
    related: "Expertises associées", contact: "Réserver un appel", explore: "Découvrir le service",
  },
  ar: {
    title: "خبراتنا", intro: "اكتشف الخدمات التي نبني بها عملياتك الرقمية ونربطها وندعمها.",
    back: "كل الخبرات", deliver: "ما نقدمه", approach: "طريقة عملنا", approachIntro: "نعمل مع فريقك من فهم الاحتياجات إلى الإطلاق والدعم.",
    stages: ["الفهم", "التصميم والبناء", "الإطلاق والدعم"],
    stageText: ["نتفق على الاحتياجات والأولويات ومقاييس النجاح.", "نراجع الحل مع فريقك أثناء التصميم والتطوير على مراحل.", "نختبر الحل ونسلمه وندعم الفريق عند الإطلاق."],
    related: "خبرات ذات صلة", contact: "احجز مكالمة", explore: "اكتشف الخدمة",
  },
};

function PageDirection({ locale }: { locale: Locale }) {
  return locale === "ar" ? "rtl" as const : "ltr" as const;
}

export function ExpertiseDetail({ slug, locale }: { slug: string; locale: Locale }) {
  const index = expertise.findIndex(item => item.id === slug);
  if (index < 0) return null;
  const t = copy[locale];
  const detail = localizedDirectoryDetail(slug, locale);
  const descriptions = expertiseExplanations(slug, locale);
  const names = navCopy(locale).expertise;
  const href = (path: string) => localHref(path, locale);
  const related = expertiseRelated(slug).map(id => expertise.findIndex(item => item.id === id)).filter(i => i >= 0);
  return <article className="expertise-page" dir={PageDirection({ locale })} lang={locale}>
    <div className="expertise-page__wrap">
      <header className="expertise-page__hero">
        <div className="expertise-page__intro">
          <Link className="expertise-page__back" href={href("/expertise")}><span aria-hidden="true">←</span> {t.back}</Link>
          <p className="expertise-page__eyebrow">{t.title} · {String(index + 1).padStart(2, "0")}</p>
          <h1>{names[index]}</h1>
          <p className="expertise-page__lead">{detail.intro}</p>
          <DotCta href={href("/contact")}>{t.contact}</DotCta>
        </div>
        <div className="expertise-page__hero-image">
          <img src={expertiseImage(slug)} alt="" width="1400" height="933" fetchPriority="high" />
        </div>
      </header>
      <section className="expertise-page__section">
        <h2>{t.deliver}</h2>
        <div className="expertise-page__deliverables">
          {detail.work.map((work, i) => <div className="expertise-page__deliverable" key={work}>
            <span className="expertise-page__number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div><h3>{work}</h3><p>{descriptions[i]}</p></div>
          </div>)}
        </div>
      </section>
      <section className="expertise-page__section expertise-page__process">
        <div><h2>{t.approach}</h2><p className="expertise-page__lead">{t.approachIntro}</p></div>
        <div className="expertise-page__stages">{t.stages.map((stage, i) => <div key={stage}>
          <span className="expertise-page__number">0{i + 1}</span><h3>{stage}</h3><p>{t.stageText[i]}</p>
        </div>)}</div>
      </section>
      <section className="expertise-page__section">
        <h2>{t.related}</h2>
        <div className="expertise-page__cards">{related.map(i => <ExpertiseCard key={expertise[i].id} index={i} locale={locale} />)}</div>
      </section>
    </div>
  </article>;
}

function ExpertiseCard({ index, locale, directory = false }: { index: number; locale: Locale; directory?: boolean }) {
  const item = expertise[index];
  const detail = localizedDirectoryDetail(item.id, locale);
  const Heading = directory ? "h2" : "h3";
  return <Link className="expertise-page__card" id={item.id} href={localHref("/expertise/" + item.id, locale)}>
    <div className="expertise-page__card-image"><img src={expertiseImage(item.id)} alt="" width="1400" height="933" loading="lazy" /></div>
    <div className="expertise-page__card-copy">
      <Heading>{navCopy(locale).expertise[index]} <span aria-hidden="true">↗</span></Heading>
      <p>{detail.intro}</p>
    </div>
  </Link>;
}

export function ExpertiseDirectory({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <article className="expertise-page expertise-page--directory" dir={PageDirection({ locale })} lang={locale}>
    <div className="expertise-page__wrap">
      <header className="expertise-page__directory-head">
        <h1>{t.title}</h1><p className="expertise-page__lead">{t.intro}</p>
      </header>
      <div className="expertise-page__cards">{expertise.map((item, i) => <ExpertiseCard key={item.id} index={i} locale={locale} directory />)}</div>
    </div>
  </article>;
}
