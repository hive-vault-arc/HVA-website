import { directoryDetails } from "./directory-details";

type Entry = (typeof directoryDetails)[string];
const translated: Record<"fr" | "ar", Record<string, [string, string[]]>> = {
  fr: {
    consulting: ["Nous évaluons votre fonctionnement, identifions les priorités technologiques et préparons les prochaines étapes avec votre équipe.", ["Analyse des besoins et processus", "Feuille de route technologique", "Architecture et planification"]],
    "websites-apps-platforms": ["Nous concevons des produits numériques adaptés aux utilisateurs et à leur travail.", ["Découverte et conception", "Sites et applications mobiles", "Développement et lancement"]],
    "systems-integrations": ["Nous connectons vos outils et données pour fluidifier les processus.", ["Évaluation des systèmes", "Intégration des API et applications", "Connexion des données"]],
    "ai-automation": ["Nous identifions les usages utiles de l’IA et automatisons les tâches répétitives avec une supervision humaine.", ["Évaluation des possibilités", "Automatisation des processus", "Assistants et validation"]],
    "data-dashboards": ["Nous réunissons les données pour aider les équipes à comprendre leur activité.", ["Organisation des données", "Tableaux de bord", "Rapports et analyses"]],
    "website-growth-seo": ["Nous améliorons la visibilité de votre entreprise en ligne et la clarté de son contenu.", ["Structure du contenu", "Référencement technique", "Mesure de performance"]],
    "maintenance-support": ["Nous aidons à maintenir et améliorer vos systèmes après le lancement.", ["Surveillance et maintenance", "Résolution des incidents", "Améliorations continues"]],
    "cloud-infrastructure": ["Nous planifions l’infrastructure qui soutient les applications et les données.", ["Architecture cloud", "Planification de l’infrastructure", "Déploiement et surveillance"]],
    "managed-operations": ["Nous accompagnons les opérations technologiques par la surveillance et le support.", ["Surveillance des services", "Support opérationnel", "Amélioration continue"]],
    "real-estate": ["Reliez les demandes immobilières, les visites et le suivi commercial avec des outils adaptés.", ["CRM immobilier", "Communication client", "Suivi des opportunités"]],
    "education-training": ["Aidez les apprenants à trouver des cours, à s’inscrire et à suivre leurs progrès. Gérez vos formations depuis un seul espace.", ["Plateformes de formation", "Parcours des participants", "Évaluations et progrès"]],
    "professional-services": ["Organisez les dossiers clients et les rapports internes de vos équipes.", ["Gestion des clients", "Coordination des tâches", "Rapports opérationnels"]],
    healthcare: ["Reliez les informations cliniques et les rapports opérationnels.", ["Tableaux cliniques", "Intégration médicale", "Rapports opérationnels"]],
    "financial-services": ["Soutenez les opérations financières avec des données connectées et des analyses de risque.", ["Analyse des risques", "Services bancaires numériques", "Rapports financiers"]],
    "public-sector": ["Soutenez les services publics avec des plateformes accessibles et des données organisées.", ["Portails citoyens", "Données publiques", "Modernisation des processus"]],
    "retail-ecommerce": ["Reliez les canaux de vente et les données clients.", ["Commerce numérique", "CRM commercial", "Analyse client"]],
    "energy-utilities": ["Utilisez les données pour le suivi, la maintenance et les rapports de durabilité.", ["Suivi des actifs", "Planification de maintenance", "Analyses énergétiques"]],
    "logistics-transport": ["Reliez les activités des flottes, les itinéraires et le suivi des services.", ["Gestion de flotte", "Planification des routes", "Suivi des services"]],
    "consumer-luxury": ["Intégrez les données clients aux activités commerciales et marketing.", ["Analyse client", "Commerce numérique", "Processus marketing"]],
  },
  ar: {
    consulting: ["نقيّم طريقة عمل شركتك ونحدد الأولويات التقنية ونخطط للخطوات التالية مع فريقك.", ["تقييم الاحتياجات", "خارطة الطريق التقنية", "تخطيط البنية والتنفيذ"]],
    "websites-apps-platforms": ["نصمم منتجات رقمية تناسب المستخدمين وأعمالهم اليومية.", ["اكتشاف المنتج وتصميمه", "المواقع والتطبيقات", "التطوير والإطلاق"]],
    "systems-integrations": ["نربط الأدوات والبيانات لتسهيل انتقال المعلومات بين العمليات.", ["تقييم الأنظمة", "تكامل التطبيقات", "ربط البيانات"]],
    "ai-automation": ["نحدد استخدامات الذكاء المفيدة ونؤتمت المهام المتكررة مع إشراف بشري.", ["تقييم الفرص", "أتمتة سير العمل", "المساعدات والمراجعة"]],
    "data-dashboards": ["نجمع المعلومات لمساعدة الفرق على فهم النشاط واتخاذ القرارات.", ["تنظيم البيانات", "لوحات المعلومات", "التقارير والتحليلات"]],
    "website-growth-seo": ["نحسن ظهور الشركة ووضوح محتواها على الإنترنت.", ["هيكلة المحتوى", "تحسين البحث التقني", "قياس الأداء"]],
    "maintenance-support": ["ندعم موثوقية الأنظمة بعد الإطلاق مع تغير الاحتياجات.", ["المراقبة والصيانة", "حل المشكلات", "التحسين المستمر"]],
    "cloud-infrastructure": ["نخطط للبنية التحتية التي تدعم التطبيقات والبيانات.", ["بنية السحابة", "تخطيط البنية التحتية", "النشر والمراقبة"]],
    "managed-operations": ["ندعم العمليات التقنية اليومية بالمراقبة والصيانة.", ["مراقبة الخدمات", "الدعم التشغيلي", "التحسين المستمر"]],
    "real-estate": ["نربط الاستفسارات العقارية والزيارات ومتابعة المبيعات.", ["إدارة العملاء العقارية", "تواصل العملاء", "متابعة الفرص"]],
    "education-training": ["ساعد المتعلمين على العثور على الدورات والتسجيل ومتابعة تقدمهم. امنح فريقك مكانًا واحدًا لإدارة التدريب.", ["منصات التعلم", "سير التسجيل", "التقييم ومتابعة التقدم"]],
    "professional-services": ["ننظم أعمال العملاء والتقارير الداخلية لفرق الخدمات.", ["إدارة العملاء", "تنسيق العمل", "تقارير العمليات"]],
    healthcare: ["نربط المعلومات السريرية والتقارير التشغيلية.", ["لوحات سريرية", "تكامل الأنظمة الطبية", "تقارير التشغيل"]],
    "financial-services": ["ندعم العمليات المالية بالبيانات المتصلة وتحليل المخاطر.", ["تحليل المخاطر", "الخدمات المصرفية الرقمية", "التقارير المالية"]],
    "public-sector": ["ندعم الخدمات العامة بمنصات متاحة وبيانات منظمة.", ["بوابات المواطنين", "البيانات العامة", "تحديث العمليات"]],
    "retail-ecommerce": ["نربط قنوات التجارة ومعلومات العملاء.", ["منصات التجارة", "إدارة عملاء التجزئة", "تحليل العملاء"]],
    "energy-utilities": ["نستخدم البيانات لدعم المراقبة والصيانة وتقارير الاستدامة.", ["مراقبة الأصول", "تخطيط الصيانة", "تحليل الطاقة"]],
    "logistics-transport": ["نربط نشاط الأسطول والمسارات وتقارير الخدمة.", ["إدارة الأسطول", "تخطيط المسارات", "مراقبة الخدمة"]],
    "consumer-luxury": ["نربط رؤى العملاء بالعمليات التجارية والتسويقية.", ["تحليل العملاء", "التجارة الرقمية", "سير التسويق"]],
  },
};

export function localizedDirectoryDetail(id: string, locale: "en" | "fr" | "ar"): Entry {
  const original = directoryDetails[id];
  const translatedEntry = locale === "en" ? undefined : translated[locale][id];
  return translatedEntry ? { ...original, intro: translatedEntry[0], work: translatedEntry[1] } : original;
}
