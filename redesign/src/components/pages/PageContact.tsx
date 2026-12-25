import { ContactContact } from "@/components/sections/ContactContact";
import { ContactTestimonials } from "@/components/sections/ContactTestimonials";
import { ContactFaqDesktop } from "@/components/sections/ContactFaqDesktop";
import { ContactFaqCompact } from "@/components/sections/ContactFaqCompact";
import { ContactFaqCompactPhone } from "@/components/sections/ContactFaqCompactPhone";
import { SiteFrame } from "@/components/layout/SiteFrame";
export function PageContact() { return <SiteFrame scope="origin-route-contact" stylesheet="/styles/contact.css" mainClass={"origin-KbPEW origin-r5CEK origin-c4IAd origin-UYZ26 origin-fYRrD origin-OJI0r origin-cOzMq origin-a3lev origin-m8e0B origin-7bDrO origin-9ovLk origin-427zlf"}>
  <ContactContact />
  <ContactTestimonials />
  <ContactFaqDesktop />
  <ContactFaqCompact />
  <ContactFaqCompactPhone />
</SiteFrame>; }
