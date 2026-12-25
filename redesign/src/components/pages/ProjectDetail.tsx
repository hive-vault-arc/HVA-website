import Link from "next/link";
import { cases, localHref, type Locale } from "@/site/navigation-content";
import { projectDetails } from "@/site/project-details";
import { projectTranslations } from "@/site/project-translations";
import { FaqItem } from "@/components/interactive/Forms";

const labels = {
  en: { back: "Back to work", intro: "Introduction", client: "Client", scope: "Scope", industry: "Industry", year: "Year", challenge: "The challenge", approach: "The approach", results: "Results", deliverables: "Deliverables", team: "H.V.A team", faq: "Questions, answered.", faqIntro: "What to know about working with H.V.A.", related: "More projects", contact: "Discuss a project", types: ["Real estate CRM", "Business website", "Learning platform", "Property CRM"] },
  fr: { back: "Retour aux projets", intro: "Introduction", client: "Client", scope: "Périmètre", industry: "Secteur", year: "Année", challenge: "Le défi", approach: "Notre approche", results: "Résultats", deliverables: "Livrables", team: "Équipe H.V.A", faq: "Questions fréquentes.", faqIntro: "Tout savoir sur notre collaboration.", related: "Autres projets", contact: "Parler d’un projet", types: ["CRM immobilier", "Site web d’entreprise", "Plateforme de formation", "CRM immobilier"] },
  ar: { back: "العودة إلى المشاريع", intro: "مقدمة", client: "العميل", scope: "النطاق", industry: "القطاع", year: "السنة", challenge: "التحدي", approach: "طريقتنا", results: "النتائج", deliverables: "ما قدمناه", team: "فريق H.V.A", faq: "أسئلة وأجوبة.", faqIntro: "معلومات عن العمل مع H.V.A.", related: "المزيد من المشاريع", contact: "ناقش مشروعك", types: ["إدارة العقارات", "موقع للشركة", "منصة تعليمية", "إدارة العقارات"] },
};

const visuals: Record<string, { logo: string; gallery: string[] }> = {
  immoworld: { logo: "immoworld-icon-color.png", gallery: ["/media/partners/immoworld-workspace.webp", "/media/immoworld-journal-cover.webp", "/media/immoworld-journal-abstract.webp"] },
  alwissam: { logo: "alwissam-arabic-icon-color.png", gallery: ["/media/partners/alwissam-cover.webp", "/media/hva-capability-tech-presence.webp", "/media/hva-capability-glass-products.webp"] },
  "premium-advice": { logo: "premium-advice-a-icon-color.png", gallery: ["/media/partners/premium-academy.webp", "/media/partners/premium-cover.webp", "/media/hva-capability-tech-data.webp"] },
  "tarik-rami": { logo: "tarik-rami-r-icon-color.png", gallery: ["/media/partners/tarik-workspace.webp", "/media/partners/tarik-cover.webp", "/media/hva-capability-tech-systems.webp"] },
};

const team = [
  { name: "Ali Amrani", image: "hva-founder-ali.webp" },
  { name: "Khalid Chalhi", image: "hva-founder-khalid.webp" },
  { name: "Oubaye El Ghammat", image: "hva-founder-oubaye.webp" },
];

const questions = {
  en: [
    ["How does a project start?", "We discuss your goals, current tools and workflows, then agree on the scope and next steps."],
    ["What should we prepare?", "A description of your business, the problem you want to solve and your existing tools is enough for the first conversation."],
    ["How long does a project take?", "Timing depends on the features, integrations and review needs. We outline milestones during scoping."],
    ["Who will work with us?", "You work with the H.V.A team responsible for delivery and review progress together."],
    ["How is pricing calculated?", "Pricing follows the agreed scope. Ongoing support is scoped separately."],
    ["Can we manage the system after launch?", "We provide guidance for your team at handover and can discuss ongoing maintenance."],
  ],
  fr: [
    ["Comment commence un projet ?", "Nous discutons de vos objectifs et outils, puis définissons le périmètre et les étapes."],
    ["Que faut-il préparer ?", "Une description de votre activité, du problème et des outils existants suffit pour commencer."],
    ["Combien de temps dure un projet ?", "Le calendrier dépend des fonctionnalités et intégrations. Nous définissons les étapes ensemble."],
    ["Avec qui travaillerons-nous ?", "Vous travaillez avec l’équipe H.V.A chargée de la réalisation et du suivi."],
    ["Comment le prix est-il calculé ?", "Le prix dépend du périmètre convenu. Le support continu est défini séparément."],
    ["Peut-on gérer le système après le lancement ?", "Nous accompagnons la prise en main et pouvons discuter de la maintenance."],
  ],
  ar: [
    ["كيف يبدأ المشروع؟", "نناقش أهدافك وأدواتك وسير العمل ثم نتفق على النطاق والخطوات التالية."],
    ["ما الذي يجب تحضيره؟", "يكفي وصف نشاطك والمشكلة والأدوات الحالية للمحادثة الأولى."],
    ["كم يستغرق المشروع؟", "يعتمد الوقت على الميزات والتكاملات والمراجعة ونحدد المراحل عند الاتفاق."],
    ["من سيعمل معنا؟", "تعمل مع فريق H.V.A المسؤول عن التنفيذ ومراجعة التقدم."],
    ["كيف يتم حساب السعر؟", "يعتمد السعر على النطاق المتفق عليه ويحدد الدعم المستمر بشكل منفصل."],
    ["هل يمكننا إدارة النظام بعد الإطلاق؟", "نقدم إرشادات لفريقك عند التسليم ويمكن مناقشة الصيانة المستمرة."],
  ],
};

