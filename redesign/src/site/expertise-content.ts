import type { Locale } from "./navigation-content";

// Each entry follows the three work areas in directoryDetails.
const explanations: Record<string, Record<Locale, string[]>> = {
  consulting: {
    en: ["Map current processes, systems and constraints with the people doing the work.", "Prioritize opportunities by business value, effort and dependencies, then set a phased roadmap.", "Define the target architecture, operating model and delivery scope with your team."],
    fr: ["Cartographier les processus, contraintes et objectifs avec les équipes concernées.", "Hiérarchiser les possibilités selon leur valeur, leur coût et leurs dépendances.", "Définir l’architecture cible, le périmètre et les décisions nécessaires à la mise en œuvre."],
    ar: ["نرسم العمليات والقيود والأهداف مع الفرق التي تنفذ العمل.", "نرتب الفرص حسب القيمة والجهد والاعتماديات ونضع خارطة طريق مرحلية.", "نحدد البنية المستهدفة ونطاق التنفيذ والقرارات اللازمة للتقدم."],
  },
  "websites-apps-platforms": {
    en: ["Define user needs, journeys and prototypes before committing to development.", "Design responsive websites, mobile apps and web platforms around real tasks.", "Build and test the product, set up deployment and hand over documentation."],
    fr: ["Définir les besoins, parcours et prototypes avant le développement.", "Concevoir des sites et applications mobiles adaptés aux tâches réelles.", "Développer et tester le produit, préparer son déploiement et transmettre la documentation."],
    ar: ["نحدد احتياجات المستخدمين ومساراتهم ونماذج أولية قبل التطوير.", "نصمم مواقع وتجارب هاتف متجاوبة تناسب المهام الفعلية.", "نطور المنتج ونختبره ونجهز إطلاقه ونسلم الوثائق."],
  },
  "systems-integrations": {
    en: ["Review existing applications, data flows and integration constraints, including legacy systems.", "Connect applications through APIs and define reliable data exchange between tools.", "Coordinate handoffs across CRM, reporting and other workflows, including validation and error handling."],
    fr: ["Examiner les applications, les flux de données et les contraintes existantes.", "Relier les applications par API et définir des échanges fiables.", "Coordonner les transferts entre outils avec validation et gestion des erreurs."],
    ar: ["نراجع التطبيقات وتدفقات البيانات وقيود التكامل الحالية.", "نربط التطبيقات عبر واجهات البرمجة ونحدد تبادل البيانات بشكل موثوق.", "ننسق انتقال العمل بين الأدوات مع التحقق ومعالجة الأخطاء."],
  },
  "ai-automation": {
    en: ["Map repetitive tasks, assess data readiness and prioritize AI opportunities against business outcomes.", "Connect triggers, CRM records and approvals to automate repeatable workflows such as enquiry handling.", "Design assistants for channels such as WhatsApp, with human review and escalation for sensitive requests."],
    fr: ["Identifier les tâches répétitives et évaluer les usages mesurables de l’IA.", "Relier déclencheurs, outils et validations pour automatiser les processus.", "Concevoir des assistants avec contrôle humain et transmission des demandes sensibles."],
    ar: ["نحدد المهام المتكررة ونقيّم فرص استخدام الذكاء بنتائج قابلة للقياس.", "نربط المحفزات والأدوات والموافقات لأتمتة سير العمل.", "نصمم مساعدين بخطوات مراجعة واضحة وإحالة للموظفين."],
  },
  "data-dashboards": {
    en: ["Identify data sources, define metrics and prepare pipelines that bring information together for reporting.", "Build business intelligence dashboards for operational, sales and service indicators.", "Create reporting views to compare performance, investigate changes and support decisions."],
    fr: ["Identifier les sources, définir les indicateurs et préparer les données.", "Créer des tableaux de bord lisibles pour suivre l’activité.", "Préparer des rapports pour comparer les résultats et analyser les évolutions."],
    ar: ["نحدد مصادر البيانات والمؤشرات ونجهز المعلومات للتقارير.", "نبني لوحات معلومات تسهل متابعة مؤشرات العمليات.", "ننشئ تقارير لمقارنة الأداء وفهم التغيرات."],
  },
  "website-growth-seo": {
    en: ["Organize pages around search intent and the questions customers ask.", "Review crawlability, metadata, performance and technical issues.", "Track search visibility and enquiries to guide ongoing improvements."],
    fr: ["Organiser les pages selon les intentions de recherche et les questions des clients.", "Examiner l’exploration, les métadonnées, les performances et les problèmes techniques.", "Suivre la visibilité et les demandes pour orienter les améliorations."],
    ar: ["ننظم الصفحات حسب نية البحث وأسئلة العملاء.", "نراجع قابلية الزحف والبيانات الوصفية والأداء والمشكلات التقنية.", "نتابع الظهور وطلبات التواصل لتوجيه التحسينات."],
  },
  "maintenance-support": {
    en: ["Monitor application health and plan updates for dependencies and infrastructure.", "Investigate incidents, prioritize fixes and communicate progress.", "Review recurring issues and maintain a practical improvement backlog."],
    fr: ["Surveiller l’état des applications et planifier les mises à jour.", "Examiner les incidents, prioriser les corrections et communiquer leur avancement.", "Analyser les problèmes récurrents et organiser les améliorations."],
    ar: ["نراقب صحة التطبيقات ونخطط لتحديث الاعتماديات والبنية التحتية.", "نحقق في الحوادث ونرتب الإصلاحات ونوضح التقدم.", "نراجع المشكلات المتكررة وننظم التحسينات المستمرة."],
  },
  "cloud-infrastructure": {
    en: ["Plan cloud environments around security, availability and application needs.", "Prepare migration plans with access controls, backups and recovery in mind.", "Set up repeatable deployments, infrastructure configuration and service monitoring."],
    fr: ["Planifier les environnements selon les besoins de sécurité et de disponibilité.", "Préparer la migration et le déploiement en tenant compte des accès et de la reprise.", "Mettre en place les pratiques de livraison et de surveillance."],
    ar: ["نخطط للبيئات وفق احتياجات الأمان والتوافر والتطبيقات.", "نجهز خطط النقل والنشر مع مراعاة الوصول والتعافي.", "نضع ممارسات التسليم والمراقبة لفهم حالة الخدمات."],
  },
  "managed-operations": {
    en: ["Track service health through agreed indicators for availability and performance.", "Coordinate operational requests, incident response and routine maintenance.", "Review service trends with your team and prioritize reliability and performance improvements."],
    fr: ["Suivre l’état des services grâce à des indicateurs convenus.", "Coordonner les demandes, les incidents et la maintenance courante.", "Examiner les tendances avec votre équipe et prioriser les améliorations."],
    ar: ["نتابع حالة الخدمات ونكشف المشكلات عبر مؤشرات متفق عليها.", "ننسق الطلبات والاستجابة للحوادث والصيانة الدورية.", "نراجع اتجاهات الخدمة مع فريقك ونرتب التحسينات."],
  },
};

export function expertiseExplanations(slug: string, locale: Locale) {
  return explanations[slug]?.[locale] ?? [];
}

export function expertiseImage(slug: string) {
  return "/media/expertise-" + slug + ".webp";
}

const relatedServices: Record<string, string[]> = {
  consulting: ["systems-integrations", "cloud-infrastructure", "ai-automation"],
  "websites-apps-platforms": ["systems-integrations", "website-growth-seo", "maintenance-support"],
  "systems-integrations": ["consulting", "ai-automation", "cloud-infrastructure"],
  "ai-automation": ["systems-integrations", "data-dashboards", "managed-operations"],
  "data-dashboards": ["systems-integrations", "ai-automation", "consulting"],
  "website-growth-seo": ["websites-apps-platforms", "data-dashboards", "maintenance-support"],
  "maintenance-support": ["websites-apps-platforms", "cloud-infrastructure", "managed-operations"],
  "cloud-infrastructure": ["systems-integrations", "maintenance-support", "managed-operations"],
  "managed-operations": ["maintenance-support", "cloud-infrastructure", "ai-automation"],
};

export function expertiseRelated(slug: string) {
  return relatedServices[slug] ?? [];
}
