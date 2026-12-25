"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export function SiteMotion() {
  const pathname = usePathname();
  const router = useRouter();
  const complete = useRef<(() => void) | null>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>('[data-origin-name="Navbar"]');
    if (!navbar) return;
    let previous = Math.max(0, window.scrollY);
    let direction = 0;
    let distance = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const current = Math.max(0, window.scrollY);
      const delta = current - previous;
      previous = current;
      // Route changes can reset scrollY. Keep the persistent header in place
      // while the page snapshot is transitioning.
      if (document.documentElement.classList.contains("site-page-transition")) {
        distance = direction = 0;
        return;
      }
      // Keep keyboard navigation and open menus visible. A pointer click can
      // leave a link focused, so ordinary focus must not prevent hiding.
      const keyboardFocusInNavbar = navbar.querySelector(":focus-visible");
      if (current < 80 || keyboardFocusInNavbar || navbar.querySelector('[aria-expanded="true"]') || document.querySelector("dialog[open]")) {
        navbar.classList.remove("navbar-hidden");
        distance = direction = 0;
        return;
      }
      if (!delta) return;
      const nextDirection = Math.sign(delta);
      distance = direction === nextDirection ? distance + Math.abs(delta) : Math.abs(delta);
      direction = nextDirection;
      if (distance >= 12) {
        if (direction > 0 && navbar.contains(document.activeElement) && document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
        navbar.classList.toggle("navbar-hidden", direction > 0);
      }
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const focus = () => navbar.classList.remove("navbar-hidden");
    navbar.classList.remove("navbar-hidden");
    window.addEventListener("scroll", scroll, { passive: true });
    navbar.addEventListener("focusin", focus);
    return () => {
      window.removeEventListener("scroll", scroll);
      navbar.removeEventListener("focusin", focus);
      cancelAnimationFrame(frame);
      navbar.classList.remove("navbar-hidden");
    };
  }, []);
  useEffect(() => {
    complete.current?.();
    complete.current = null;
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !document.documentElement.classList.contains("site-page-transition")) {
      const page = document.getElementById("main");
      const animation = page?.animate(
        [{ opacity: .72, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      return () => animation?.cancel();
    }
  }, [pathname]);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, position = scrollY, target = scrollY;
    const stop = () => {
      cancelAnimationFrame(frame); frame = 0; last = 0; position = target = scrollY;
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(50, now - last) : 1000 / 60;
      last = now;
      position += (target - position) * (1 - Math.exp(-.065 * 60 * dt / 1000));
      if (Math.abs(target - position) < .35) { position = target; frame = 0; last = 0; }
      else frame = requestAnimationFrame(tick);
      window.scrollTo({ top: position, behavior: "instant" });
    };
    const wheel = (event: WheelEvent) => {
      if (reduced.matches || event.ctrlKey || !event.cancelable || document.body.style.overflow === "hidden" || document.querySelector("dialog[open]")) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
      if (!delta || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      for (const node of event.composedPath()) {
        if (!(node instanceof HTMLElement) || node === document.body || node === document.documentElement) continue;
        const overflow = getComputedStyle(node).overflowY;
        if (/(auto|scroll)/.test(overflow) && node.scrollHeight > node.clientHeight &&
          (delta < 0 ? node.scrollTop > 0 : node.scrollTop + node.clientHeight < node.scrollHeight - 1)) return;
      }
      event.preventDefault();
      if (!frame) position = target = scrollY;
      target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, target + delta));
      if (!frame && Math.abs(target - position) > .35) frame = requestAnimationFrame(tick);
    };
    const scroll = () => { if (!frame) position = target = scrollY; };
    const click = (event: MouseEvent) => {
      stop();
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || url.hash || url.search) return;
      const doc = document as Document & { startViewTransition?: (callback: () => Promise<void>) => unknown };
      if (!doc.startViewTransition) return;
      event.preventDefault(); event.stopPropagation();
      const destination = url.pathname;
      const root = document.documentElement;
      root.classList.add("site-page-transition");
      const transition = doc.startViewTransition(() => new Promise<void>(resolve => {
        complete.current = resolve;
        router.push(destination);
        window.setTimeout(() => { if (complete.current === resolve) { complete.current = null; resolve(); } }, 2500);
      })) as { finished?: Promise<unknown> };
      void transition.finished?.finally(() => root.classList.remove("site-page-transition")).catch(() => {});
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    document.addEventListener("click", click, true);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      complete.current?.(); complete.current = null;
      window.removeEventListener("wheel", wheel); window.removeEventListener("scroll", scroll);
      window.removeEventListener("touchstart", stop); reduced.removeEventListener("change", stop);
      document.removeEventListener("click", click, true);
    };
  }, [router]);
  return null;
}
