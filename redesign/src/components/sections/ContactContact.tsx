import type { CSSProperties } from "react";
import { ContactHeader } from "./recovered/contact/ContactHeader";
import { ContactDesktop } from "./recovered/contact/ContactDesktop";
import { ContactTablet } from "./recovered/contact/ContactTablet";
import { ContactMobile } from "./recovered/contact/ContactMobile";

export function ContactContact() { return (<div data-origin-name={"Contact"} className={"origin-1wv8pyc"}>
<ContactHeader />
<ContactDesktop />
<ContactTablet />
<ContactMobile />
<div data-origin-name={"Background"} className={"origin-1uiyfio"}><div className={"origin-13yq0eq-container"}><div className={"ssr-variant"}><div aria-hidden={"true"} style={{"position":"relative","width":"100%","height":"100%","overflow":"hidden","pointerEvents":"none"} as unknown as CSSProperties}><div style={{"position":"absolute","inset":"0","background":"radial-gradient(60% 45% at 95% 120%, rgba(138, 143, 90, 0.4), transparent 70%), rgba(0, 0, 0, 1)"} as unknown as CSSProperties}></div></div></div></div></div>
</div>); }
