import { HomeHero } from "@/components/sections/HomeHero";
import { HomeWork } from "@/components/sections/HomeWork";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeProcess } from "@/components/sections/HomeProcess";
import { HomeShowreel } from "@/components/sections/HomeShowreel";
import { HomeApproach } from "@/components/sections/HomeApproach";
import { HomeClientStories } from "@/components/sections/HomeClientStories";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { SiteFrame } from "@/components/layout/SiteFrame";
export function PageHome() { return <SiteFrame scope="origin-route-home" stylesheet="/styles/home.css" mainClass={"origin-emorS origin-Ew7kR origin-c4IAd origin-a3lev origin-AB6di origin-m8e0B origin-7bDrO origin-9ovLk origin-ZtQjD origin-72rtr7"}>
  <HomeHero />
  <HomeWork />
  <HomeServices />
  <HomeApproach />
  <HomeProcess />
  <HomeShowreel />
  <HomeClientStories />
  <HomeFaq />
</SiteFrame>; }
