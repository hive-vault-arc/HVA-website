import { PageHome } from "@/components/pages/PageHome";
import { ribbonTextures } from "@/components/motion/ribbonGallery";
export const metadata = { title: "Hive Vault Arc | Digital Solutions", description: "H.V.A builds custom websites, apps, CRMs and automated workflows for businesses." };
export default function Page() {
  return <>
    {ribbonTextures.map(file => <link key={file} rel="preload" as="image" href={"/media/" + file} />)}
    <PageHome />
  </>;
}
