import Link from "next/link";
import { DotCta } from "@/components/ui/DotCta";
import { journalArticles } from "@/site/journal";

export function HomeJournal() {
  const [featured, ...rest] = journalArticles.slice(0, 4);
  return <section className="notes-section" aria-labelledby="notes-from-hva">
    <div className="notes-section__wrap">
      <header className="notes-section__header">
        <div><h2 id="notes-from-hva">Notes from H.V.A.</h2><p>Project stories and practical insights from our team.</p></div>
        <DotCta href="/blogs">Read all notes</DotCta>
      </header>
      <div className="notes-section__layout">
        <Link href={`/blogs/${featured.slug}`} className="notes-section__feature">
          <div className="notes-section__image"><img src={featured.image} alt="" loading="lazy" /></div>
          <div className="notes-section__feature-copy">
            <p className="notes-section__meta">{featured.category} · {featured.label}</p>
            <h3>{featured.title} <span aria-hidden="true">↗</span></h3>
            <p>{featured.summary}</p>
          </div>
        </Link>
        <div className="notes-section__list">
          {rest.map(article => <Link key={article.slug} href={`/blogs/${article.slug}`} className="notes-section__item">
            <p className="notes-section__meta">{article.category}</p>
            <h3>{article.title}</h3>
            <span className="notes-section__arrow" aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </div>
    </div>
  </section>;
}
