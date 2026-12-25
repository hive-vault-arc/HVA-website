import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { Insights } from "@/components/pages/Insights";
import { journalArticles } from "@/site/journal";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return journalArticles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find(a => a.slug === slug);
  return article ? { title: article.title + " | Hive Vault Arc", description: article.summary } : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!journalArticles.some(a => a.slug === slug)) notFound();
  return <SiteFrame scope="hva-editorial-page" mainClass=""><Insights slug={slug} /></SiteFrame>;
}
