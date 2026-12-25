import Link from "next/link";
import { DotCta } from "@/components/ui/DotCta";
import { journalArticles } from "@/site/journal";

function Arrow() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M8 6h10v10" /></svg>;
}

export function JournalShowcase() {
  return (
    <section className="hva-journal" aria-labelledby="journal-title">
      <header className="hva-journal__header">
        <h2 id="journal-title">Notes from H.V.A.</h2>
        <p>Project stories and practical insights from the Hive Vault Arc team.</p>
        <DotCta href="/blogs">Read all</DotCta>
      </header>
      <div className="hva-journal__grid">
        {journalArticles.map((article, index) => (
          <Link key={article.slug} href={`/blogs/${article.slug}`} className={index === 0 ? "hva-journal__card hva-journal__featured" : "hva-journal__card hva-journal__compact"}>
            <div className="hva-journal__image"><img src={article.image} alt={article.imageAlt} loading="lazy" /></div>
            <div className="hva-journal__content">
              <div className="hva-journal__meta"><span>{article.category}</span><span>{article.label}</span></div>
              <div className="hva-journal__title">
                <h3>{article.title}</h3>
                {index === 0 && <p>{article.summary}</p>}
              </div>
              <div className="hva-journal__footer">
                <div className="hva-journal__author">
                  {article.avatar
                    ? <img src={article.avatar} alt="" width="32" height="32" loading="lazy" />
                    : <span className="hva-journal__initials" aria-hidden="true">{article.author.split(" ").map(part => part[0]).join("")}</span>}
                  <div><strong>{article.author}</strong><small>{article.role}</small></div>
                </div>
                  <span className="hva-journal__arrow"><Arrow /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