export function ProjectDetail({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const index = cases.findIndex(c => c.slug === slug);
  const item = cases[index];
  const detail = locale === "en" ? projectDetails[slug] : projectTranslations[locale][slug];
  const visual = visuals[slug];
  if (!item || !detail || !visual) return null;
  const t = labels[locale];
  const href = (path: string) => localHref(path, locale);
  const gallery = [...new Set([...visual.gallery, item.image])];
  const firstPair = gallery.slice(0, 2);
  const section = (label: string, content: React.ReactNode) => <section className="project-story__row" data-reveal="">
    <div><h2>{label}</h2>{content}</div>
  </section>;
  const image = (src: string, i: number) => <div className="project-story__image" key={src}>
    <img src={src} alt={i === 0 ? item.title : ""} loading={i < 2 ? "eager" : "lazy"} />
  </div>;
  return <article className="hva-editorial project-story" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <header className="project-story__intro project-story__wrap">
      <div className="project-story__identity">
        <h1>{item.title}</h1>
        <div className="project-story__tags"><span>{t.types[index]}</span><span>{detail.industry}</span></div>
        <img className="project-story__logo" src={"/media/partners/" + visual.logo} alt={item.title + " logo"} />
        <Link className="project-story__back" href={href("/work")}><span aria-hidden="true">←</span>{t.back}</Link>
      </div>
      <div className="project-story__summary">
        <h2>{t.intro}</h2><p>{detail.context}</p>
        <dl className="project-story__facts">
          {[[t.client, item.title], [t.industry, detail.industry], [t.scope, t.types[index]], ["Studio", "Hive Vault Arc"]].map(([label, value]) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </header>
    <div className="project-story__gallery">{firstPair.map(image)}</div>
    <div className="project-story__wrap">
      {section(t.challenge, <p>{detail.challenge}</p>)}
      {section(t.approach, <p>{detail.approach}</p>)}
    </div>
    {gallery[2] && <div className="project-story__gallery project-story__gallery--single">{image(gallery[2], 2)}</div>}
    <div className="project-story__wrap">
      {section(t.results, <p>{detail.outcome}</p>)}
    </div>
    {gallery[3] && <div className="project-story__gallery project-story__gallery--single">{image(gallery[3], 3)}</div>}
    <div className="project-story__wrap">
      {section(t.deliverables, <ul className="project-story__deliverables">{detail.deliverables.map(d => <li key={d}>{d}</li>)}</ul>)}
      {section(t.team, <div className="project-story__team">{team.map(person => <div key={person.name}>
        <img src={"/media/" + person.image} alt="" loading="lazy" /><span>{person.name}</span>
        <small>{locale === "fr" ? "Cofondateur" : locale === "ar" ? "مؤسس مشارك" : "Co-founder"}</small>
      </div>)}</div>)}
      {section(t.related, <div className="project-story__related">{cases.filter(c => c.slug !== slug).map(c =>
        <Link key={c.slug} href={href("/case-studies/" + c.slug)}>{c.title} <span aria-hidden="true">↗</span></Link>)}</div>)}
    </div>
    <section className="project-story__faq">
      <h2 id="questions-answered">{t.faq}</h2><p>{t.faqIntro}</p>
      <div>{questions[locale].map(([question, answer]) => <FaqItem key={question} question={question} answer={answer} template />)}</div>
      <Link className="hva-editorial__link" href={href("/contact")}>{t.contact} ↗</Link>
    </section>
  </article>;
}
