import { expertise, industries } from "./navigation";
import { cases, localHref, type Locale } from "./navigation-content";

export const hiveTopics = [
  { id: "services", label: { en: "Explore services", fr: "Découvrir les services", ar: "استكشف الخدمات" }, href: "/expertise", keywords: "service services expertise consulting website app platform site digital conseil خدمات مواقع" },
  { id: "ai", label: { en: "AI & automation", fr: "IA et automatisation", ar: "الذكاء والأتمتة" }, href: "/expertise/ai-automation", keywords: "ai automation automate workflow ia automatisation ذكاء أتمتة" },
  { id: "work", label: { en: "View projects", fr: "Voir les projets", ar: "شاهد المشاريع" }, href: "/work", keywords: "work project projects portfolio case studies crm projects projets réalisations مشاريع" },
  { id: "industries", label: { en: "Explore industries", fr: "Découvrir les secteurs", ar: "استكشف القطاعات" }, href: "/industries", keywords: "industry industries sector sectors immobilier education industries secteurs قطاعات" },
  { id: "contact", label: { en: "Book a call", fr: "Prendre rendez-vous", ar: "احجز مكالمة" }, href: "/contact", keywords: "contact call book price pricing cost quote email phone rendez-vous prix devis اتصال سعر" },
] as const;

export function hiveLinks(question: string, locale: Locale) {
  const q = question.toLowerCase();
  const matching = hiveTopics.filter(topic => topic.keywords.split(" ").some(word => q.includes(word)));
  return (matching.length ? matching : [hiveTopics[0], hiveTopics[4]]).slice(0, 3).map(topic => ({ label: topic.label[locale], href: localHref(topic.href, locale) }));
}

export const hiveContext = [
  "H.V.A (Hive Vault Arc) builds digital products and connects business systems. Contact: contact@hivevaultarc.com. Location: Tangier, Morocco.",
  ...expertise.map(item => `${item.title}: ${item.description}`),
  ...industries.map(item => `${item.title}: ${item.description}`),
  ...cases.map(item => `${item.title} (${item.type}): ${item.summary}`),
].join("\n");
