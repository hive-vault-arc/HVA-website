import { StudioFacts } from "@/components/sections/StudioFacts";
import { StudioAbout } from "@/components/sections/StudioAbout";
import { StudioProcess } from "@/components/sections/StudioProcess";
import { StudioClients } from "@/components/sections/StudioClients";
import { StudioAwards } from "@/components/sections/StudioAwards";
import { HomeServices } from "@/components/sections/HomeServices";
import { StudioTeam } from "@/components/sections/StudioTeam";
import { StudioFaqDesktop } from "@/components/sections/StudioFaqDesktop";
import { StudioFaqCompactPhone } from "@/components/sections/StudioFaqCompactPhone";
import { StudioFaqCompact } from "@/components/sections/StudioFaqCompact";
import { SiteFrame } from "@/components/layout/SiteFrame";
export function PageStudio() { return <SiteFrame scope="origin-route-studio" stylesheet="/styles/studio.css" mainClass={"origin-5miuD origin-Ew7kR origin-c4IAd origin-a3lev origin-AB6di origin-1eyn06d"}>
  <StudioTeam />
  <StudioAbout />
  <StudioFacts />
  <StudioProcess />
  <StudioClients />
  <StudioAwards />
  <HomeServices />
  <StudioFaqDesktop />
  <StudioFaqCompactPhone />
  <StudioFaqCompact />
</SiteFrame>; }
