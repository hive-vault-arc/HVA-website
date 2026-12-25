import { notFound, permanentRedirect } from "next/navigation";
import { LocalizedPage } from "@/components/pages/LocalizedPage";
import { cases } from "@/site/navigation-content";
import { journalArticles } from "@/site/journal";
import { HvaFooter } from "@/components/layout/HvaFooter";
import { SvgDefinitions } from "@/components/layout/SvgDefinitions";
import { expertise, industries } from "@/site/navigation";

type Props = { params: Promise<{ locale: string; segments?: string[] }> };
export default async function Page({ params }: Props) {
  const { locale, segments = [] } = await params;
  if (locale !== "fr" && locale !== "ar") notFound();
  const [section, slug, ...rest] = segments;
  if (section === "case-studies" && !slug) permanentRedirect(`/${locale}/work`);
  if (rest.length || (section && !["expertise", "industries", "studio", "work", "case-studies", "blogs", "contact", "legal"].includes(section))) notFound();
  if (slug && (
    section === "case-studies" ? !cases.some(item => item.slug === slug) :
    section === "blogs" ? !journalArticles.some(item => item.slug === slug) :
    section === "expertise" ? !expertise.some(item => item.id === slug) :
    section === "industries" ? !industries.some(item => item.id === slug) :
    section === "legal" ? !["privacy-policy", "terms-of-service"].includes(slug) : true
  )) notFound();
  const framed = (section === "expertise" || section === "industries") && !slug;
  return <><LocalizedPage locale={locale} segments={segments} />{!framed && <><HvaFooter locale={locale} /><SvgDefinitions /></>}</>;
}
