import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { DotCta } from "@/components/ui/DotCta";
import { industries } from "@/site/navigation";
import { localizedDirectoryDetail } from "@/site/directory-translations";
import { industryVisuals, industryWorkNotes } from "@/site/industry-pages";
import { localHref, navCopy, cases, type Locale } from "@/site/navigation-content";
import { projectDetails } from "@/site/project-details";
import { projectTranslations } from "@/site/project-translations";
import { ExpertiseDetail } from "./ExpertisePages";

const labels = {
  en: {
    back: "Back to industries", work: "What we work on", contact: "Discuss your project",
    example: "Related project", view: "View case study", more: "Explore more industries", all: "All industries",
    projectImage: "Platform screenshot",
  },
  fr: {
    back: "Retour aux secteurs", work: "Nos interventions", contact: "Parler de votre projet",
    example: "Projet associé", view: "Voir l’étude de cas", more: "Découvrir d’autres secteurs", all: "Tous les secteurs",
    projectImage: "Capture de la plateforme",
  },
  ar: {
    back: "العودة إلى القطاعات", work: "مجالات العمل", contact: "ناقش مشروعك",
    example: "مشروع ذو صلة", view: "عرض دراسة الحالة", more: "اكتشف قطاعات أخرى", all: "جميع القطاعات",
    projectImage: "لقطة من المنصة",
  },
};

export function DirectoryDetail({ kind, slug, locale = "en" }: { kind: "expertise" | "industries"; slug: string; locale?: Locale }) {
  if (kind === "expertise") return <ExpertiseDetail slug={slug} locale={locale} />;
  const index = industries.findIndex(item => item.id === slug);
  const visual = industryVisuals[slug];
  if (index < 0 || !visual) return null;

  const detail = localizedDirectoryDetail(slug, locale);
  const notes = industryWorkNotes[locale][slug];
  const t = labels[locale];
  const href = (path: string) => localHref(path, locale);
  const names = navCopy(locale).industries;
  const example = cases.find(project => project.slug === detail.example);
  const story = example && (locale === "en" ? projectDetails[example.slug] : projectTranslations[locale][example.slug]);

  return <article className="hva-editorial industry-detail" dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
    <header className="hva-editorial__head hva-editorial__wrap industry-detail__head">
      <Link className="hva-editorial__back" href={href("/industries")}>
        <span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span>{t.back}
      </Link>
      <h1>{names[index]}</h1>
      <div className="industry-detail__intro">
        <p className="hva-editorial__lead">{detail.intro}</p>
        <DotCta href={href("/contact")}>{t.contact}</DotCta>
      </div>
    </header>

    <div className="hva-editorial__wrap industry-detail__gallery">
      <figure className="industry-detail__visual" data-project={Boolean(example)}>
        <img src={`/media/${visual.primary}`} alt={example ? t.projectImage : ""} decoding="async" />
        {example && <figcaption>{example.title}</figcaption>}
      </figure>
      <div className="industry-detail__visual industry-detail__visual--secondary">
        <img src={`/media/${visual.secondary}`} alt="" loading="lazy" decoding="async" />
      </div>
    </div>

    <section className="hva-editorial__wrap industry-detail__section" aria-labelledby="industry-work">
      <h2 id="industry-work">{t.work}</h2>
      <ul className="industry-detail__work">
        {detail.work.map((work, i) => <li key={work}>
          <h3>{work}</h3>
          <p>{notes[i]}</p>
        </li>)}
      </ul>
    </section>

    {example && story && <section className="hva-editorial__wrap industry-detail__example" aria-labelledby="industry-project">
      <h2 id="industry-project">{t.example}</h2>
      <div className="industry-detail__example-copy">
        <h3>{example.title}</h3>
        <p>{story.context}</p>
        <Link className="hva-editorial__link industry-detail__text-link" href={href(`/case-studies/${example.slug}`)}>
          {t.view}<ArrowUpRight />
        </Link>
      </div>
    </section>}

    <section className="hva-editorial__wrap industry-detail__section" aria-labelledby="industry-related">
      <div className="industry-detail__related-head">
        <h2 id="industry-related">{t.more}</h2>
        <Link className="hva-editorial__link industry-detail__text-link" href={href("/industries")}>
          {t.all}<ArrowUpRight />
        </Link>
      </div>
      <ul className="industry-detail__related">
        {visual.related.map(id => {
          const relatedIndex = industries.findIndex(item => item.id === id);
          const relatedDetail = localizedDirectoryDetail(id, locale);
          return <li key={id}>
            <Link className="industry-detail__card" href={href(`/industries/${id}`)}>
              <img src={`/media/${industryVisuals[id].primary}`} alt="" loading="lazy" decoding="async" />
              <h3>{names[relatedIndex]}<ArrowUpRight /></h3>
              <p>{relatedDetail.intro}</p>
            </Link>
          </li>;
        })}
      </ul>
    </section>
  </article>;
}
