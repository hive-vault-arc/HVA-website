import Link from "next/link";
import { WorkCardFibers } from "@/components/interactive/WorkCardFibers";
import styles from "./SelectedProjectsList.module.css";

const projects = [
  { client: "Immoworld", project: "Real estate CRM", year: "2026", palette: "immoworld", href: "/blogs/immoworld-crm-from-enquiry-to-visit" },
  { client: "ALWISSAM", project: "Business website", year: "2025", palette: "alwissam", href: "/work" },
  { client: "Premium Advice", project: "Learning platform", year: "2025", palette: "premium", href: "/work" },
] as const;

export function SelectedProjectsList() {
  return (
    <div className={styles.list}>
      <div className={styles.header} aria-hidden="true">
        <span>Client</span><span>Project</span><span>Year</span>
      </div>
      {projects.map(({ client, project, year, palette, href }) => (
        <Link key={client} href={href} className={styles.row}>
          <div className={styles.client}>
            <div className={styles.preview} aria-hidden="true"><WorkCardFibers palette={palette} /></div>
            <span>{client}</span>
          </div>
          <span className={styles.project}>{project}</span>
          <span className={styles.year}>{year}</span>
        </Link>
      ))}
    </div>
  );
}
