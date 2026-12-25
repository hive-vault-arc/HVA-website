import type { Locale } from "./navigation-content";

type IndustryVisuals = { primary: string; secondary: string; related: [string, string, string] };

export const industryVisuals: Record<string, IndustryVisuals> = {
  "real-estate": {
    primary: "partners/immoworld-workspace.webp",
    secondary: "expertise-data-dashboards.webp",
    related: ["professional-services", "financial-services", "consumer-luxury"],
  },
  "education-training": {
    primary: "partners/premium-academy.webp",
    secondary: "expertise-websites-apps-platforms.webp",
    related: ["professional-services", "public-sector", "healthcare"],
  },
  "professional-services": {
    primary: "expertise-consulting.webp",
    secondary: "hva-capability-tech-systems.webp",
    related: ["education-training", "financial-services", "real-estate"],
  },
  healthcare: {
    primary: "hva-capability-tech-data.webp",
    secondary: "expertise-systems-integrations.webp",
    related: ["public-sector", "professional-services", "education-training"],
  },
  "financial-services": {
    primary: "expertise-data-dashboards.webp",
    secondary: "hva-capability-tech-support.webp",
    related: ["real-estate", "professional-services", "retail-ecommerce"],
  },
  "public-sector": {
    primary: "hva-capability-white-presence.webp",
    secondary: "expertise-cloud-infrastructure.webp",
    related: ["education-training", "healthcare", "energy-utilities"],
  },
  "retail-ecommerce": {
    primary: "hva-capability-tech-presence.webp",
    secondary: "expertise-data-dashboards.webp",
    related: ["consumer-luxury", "logistics-transport", "financial-services"],
  },
  "energy-utilities": {
    primary: "hva-capability-tech-support.webp",
    secondary: "expertise-maintenance-support.webp",
    related: ["public-sector", "logistics-transport", "professional-services"],
  },
  "logistics-transport": {
    primary: "hva-capability-tech-systems.webp",
    secondary: "expertise-managed-operations.webp",
    related: ["retail-ecommerce", "energy-utilities", "professional-services"],
  },
  "consumer-luxury": {
    primary: "expertise-website-growth-seo.webp",
    secondary: "hva-capability-tech-products.webp",
    related: ["retail-ecommerce", "logistics-transport", "real-estate"],
  },
};

type WorkNotes = [string, string, string];

