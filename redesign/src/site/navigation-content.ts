import { expertise, industries } from "./navigation";
import { journalArticles } from "./journal";
import { localizedArticle } from "./journal-translations";

export type Locale = "en" | "fr" | "ar";
export const languages: { code: Locale; name: string }[] = [
  { code: "en", name: "English" }, { code: "fr", name: "Français" }, { code: "ar", name: "العربية" },
];

export const cases = [
  { slug: "immoworld", title: "Immoworld", type: "Real estate CRM", summary: "Connect enquiries, property visits and sales follow-up in one CRM.", image: "/media/immoworld-journal-cover.webp", detail: "/blogs/immoworld-crm-from-enquiry-to-visit" },
  { slug: "alwissam", title: "ALWISSAM", type: "Business website", summary: "A multilingual website for exploring Hajj and Umrah programmes and making enquiries.", image: "/media/partners/alwissam-cover.webp" },
  { slug: "premium-advice", title: "Premium Advice", type: "Learning platform", summary: "A digital learning platform for training activities.", image: "/media/partners/premium-cover.webp" },
  { slug: "tarik-rami", title: "Tarik Rami", type: "Property CRM", summary: "A CRM for managing property enquiries and follow-up.", image: "/media/partners/tarik-cover.webp" },
];

export type NavLink = { label: string; href: string; description?: string; image?: string; category?: string };
export type NavGroup = { id: string; label: string; href: string; intro: string; image?: string; links: NavLink[]; kind: "expertise" | "industries" | "cases" | "insights" | "about" | "ai" };

const copy = {
  en: {
    labels: ["AI & Automation", "Expertise", "Industries", "Projects", "Insights", "About Us", "Contact"],
    intros: ["Practical AI for everyday workflows.", "Explore our digital services.", "Explore the sectors we support.", "See our client projects.", "Ideas and notes from H.V.A.", "Meet the people and approach behind H.V.A."],
    expertise: ["Business & Technology Consulting", "Websites, Apps & Platforms", "Systems & Integrations", "AI & Workflow Automation", "Data & Dashboards", "Website Growth & SEO", "Maintenance & Support", "Cloud & Infrastructure", "Operations & Managed Services"],
    industries: ["Real Estate", "Education & Training", "Professional Services", "Healthcare & Life Sciences", "Financial Services", "Government & Public Services", "Retail & E-commerce", "Energy & Utilities", "Logistics & Transportation", "Consumer Goods & Luxury"],
    about: ["Our Team", "How We Work", "Our Network"], aboutDesc: ["Meet the H.V.A team.", "From discovery to launch and support.", "Meet our client partners."],
    all: "All", menu: "Menu", language: "Language", contact: "Contact", home: "Home", ai: ["AI Strategy", "Workflow Automation", "Data & AI", "Ongoing Support"],
  },
  fr: {
    labels: ["IA & Automatisation", "Expertise", "Secteurs", "Projets", "Perspectives", "À propos", "Contact"],
    intros: ["Une IA pratique pour vos activités.", "Découvrez nos services numériques.", "Explorez les secteurs que nous accompagnons.", "Découvrez les projets de nos clients.", "Idées et notes de H.V.A.", "Découvrez notre équipe et notre méthode."],
    expertise: ["Conseil en stratégie et technologie", "Sites, applications et plateformes", "Systèmes et intégrations", "IA et automatisation", "Données et tableaux de bord", "Visibilité web et SEO", "Maintenance et assistance", "Cloud et infrastructure", "Opérations et services managés"],
    industries: ["Immobilier", "Éducation et formation", "Services professionnels", "Santé et sciences de la vie", "Services financiers", "Secteur public", "Commerce et e-commerce", "Énergie et services publics", "Logistique et transport", "Biens de consommation et luxe"],
    about: ["Notre équipe", "Notre méthode", "Notre réseau"], aboutDesc: ["Découvrez l’équipe H.V.A.", "De la découverte au lancement et au support.", "Découvrez nos partenaires."],
    all: "Tout voir", menu: "Menu", language: "Langue", contact: "Contact", home: "Accueil", ai: ["Stratégie IA", "Automatisation", "Données et IA", "Support continu"],
  },
  ar: {
    labels: ["الذكاء والأتمتة", "الخبرات", "القطاعات", "المشاريع", "الرؤى", "من نحن", "اتصل بنا"],
    intros: ["حلول ذكاء اصطناعي لسير العمل اليومي.", "اكتشف خدماتنا الرقمية.", "اكتشف القطاعات التي ندعمها.", "تعرف على مشاريع عملائنا.", "أفكار وملاحظات من H.V.A.", "تعرف على فريقنا وطريقتنا في العمل."],
    expertise: ["الاستشارات التجارية والتقنية", "المواقع والتطبيقات والمنصات", "الأنظمة والتكامل", "الذكاء وأتمتة سير العمل", "البيانات ولوحات المعلومات", "نمو المواقع وتحسين البحث", "الصيانة والدعم", "السحابة والبنية التحتية", "العمليات والخدمات المدارة"],
    industries: ["العقارات", "التعليم والتدريب", "الخدمات المهنية", "الصحة وعلوم الحياة", "الخدمات المالية", "القطاع العام", "التجارة والتجارة الإلكترونية", "الطاقة والمرافق", "الخدمات اللوجستية والنقل", "السلع الاستهلاكية والرفاهية"],
    about: ["فريقنا", "طريقة عملنا", "شبكتنا"], aboutDesc: ["تعرف على فريق H.V.A.", "من الاكتشاف إلى الإطلاق والدعم.", "تعرف على شركائنا."],
    all: "عرض الكل", menu: "القائمة", language: "اللغة", contact: "اتصل بنا", home: "الرئيسية", ai: ["استراتيجية الذكاء", "أتمتة سير العمل", "البيانات والذكاء", "الدعم المستمر"],
  },
};

