import { FaqItem } from "@/components/interactive/Forms";
import type { Locale } from "@/site/navigation-content";

const questions = [
  { question: "How does a project with H.V.A start?", answer: "We start with a conversation about your goals, current tools and the challenges your team faces. From there, we define the scope and agree on the next steps." },
  { question: "What should we prepare before the first call?", answer: "A short description of your business, the problem you want to solve and any existing workflows or tools is enough to get started." },
  { question: "How long does a digital project take?", answer: "Timing depends on the features, integrations and review needs. We outline the milestones and expected timeline when we scope the project." },
  { question: "Who will work with our team?", answer: "You’ll work with the H.V.A team responsible for your project, with regular opportunities to review progress and share feedback." },
  { question: "How is project pricing calculated?", answer: "We base pricing on the agreed scope, including the work required for design, development and integrations. Any ongoing support is scoped separately." },
  { question: "Can we manage the system after launch?", answer: "Yes. We plan the handover around your team’s needs and provide guidance on using the tools. We can also discuss ongoing maintenance and support." },
];

const translations = {
  fr: {
    title: "Questions fréquentes", intro: "Ce qu’il faut savoir pour travailler avec H.V.A, du premier échange au lancement et au support.",
    questions: [
      ["Comment démarre un projet avec H.V.A ?", "Nous échangeons sur vos objectifs, vos outils et les difficultés de votre équipe, puis définissons ensemble le périmètre et les prochaines étapes."],
      ["Que préparer avant le premier échange ?", "Une courte description de votre activité, du problème à résoudre et de vos outils actuels suffit pour commencer."],
      ["Combien de temps dure un projet numérique ?", "Le délai dépend des fonctionnalités, des intégrations et des validations. Nous précisons les étapes lors du cadrage."],
      ["Qui travaillera avec notre équipe ?", "Vous travaillerez avec l’équipe H.V.A chargée du projet, avec des points réguliers pour partager vos retours."],
      ["Comment le prix est-il calculé ?", "Le prix dépend du périmètre convenu et du travail de conception, de développement et d’intégration. Le support est défini séparément."],
      ["Pouvons-nous gérer le système après le lancement ?", "Oui. Nous prévoyons une passation adaptée à votre équipe et pouvons discuter de la maintenance et du support."],
    ],
  },
  ar: {
    title: "الأسئلة الشائعة", intro: "ما تحتاج إلى معرفته عن العمل مع H.V.A من أول محادثة حتى الإطلاق والدعم.",
    questions: [
      ["كيف يبدأ المشروع مع H.V.A؟", "نبدأ بمناقشة أهدافك وأدواتك والتحديات التي يواجهها فريقك، ثم نتفق على نطاق العمل والخطوات التالية."],
      ["ماذا نحضر قبل المحادثة الأولى؟", "يكفي وصف مختصر لنشاطك والمشكلة التي تريد حلها والأدوات الحالية للبدء."],
      ["كم يستغرق المشروع الرقمي؟", "تعتمد المدة على الميزات والتكاملات والمراجعات. نحدد المراحل والجدول المتوقع عند تحديد نطاق المشروع."],
      ["من سيعمل مع فريقنا؟", "ستعمل مع فريق H.V.A المسؤول عن المشروع، مع مراجعات منتظمة لتبادل الملاحظات."],
      ["كيف تُحسب تكلفة المشروع؟", "نحدد السعر وفق نطاق العمل المتفق عليه في التصميم والتطوير والتكامل. ويُحدد الدعم المستمر بشكل منفصل."],
      ["هل يمكننا إدارة النظام بعد الإطلاق؟", "نعم. نخطط لتسليم يناسب فريقك ونوفر إرشادات للاستخدام، ويمكننا مناقشة الصيانة والدعم."],
    ],
  },
};

export function HomeFaq({ locale = "en" }: { locale?: Locale }) {
  const translation = locale === "en" ? null : translations[locale];
  return (
    <section className="home-faq" aria-labelledby="questions-answered" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="home-faq__heading" data-reveal="">
        <h2 id="questions-answered">{translation ? translation.title : <>Questions, <span>answered.</span></>}</h2>
        <p>{translation?.intro ?? "What to know about working with H.V.A, from the first conversation to launch and support."}</p>
      </div>
      <div className="home-faq__list" data-reveal="">
        {(translation ? translation.questions.map(([question, answer]) => ({ question, answer })) : questions).map(({ question, answer }) => (
          <FaqItem key={question} question={question} answer={answer} template />
        ))}
      </div>
    </section>
  );
}
