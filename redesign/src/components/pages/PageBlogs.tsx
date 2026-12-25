import { BlogsHero } from "@/components/sections/BlogsHero";
import { BlogsNewest } from "@/components/sections/BlogsNewest";
import { BlogsProcessShelf } from "@/components/sections/BlogsProcessShelf";
import { BlogsIdentityShelf } from "@/components/sections/BlogsIdentityShelf";
import { BlogsPhotographyShelf } from "@/components/sections/BlogsPhotographyShelf";
import { BlogsThinkingShelf } from "@/components/sections/BlogsThinkingShelf";
import { BlogsFaqDesktop } from "@/components/sections/BlogsFaqDesktop";
import { BlogsFaqCompactPhone } from "@/components/sections/BlogsFaqCompactPhone";
import { BlogsFaqCompact } from "@/components/sections/BlogsFaqCompact";
import { SiteFrame } from "@/components/layout/SiteFrame";
export function PageBlogs() { return <SiteFrame scope="origin-route-blogs" stylesheet="/styles/blogs.css" mainClass={"origin-B6UeI origin-r5CEK origin-c4IAd origin-UJZrQ origin-fYRrD origin-1kqml0p"}>
  <BlogsHero />
  <BlogsNewest />
  <BlogsProcessShelf />
  <BlogsIdentityShelf />
  <BlogsPhotographyShelf />
  <BlogsThinkingShelf />
  <BlogsFaqDesktop />
  <BlogsFaqCompactPhone />
  <BlogsFaqCompact />
</SiteFrame>; }
