"use client";

import { Children, cloneElement, isValidElement, type ReactNode } from "react";

export function LogoTicker({ children }: { children: ReactNode }) {
  return <ul className="logo-ticker-list">
    {children}
    {Children.map(children, child => isValidElement<{ "aria-hidden"?: boolean; className?: string }>(child)
      ? cloneElement(child, { "aria-hidden": true, className: (child.props.className || "") + " logo-ticker-copy" })
      : child)}
  </ul>;
}
