import { SiteFrame } from "@/components/layout/SiteFrame";
import { Insights } from "@/components/pages/Insights";

export const metadata = { title: "Insights | Hive Vault Arc", description: "Project stories and practical notes from Hive Vault Arc." };
export default function Page() {
  return <SiteFrame scope="hva-editorial-page" mainClass=""><Insights /></SiteFrame>;
}
