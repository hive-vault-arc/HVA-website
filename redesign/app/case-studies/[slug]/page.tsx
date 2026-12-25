import { notFound } from "next/navigation";
import { CaseStudies } from "@/components/pages/CaseStudies";
import { cases } from "@/site/navigation-content";
import type { Metadata } from "next";
export function generateStaticParams() { return cases.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = cases.find(c => c.slug === slug);
  return item ? { title: item.title + " | Hive Vault Arc", description: item.summary } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!cases.some(item => item.slug === slug)) notFound();
  return <CaseStudies slug={slug} />;
}
