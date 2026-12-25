import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { DirectoryDetail } from "@/components/pages/DirectoryDetail";
import { industries } from "@/site/navigation";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return industries.map(({ id }) => ({ slug: id })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const match = industries.find(i => i.id === slug);
  return match ? { title: match.title + " | Hive Vault Arc", description: match.description } : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!industries.some(i => i.id === slug)) notFound();
  return <SiteFrame scope="hva-editorial-page" mainClass=""><DirectoryDetail kind="industries" slug={slug} /></SiteFrame>;
}
