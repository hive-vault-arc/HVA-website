import type { ReactNode } from "react";
import { ClosingCall } from "./ClosingCall";
import { HvaFooter } from "./HvaFooter";
import { SvgDefinitions } from "./SvgDefinitions";

export function SiteFrame({ scope, stylesheet, mainClass, children }: {
  scope: string; stylesheet?: string; mainClass: string; children: ReactNode;
}) {
  return <>
    {stylesheet && <link rel="stylesheet" href={stylesheet} precedence="route" />}
    <div id="main" className={scope}>
      <div className="origin-0lGgz origin-sm7jle">
        <main className={mainClass} style={{ minHeight: "100vh", width: "auto", display: "contents" }}>{children}</main>
        <ClosingCall />
        <HvaFooter />
      </div>
      <SvgDefinitions />
    </div>
  </>;
}
