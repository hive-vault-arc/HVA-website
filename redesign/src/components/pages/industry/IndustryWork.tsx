import type { industryVisuals } from "@/site/industry-pages";

export function IndustryWork({ visual, projectName, projectImageLabel, heading, work, notes }: {
  visual: (typeof industryVisuals)[string];
  projectName?: string;
  projectImageLabel: string;
  heading: string;
  work: readonly string[];
  notes: readonly string[];
}) {
  return <>
    <div className="hva-editorial__wrap industry-detail__gallery">
      <figure className="industry-detail__visual" data-project={Boolean(projectName)}>
        <img src={`/media/${visual.primary}`} alt={projectName ? projectImageLabel : ""} decoding="async" />
        {projectName && <figcaption>{projectName}</figcaption>}
      </figure>
      <div className="industry-detail__visual industry-detail__visual--secondary">
        <img src={`/media/${visual.secondary}`} alt="" loading="lazy" decoding="async" />
      </div>
    </div>

    <section className="hva-editorial__wrap industry-detail__section" aria-labelledby="industry-work">
      <h2 id="industry-work">{heading}</h2>
      <ul className="industry-detail__work">
        {work.map((work, i) => <li key={work}>
          <h3>{work}</h3>
          <p>{notes[i]}</p>
        </li>)}
      </ul>
    </section>
  </>;
}
