import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { localHref, type Locale, type NavGroup } from "@/site/navigation-content";

const projectLogos: Record<string, string> = {
  "/case-studies/immoworld": "immoworld-icon-color.png",
  "/case-studies/alwissam": "alwissam-arabic-icon-color.png",
  "/case-studies/premium-advice": "premium-advice-a-icon-color.png",
  "/case-studies/tarik-rami": "tarik-rami-r-icon-color.png",
};
const projectPreviews: Record<string, string> = {
  "/case-studies/immoworld": "/media/partners/immoworld-workspace.webp",
  "/case-studies/premium-advice": "/media/partners/premium-academy.webp",
  "/case-studies/tarik-rami": "/media/partners/tarik-workspace.webp",
};

export function ProjectMenuCards({ group, locale, close }: { group: NavGroup; locale: Locale; close: () => void }) {
  const href = (path: string) => localHref(path, locale);
  return <div className="hva-nav-projects">
    {group.links.map(item => <Link key={item.href} className="hva-nav-project-card" href={href(item.href)} onClick={close}>
      <img className="hva-nav-project-cover" src={projectPreviews[item.href] ?? item.image ?? group.image} alt="" />
      <span className="hva-nav-project-meta">
        {projectLogos[item.href] && <img src={`/media/partners/${projectLogos[item.href]}`} alt="" />}
        <span><strong>{item.label}</strong><small>{item.description}</small></span>
        <ArrowUpRight />
      </span>
    </Link>)}
  </div>;
}
