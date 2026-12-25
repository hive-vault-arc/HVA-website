import Link from "next/link";
import { journalArticles } from "@/site/journal";
import { localizedArticle } from "@/site/journal-translations";
import { localHref, type Locale } from "@/site/navigation-content";

const labels = {
  en: { title: "Insights", intro: "Project stories and practical notes on technology, operations and digital work.", all: "All insights", related: "More insights", back: "All insights" },
  fr: { title: "Perspectives", intro: "Des projets et des notes pratiques sur la technologie et les opérations.", all: "Toutes les perspectives", related: "Autres perspectives", back: "Toutes les perspectives" },
  ar: { title: "الرؤى", intro: "قصص مشاريع وملاحظات عملية عن التكنولوجيا والعمليات والعمل الرقمي.", all: "كل الرؤى", related: "المزيد من الرؤى", back: "كل الرؤى" },
};

export function Insights({ slug, locale = "en" }: { slug?: string; locale?: Locale }) {
  const t = labels[locale];
  const href = (path: string) => localHref(path, locale);
  const original = journalArticles.find(a => a.slug === slug);
  const article = original && localizedArticle(original, locale);
  if (slug && !article) return null;
  if (article) return <article className="hva-editorial hva-article-detail" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <header className="hva-editorial__head hva-editorial__wrap">
      <Link className="hva-editorial__back" href={href("/blogs")}>← {t.back}</Link>
      <p className="hva-editorial__eyebrow">{article.category} / {article.label}</p>
      <h1>{article.title}</h1><p className="hva-editorial__lead">{article.summary}</p>
      <dl className="hva-editorial__meta"><div><dt>Author</dt><dd>{article.author} · {article.role}</dd></div></dl>
    </header>
    <div className="hva-editorial__media"><img src={article.image} alt={article.imageAlt} /></div>
    <div className="hva-editorial__wrap">
      {article.sections.map(s => <section className="hva-editorial__row" key={s.heading} data-reveal="">
        <h2>{s.heading}</h2><div><p>{s.text}</p></div>
      </section>)}
      {article.source && <p><a className="hva-editorial__link" href={article.source}>Read the original Hive Vault Arc article ↗</a></p>}
      <section className="hva-editorial__related"><h2>{t.related}</h2>
        <InsightCards locale={locale} exclude={slug} />
        <Link className="hva-editorial__link" href={href("/blogs")}>← {t.back}</Link>
      </section>
    </div>
  </article>;
  return <div className="hva-editorial hva-insights" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
    <header className="hva-editorial__head hva-editorial__wrap"><h1>{t.title}</h1><p className="hva-editorial__lead">{t.intro}</p></header>
    <section className="hva-editorial__wrap"><InsightCards locale={locale} /></section>
  </div>;
}

function InsightCards({ locale, exclude }: { locale: Locale; exclude?: string }) {
  return <div className="hva-editorial__cards hva-editorial__insight-cards">
    {journalArticles.filter(a => a.slug !== exclude).map(a => localizedArticle(a, locale)).map(a => <Link key={a.slug} href={localHref("/blogs/" + a.slug, locale)}>
      <img src={a.image} alt="" loading="lazy" />
      <small>{a.category} · {a.label}</small>
      <span>{a.title} <span aria-hidden="true">↗</span></span>
      <p>{a.summary}</p>
    </Link>)}
  </div>;
}
