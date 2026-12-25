import Link from "next/link";
import { cases, getNavGroups, localHref, navCopy, siteNavigation } from "@/site/navigation-content";
import { journalArticles } from "@/site/journal";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { ProjectCollection } from "@/components/sections/ProjectCollection";
import { NavigationDirectory } from "./NavigationDirectory";
import { ProjectDetail } from "./ProjectDetail";
import { Insights } from "./Insights";
import { DirectoryDetail } from "./DirectoryDetail";

const text = {
  fr: {
    homeTitle: "Des solutions numériques pour votre entreprise.",
    homeIntro: "H.V.A crée des sites, applications, CRM et workflows automatisés adaptés à votre équipe, de la première conversation au lancement et au support.",
    contactTitle: "Parlons de votre projet", contactIntro: "Écrivez-nous pour discuter de vos besoins et organiser un premier échange.",
    team: "Notre équipe", teamIntro: "Trois cofondateurs réunissent leurs compétences en technologie, direction et opérations.",
    process: "Notre méthode", steps: ["Comprendre vos besoins", "Concevoir et développer", "Lancer et accompagner"],
    network: "Notre réseau", work: "Projets sélectionnés", insights: "Idées et notes de l’équipe H.V.A.",
    missing: "Cette page n’existe pas.", back: "Retour à l’accueil",
    services: [
      "Clarifier vos besoins, vos processus et votre stratégie technologique.",
      "Créer des produits numériques adaptés aux utilisateurs et aux opérations.",
      "Connecter vos outils et vos données pour fluidifier le travail.",
      "Automatiser les tâches répétitives et orienter les demandes.",
      "Organiser les données et suivre les indicateurs utiles.",
      "Améliorer la visibilité de votre site grâce au contenu et au référencement.",
      "Maintenir et améliorer vos systèmes après le lancement.",
    ],
    sectors: ["Relier les demandes immobilières, les visites et le suivi commercial.", "Accompagner les plateformes et opérations de formation.", "Organiser les projets clients, les processus et les rapports."],
    articleTitles: ["Immoworld : de la demande à la visite", "Comment réussir un transfert entre équipes ?", "Avant d’investir dans un système métier", "Quand l’automatisation demande une décision humaine"],
    articleSummaries: ["Un CRM qui relie les demandes, les visites et le suivi immobilier.", "Préserver le contexte et définir le prochain responsable.", "Identifier les besoins à partir du travail quotidien.", "Définir les tâches automatisées et les décisions humaines."],
    caseSummaries: ["Relier les demandes, les visites et le suivi commercial dans un CRM.", "Présenter l’entreprise et ses services sur un site web.", "Une plateforme numérique pour les activités de formation.", "Un CRM pour gérer les demandes immobilières et leur suivi."],
    articleSections: [
      ["Un CRM relie les demandes, les biens, les visites et les opportunités commerciales. Les agents peuvent suivre chaque demande et les responsables peuvent consulter le pipeline.", "Un assistant WhatsApp peut qualifier les demandes entrantes et créer les fiches correspondantes dans le CRM."],
      ["Notez ce que le client a demandé, les décisions prises et les informations dont la prochaine personne aura besoin.", "Attribuez un responsable et une prochaine action. Conservez ces éléments dans l’outil utilisé par l’équipe."],
      ["Suivez une demande courante du début à la fin. Repérez les informations copiées et les étapes où les décisions prennent du temps.", "Définissez ensemble le résultat attendu pour comparer les améliorations possibles."],
      ["Automatisez les étapes répétitives dont les données et les résultats sont clairs. Identifiez les décisions qui demandent un jugement humain.", "Confiez les exceptions à une personne responsable avec leur contexte et gardez une trace de la décision."],
    ],
    articleHeading: "Points à retenir", legal: "Les informations juridiques sont disponibles dans leur version anglaise.",
  },
  ar: {
    homeTitle: "حلول رقمية مصممة لعملك.",
    homeIntro: "تطوّر H.V.A مواقع وتطبيقات وأنظمة إدارة العملاء وأتمتة سير العمل بما يناسب فريقك من أول محادثة حتى الإطلاق والدعم.",
    contactTitle: "لنتحدث عن مشروعك", contactIntro: "راسلنا لمناقشة احتياجاتك وترتيب محادثة أولية.",
    team: "فريقنا", teamIntro: "يجمع المؤسسون الثلاثة خبراتهم في التكنولوجيا والقيادة والعمليات.",
    process: "طريقة عملنا", steps: ["فهم احتياجاتك", "التصميم والتطوير", "الإطلاق والدعم"],
    network: "شبكتنا", work: "مشاريع مختارة", insights: "أفكار وملاحظات من فريق H.V.A.",
    missing: "هذه الصفحة غير موجودة.", back: "العودة إلى الرئيسية",
    services: [
      "توضيح احتياجات العمل وسير العمليات ووضع خطة تقنية مناسبة.",
      "بناء منتجات رقمية تناسب المستخدمين والعمليات اليومية.",
      "ربط الأدوات والبيانات لتسهيل عمل الفريق.",
      "أتمتة المهام المتكررة وتوجيه الطلبات.",
      "تنظيم البيانات ومتابعة المؤشرات المهمة.",
      "تحسين ظهور الموقع عبر المحتوى وتحسين محركات البحث.",
      "صيانة الأنظمة وتحسينها بعد الإطلاق.",
    ],
    sectors: ["ربط الاستفسارات العقارية والزيارات ومتابعة المبيعات.", "دعم منصات التعليم وعمليات التدريب.", "تنظيم أعمال العملاء والعمليات والتقارير."],
    articleTitles: ["إيموورلد: من الاستفسار إلى الزيارة", "كيف ننقل العمل بوضوح بين الفرق؟", "قبل الاستثمار في نظام أعمال جديد", "عندما تحتاج الأتمتة إلى قرار بشري"],
    articleSummaries: ["نظام يربط الاستفسارات والزيارات ومتابعة العقارات.", "الحفاظ على سياق العمل وتحديد المسؤول التالي.", "تحديد الاحتياجات من خلال العمل اليومي.", "تحديد المهام المؤتمتة والقرارات البشرية."],
    caseSummaries: ["ربط الاستفسارات والزيارات ومتابعة المبيعات في نظام واحد.", "موقع يعرض الشركة وخدماتها.", "منصة رقمية لأنشطة التدريب.", "نظام لإدارة الاستفسارات العقارية ومتابعتها."],
    articleSections: [
      ["يربط نظام إدارة العملاء الاستفسارات والعقارات والزيارات وفرص البيع، مما يتيح للموظفين متابعة كل طلب وللمديرين مراجعة مراحل المبيعات.", "يمكن لمساعد واتساب تقييم الاستفسارات الواردة وإنشاء سجلات العملاء في النظام."],
      ["سجّل طلب العميل والقرارات المتفق عليها والمعلومات التي يحتاجها الشخص التالي.", "حدد المسؤول والخطوة التالية واحتفظ بالمعلومات في الأداة التي يستخدمها الفريق."],
      ["تتبع طلباً شائعاً من البداية إلى النهاية وحدد أين تُنسخ المعلومات وأين ينتظر الفريق قراراً.", "اتفقوا على النتيجة المطلوبة لتقييم التحسينات الممكنة."],
      ["أتمت المهام المتكررة ذات المدخلات والنتائج الواضحة وحدد القرارات التي تحتاج إلى تقدير بشري.", "وجّه الحالات الاستثنائية إلى المسؤول مع سياقها واحتفظ بسجل القرار."],
    ],
    articleHeading: "أهم النقاط", legal: "تتوفر المعلومات القانونية باللغة الإنجليزية.",
  },
};

