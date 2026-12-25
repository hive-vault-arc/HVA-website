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
import { IndustryWork } from "./industry/IndustryWork";
import { RelatedIndustries } from "./industry/RelatedIndustries";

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

    <IndustryWork visual={visual} projectName={example?.title} projectImageLabel={t.projectImage} heading={t.work} work={detail.work} notes={notes} />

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

    <RelatedIndustries related={visual.related} locale={locale} names={names} heading={t.more} all={t.all} />
  </article>;
}