export function localHref(href: string, locale: Locale) {
  return locale === "en" ? href : `/${locale}${href === "/" ? "" : href}`;
}
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const match = pathname.match(/^\/(fr|ar)(?=\/|$)/);
  return match ? { locale: match[1] as Locale, path: pathname.slice(match[0].length) || "/" } : { locale: "en", path: pathname };
}
export function languageDestination(path: string, locale: Locale) {
  if (locale === "en") return path;
  const [, section, slug, ...rest] = path.split("/");
  if (!section) return localHref("/", locale);
  if (rest.length) return localHref("/", locale);
  if (section === "blogs" && slug && !journalArticles.some(item => item.slug === slug)) return localHref("/blogs", locale);
  if (section === "case-studies" && slug && !cases.some(item => item.slug === slug)) return localHref("/case-studies", locale);
  if (section === "expertise" && slug && !expertise.some(item => item.id === slug)) return localHref("/expertise", locale);
  if (section === "industries" && slug && !industries.some(item => item.id === slug)) return localHref("/industries", locale);
  if (section === "work" && slug) return localHref("/case-studies", locale);
  if (!["expertise", "industries", "studio", "work", "case-studies", "blogs", "contact", "legal"].includes(section)) return localHref("/", locale);
  return localHref(path, locale);
}
export function navCopy(locale: Locale) { return copy[locale]; }

// The primary navigation follows the main client journey. Sector and journal
// pages remain available in the secondary menu and through contextual links.
export function siteNavigation(locale: Locale) {
  const labels = {
    en: { services: "Services", work: "Projects", about: "About Us", industries: "Industries", insights: "Insights", faq: "FAQ" },
    fr: { services: "Services", work: "Projets", about: "À propos", industries: "Secteurs", insights: "Perspectives", faq: "Questions fréquentes" },
    ar: { services: "الخدمات", work: "المشاريع", about: "من نحن", industries: "القطاعات", insights: "الرؤى", faq: "الأسئلة الشائعة" },
  }[locale];
  return {
    primary: [
      { label: labels.services, href: "/expertise" },
      { label: labels.work, href: "/work" },
      { label: labels.about, href: "/studio" },
      { label: copy[locale].contact, href: "/contact" },
    ],
    secondary: [
      { label: labels.industries, href: "/industries" },
      { label: labels.insights, href: "/blogs" },
      { label: labels.faq, href: "/#questions-answered" },
    ],
  };
}

export function getNavGroups(locale: Locale): NavGroup[] {
  const c = copy[locale];
  const caseTypes = locale === "fr" ? ["CRM immobilier", "Site web d’entreprise", "Plateforme de formation", "CRM immobilier"]
    : locale === "ar" ? ["إدارة علاقات العملاء العقارية", "موقع للشركة", "منصة تعليمية", "إدارة العقارات"] : cases.map(item => item.type);
  const articleTitles = locale === "fr" ? ["Immoworld : de la demande à la visite", "Comment réussir un transfert entre équipes ?", "Avant d’investir dans un système métier", "Quand l’automatisation demande une décision humaine"]
    : locale === "ar" ? ["إيموورلد: من الاستفسار إلى الزيارة", "كيف ننقل العمل بوضوح بين الفرق؟", "قبل الاستثمار في نظام أعمال جديد", "عندما تحتاج الأتمتة إلى قرار بشري"] : journalArticles.map(item => item.title);
  const group = (index: number, kind: NavGroup["kind"], href: string, image: string, links: NavLink[]): NavGroup => ({
    id: kind, kind, label: c.labels[index], href, intro: c.intros[index], image, links,
  });
  return [
    group(1, "expertise", "/expertise", "/media/nav-expertise.webp", expertise.map((item, i) => ({
      label: c.expertise[i], href: `/expertise/${item.id}`, description: locale === "en" ? item.description : undefined,
    }))),
    group(2, "industries", "/industries", "/media/nav-industries.webp", industries.map((item, i) => ({
      label: c.industries[i], href: `/industries/${item.id}`, description: locale === "en" ? item.description : undefined,
    }))),
    group(3, "cases", "/work", "/media/nav-projects.webp", cases.map((item, i) => ({
      label: item.title, href: `/case-studies/${item.slug}`, description: caseTypes[i], image: item.image,
    }))),
    group(4, "insights", "/blogs", "/media/nav-projects.webp", journalArticles.map((item, i) => ({
      label: locale === "en" ? articleTitles[i] : localizedArticle(item, locale).title, href: `/blogs/${item.slug}`, description: locale === "en" ? item.summary : undefined, image: item.image,
      category: locale === "en" ? item.category : undefined,
    }))),
    group(5, "about", "/studio", "/media/nav-expertise.webp", c.about.map((label, i) => ({
      label, href: `/studio#${["team", "how-we-work", "our-network"][i]}`, description: c.aboutDesc[i],
    }))),
  ];
}