export function LocalizedPage({ locale, segments = [] }: { locale: "fr" | "ar"; segments?: string[] }) {
  const t = text[locale];
  const [section, slug] = segments;
  if ((section === "expertise" || section === "industries") && !slug) return <NavigationDirectory kind={section} locale={locale} />;
  if ((section === "expertise" || section === "industries") && slug) return <main id="main"><DirectoryDetail kind={section} slug={slug} locale={locale} /></main>;
  if (section === "case-studies" && slug && cases.some(c => c.slug === slug)) return <main id="main"><ProjectDetail slug={slug} locale={locale} /></main>;
  if (section === "blogs") return <main id="main"><Insights slug={slug} locale={locale} /></main>;
  if (section === "work" && !slug) return <main id="main" lang={locale}><ProjectCollection locale={locale} /></main>;
  const groups = getNavGroups(locale);
  const href = (path: string) => localHref(path, locale);
  const directory = section === "expertise" || section === "industries" ? groups.find(g => g.id === section) : undefined;
  const project = section === "case-studies" ? cases.find(c => c.slug === slug) : undefined;
  const articleIndex = section === "blogs" && slug ? journalArticles.findIndex(a => a.slug === slug) : -1;
  const article = articleIndex >= 0 ? journalArticles[articleIndex] : undefined;
  const title = !section ? t.homeTitle : directory ? directory.label : section === "studio" ? navCopy(locale).labels[5]
    : section === "contact" ? t.contactTitle : section === "case-studies" ? project?.title ?? navCopy(locale).labels[3]
    : section === "work" ? t.work : section === "blogs" ? article ? t.articleTitles[articleIndex] : navCopy(locale).labels[4]
    : section === "legal" ? "H.V.A" : t.missing;
  if (!section) return <div id="main" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <HomeHero locale={locale} />
    <section className="hva-directory">
      <h2>{navCopy(locale).labels[1]}</h2>
      <div className="hva-localized__links">{siteNavigation(locale).primary.map(g => <Link key={g.href} href={href(g.href)}>{g.label} →</Link>)}</div>
    </section>
    <HomeFaq locale={locale} />
  </div>;
  return <main id="main" className="hva-directory hva-localized" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <header><h1>{title}</h1>
      {directory && <p>{directory.intro}</p>}
      {section === "contact" && <p>{t.contactIntro}</p>}
      {article && <p>{t.articleSummaries[articleIndex]}</p>}
    </header>
    {directory && <div className="hva-directory__list">{directory.links.map((item, i) => <section key={item.href} id={item.href.split("#")[1]}>
      <h2>{item.label}</h2><p>{section === "expertise" ? t.services[i] : t.sectors[i] ?? item.description ?? ""}</p>
      <Link href={href("/contact")}>{navCopy(locale).contact} →</Link>
    </section>)}</div>}
    {section === "studio" && <div className="hva-directory__list">
      <section id="team"><h2>{t.team}</h2><p>{t.teamIntro}</p>
        <p>Ali Amrani · Khalid Chalhi · Oubaye El Ghammat</p></section>
      <section id="how-we-work"><h2>{t.process}</h2><ol>{t.steps.map(s => <li key={s}>{s}</li>)}</ol></section>
      <section id="our-network"><h2>{t.network}</h2><p>{cases.map(c => c.title).join(" · ")}</p></section>
    </div>}
    {(section === "case-studies" || section === "work") && (project ?
      <><img className="hva-case-page__cover" src={project.image} alt="" /><p>{t.caseSummaries[cases.indexOf(project)]}</p>
        <Link href={href("/case-studies")}>{navCopy(locale).all} · {navCopy(locale).labels[3]} →</Link></> :
      <div className="hva-case-page__grid">{cases.map(c => <Link key={c.slug} href={href(`/case-studies/${c.slug}`)}>
        <img src={c.image} alt="" /><h2>{c.title}</h2></Link>)}</div>)}
    {section === "blogs" && (article ? <>
      <img className="hva-case-page__cover" src={article.image} alt="" />
      <h2>{t.articleHeading}</h2>
      {t.articleSections[articleIndex].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <Link href={href("/blogs")}>← {navCopy(locale).labels[4]}</Link>
    </> : <div className="hva-directory__list">{journalArticles.map((a, i) => <section key={a.slug}>
      <h2><Link href={href(`/blogs/${a.slug}`)}>{t.articleTitles[i]}</Link></h2><p>{t.articleSummaries[i]}</p>
    </section>)}</div>)}
    {section === "contact" && <div className="hva-localized__links">
      <a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a>
      <a href="tel:+212688270772">+212 688 270 772</a><span>Tangier, Morocco</span>
    </div>}
    {section === "legal" && <><p>{t.legal}</p><Link href={`/legal/${slug === "terms-of-service" ? slug : "privacy-policy"}`}>English →</Link></>}
    {section && <p><Link href={href("/")}>← {t.back}</Link></p>}
  </main>;
}