/** Short client-facing explanations in the same order as the directory work items. */
export const industryWorkNotes: Record<Locale, Record<string, WorkNotes>> = {
  en: {
    "real-estate": [
      "Keep properties, enquiries and client records together so your team can see who needs a follow-up.",
      "Give agents the context they need before a call or visit, including previous conversations and agreed next steps.",
      "Make each deal’s stage, owner and next action visible so opportunities don’t get lost between handoffs.",
    ],
    "education-training": [
      "Give learners one place to find programmes, access course material and know what to do next.",
      "Guide participants from registration to their first course and give administrators a clear view of each enrolment.",
      "Bring assessments and progress into one view so coordinators can see who has completed a course and who needs support.",
    ],
    "professional-services": [
      "Keep requests, client history and next steps together so your team can pick up work with context.",
      "Make owners, deadlines and approvals visible when work moves between teams.",
      "See what’s active, what’s waiting and where capacity is needed.",
    ],
    healthcare: [
      "Give authorized teams a clearer view of relevant information and activity.",
      "Connect existing systems around the information your team needs to share and review.",
      "Bring service activity and resource needs into reports teams can use for planning.",
    ],
    "financial-services": [
      "Bring relevant inputs into one view so teams can review risks and document decisions.",
      "Make requests, approvals and handoffs easier to follow across customer and internal workflows.",
      "Reduce time spent assembling reports by connecting the data behind them.",
    ],
    "public-sector": [
      "Give people a clearer way to find services, submit requests and see what happens next.",
      "Organize how teams collect, review and share the information they rely on.",
      "Make the status and owner of each request easier to see as it moves through departments.",
    ],
    "retail-ecommerce": [
      "Connect the online catalogue and order journey to the tools your team uses to run the store.",
      "Give sales and support teams a shared view of customer history and open requests.",
      "See how customers discover, buy and return across channels.",
    ],
    "energy-utilities": [
      "Give operations teams a shared view of asset status and issues that need attention.",
      "Use service history and priorities to plan work and hand it over with clear context.",
      "Organize operating and sustainability data for clearer internal reporting.",
    ],
    "logistics-transport": [
      "Bring vehicle activity, assignments and exceptions into one view for dispatchers.",
      "Keep routes, scheduled stops and updates visible to the people coordinating deliveries.",
      "Track service status and delays so the team can respond and keep customers informed.",
    ],
    "consumer-luxury": [
      "Connect customer and sales data so teams can understand how people discover and buy from the brand.",
      "Create a clear path from product discovery to purchase or enquiry.",
      "Coordinate campaign work, approvals and reporting across your team.",
    ],
  },
  fr: {
    "real-estate": ["Regroupez les biens, les demandes et les dossiers clients pour repérer les relances à faire.", "Retrouvez les échanges passés et les prochaines étapes avant un appel ou une visite.", "Suivez l’étape, le responsable et la prochaine action de chaque opportunité."],
    "education-training": ["Donnez aux apprenants un espace pour trouver les programmes, consulter les cours et connaître la suite.", "Accompagnez les participants de l’inscription au premier cours et permettez à votre équipe de suivre chaque dossier.", "Regroupez les évaluations et les progrès pour repérer les parcours terminés et les besoins d’accompagnement."],
    "professional-services": ["Regroupez les demandes et l’historique client pour reprendre un dossier avec le bon contexte.", "Rendez les responsables, les échéances et les validations visibles entre les équipes.", "Repérez les travaux en cours, les blocages et les besoins de ressources."],
    healthcare: ["Donnez aux équipes autorisées une vue plus claire des informations utiles et de l’activité.", "Reliez les outils existants autour des informations à partager et à examiner.", "Regroupez l’activité et les besoins de ressources pour faciliter la planification."],
    "financial-services": ["Regroupez les données utiles pour examiner les risques et documenter les décisions.", "Facilitez le suivi des demandes, des validations et des transferts de dossiers.", "Reliez les données qui alimentent vos rapports pour réduire le travail de préparation."],
    "public-sector": ["Aidez les usagers à trouver un service, déposer une demande et connaître la suite.", "Organisez la collecte, la validation et le partage des informations entre équipes.", "Rendez visibles l’état et le responsable de chaque demande entre les services."],
    "retail-ecommerce": ["Reliez le catalogue et les commandes en ligne aux outils de gestion de la boutique.", "Partagez l’historique des clients et les demandes en cours entre vente et assistance.", "Comprenez comment vos clients découvrent, achètent et reviennent sur vos différents canaux."],
    "energy-utilities": ["Suivez l’état des équipements et les incidents qui nécessitent une intervention.", "Planifiez les opérations à partir de l’historique des interventions et des priorités.", "Organisez les données d’exploitation et de durabilité pour faciliter le reporting."],
    "logistics-transport": ["Regroupez l’activité des véhicules, les affectations et les incidents.", "Partagez les itinéraires, les arrêts prévus et les mises à jour avec les équipes de coordination.", "Suivez les prestations et les retards pour informer les clients et réagir."],
    "consumer-luxury": ["Reliez les données clients et commerciales pour mieux comprendre le parcours d’achat.", "Facilitez le passage de la découverte d’un produit à l’achat ou à la prise de contact.", "Coordonnez les campagnes, les validations et le reporting entre équipes."],
  },
  ar: {
    "real-estate": ["اجمع العقارات والاستفسارات وسجلات العملاء لتحديد فرص المتابعة.", "راجع المحادثات السابقة والخطوات المتفق عليها قبل الاتصال أو الزيارة.", "تابع مرحلة كل فرصة والمسؤول عنها والخطوة التالية."],
    "education-training": ["امنح المتعلمين مكانًا للعثور على البرامج والوصول إلى الدروس ومعرفة الخطوة التالية.", "سهّل انتقال المشاركين من التسجيل إلى أول درس وأتح لفريقك متابعة كل طلب.", "اجمع نتائج التقييم والتقدم لمعرفة من أكمل الدورة ومن يحتاج إلى دعم."],
    "professional-services": ["اجمع الطلبات وسجل العملاء ليسهل على الفريق استكمال العمل.", "وضّح المسؤوليات والمواعيد والموافقات عند انتقال العمل بين الفرق.", "تابع الأعمال الجارية والمهام المتوقفة والموارد المطلوبة."],
    healthcare: ["امنح الفرق المخوّلة رؤية أوضح للمعلومات المهمة والنشاط.", "اربط الأدوات القائمة حول المعلومات التي يحتاج الفريق إلى مشاركتها ومراجعتها.", "اجمع بيانات نشاط الخدمات واحتياجات الموارد لتسهيل التخطيط."],
    "financial-services": ["اجمع مدخلات العمل اللازمة لمراجعة المخاطر وتوثيق القرارات.", "سهّل متابعة الطلبات والموافقات وانتقال الملفات بين الفرق.", "اربط البيانات التي تستند إليها التقارير لتقليل وقت إعدادها."],
    "public-sector": ["ساعد المستفيدين في العثور على الخدمات وتقديم الطلبات ومعرفة الخطوة التالية.", "نظّم جمع المعلومات ومراجعتها ومشاركتها بين الفرق.", "وضّح حالة كل طلب والمسؤول عنه أثناء انتقاله بين الإدارات."],
    "retail-ecommerce": ["اربط المنتجات والطلبات عبر الإنترنت بالأدوات التي يدير بها الفريق المتجر.", "امنح فرق المبيعات والدعم رؤية مشتركة لسجل العملاء والطلبات المفتوحة.", "افهم كيف يكتشف العملاء المنتجات ويشترون ويعودون عبر قنوات البيع."],
    "energy-utilities": ["تابع حالة الأصول والمشكلات التي تتطلب تدخلًا.", "خطّط للصيانة بناءً على سجل التدخلات والأولويات.", "نظّم بيانات التشغيل والاستدامة لتسهيل إعداد التقارير."],
    "logistics-transport": ["اجمع نشاط المركبات والتوزيع والمشكلات في مكان واحد.", "شارك المسارات والتوقفات المجدولة والتحديثات مع فرق التنسيق.", "تابع حالة الخدمات والتأخير حتى يتمكن الفريق من التصرف وإبلاغ العملاء."],
    "consumer-luxury": ["اربط بيانات العملاء والمبيعات لفهم رحلة الشراء.", "سهّل انتقال العميل من اكتشاف المنتج إلى الشراء أو الاستفسار.", "نسّق الحملات والموافقات والتقارير بين فرق العمل."],
  },
};
