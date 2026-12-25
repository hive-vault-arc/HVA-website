import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { industries } from "@/site/navigation";
import { localizedDirectoryDetail } from "@/site/directory-translations";
import { industryVisuals } from "@/site/industry-pages";
import { localHref, type Locale } from "@/site/navigation-content";

export function RelatedIndustries({ related, locale, names, heading, all }: {
  related: readonly string[];
  locale: Locale;
  names: readonly string[];
  heading: string;
  all: string;
}) {
  const href = (path: string) => localHref(path, locale);
  return <section className="hva-editorial__wrap industry-detail__section" aria-labelledby="industry-related">
      <div className="industry-detail__related-head">
        <h2 id="industry-related">{heading}</h2>
        <Link className="hva-editorial__link industry-detail__text-link" href={href("/industries")}>
          {all}<ArrowUpRight />
        </Link>
      </div>
      <ul className="industry-detail__related">
        {related.map(id => {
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
    </section>;
}
