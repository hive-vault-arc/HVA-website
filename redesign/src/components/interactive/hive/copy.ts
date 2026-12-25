export const copy = {
  en: { ask: "Ask Hive", intro: "Ask about H.V.A services, projects or working with us.", placeholder: "Type your question…", send: "Send", close: "Close Ask Hive", top: "Back to top", unavailable: "Live AI is unavailable. Here are some useful links.", error: "I couldn’t get a reply. Please try again.", you: "You", quick: "Quick links", thinking: "Thinking…" },
  fr: { ask: "Ask Hive", intro: "Posez une question sur les services ou projets H.V.A.", placeholder: "Votre question…", send: "Envoyer", close: "Fermer Ask Hive", top: "Retour en haut", unavailable: "L’IA en direct est indisponible. Voici des liens utiles.", error: "La réponse est indisponible. Réessayez.", you: "Vous", quick: "Liens utiles", thinking: "Réflexion…" },
  ar: { ask: "اسأل Hive", intro: "اسأل عن خدمات ومشاريع H.V.A أو العمل معنا.", placeholder: "اكتب سؤالك…", send: "إرسال", close: "إغلاق المساعد", top: "العودة إلى الأعلى", unavailable: "المساعد المباشر غير متاح. إليك روابط مفيدة.", error: "تعذر الحصول على رد. حاول مجددًا.", you: "أنت", quick: "روابط سريعة", thinking: "جارٍ التفكير…" },
};
export type Message = { role: "user" | "assistant"; content: string };
export const prompts = {
  en: ["Explore your services", "Show me your projects", "How can we work together?"],
  fr: ["Découvrir vos services", "Voir vos projets", "Comment travailler ensemble ?"],
  ar: ["استكشف خدماتكم", "أرني مشاريعكم", "كيف نعمل معًا؟"],
};
export const chatCaption = { en: "H.V.A website assistant", fr: "Assistant du site H.V.A", ar: "مساعد موقع H.V.A" };
export const welcome = { en: "Hello. How can I help?", fr: "Bonjour. Comment puis-je vous aider ?", ar: "مرحبًا، كيف يمكنني مساعدتك؟" };
export const suggestions = { en: "Choose a starting point", fr: "Choisissez un point de départ", ar: "اختر نقطة بداية" };
export const messageLabel = { en: "Message Ask Hive", fr: "Message à Ask Hive", ar: "رسالة إلى Hive" };
