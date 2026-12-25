"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { usePathname } from "next/navigation";
import { FooterVariant1 } from "../layout/FooterVariant1";
import { FooterVariant2 } from "../layout/FooterVariant2";
import { services as serviceList } from "@/site/services";

const services: Record<string, string> = Object.fromEntries(serviceList.map(service => [service.title, service.details]));

export function SiteInteractions() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const previous = useRef<HTMLElement | null>(null);
  const [panel, setPanel] = useState<string | null>(null);
  const [scope, setScope] = useState("");
  const filters = useRef({ search: "", category: "All categories" });

  useEffect(() => {
    if (!panel) return;
    const el = dialog.current;
    if (!el) return;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { if (el.open) el.close(); document.body.style.overflow = overflow; };
  }, [panel]);

  useEffect(() => {
    setPanel(null);
    filters.current = { search: "", category: "All categories" };
  }, [pathname]);

  useEffect(() => {
    const open = (name: string, target: HTMLElement) => {
      previous.current = target;
      if (name === "Menu") setScope(document.getElementById("main")?.className || "");
      setPanel(name);
    };
    const click = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-service-relay]")) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (anchor?.hash && anchor.hash !== "#") {
        const id = decodeURIComponent(anchor.hash.slice(1));
        const heading = [...document.querySelectorAll<HTMLElement>("[id]")].find(el => el.id === id && el.getClientRects().length > 0);
        if (heading) { event.preventDefault(); history.pushState(null, "", anchor.hash); heading.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); return; }
      }
      const share = target.closest<HTMLElement>("[data-share-network]");
      const network = share?.dataset.shareNetwork;
      if (share && network) {
        event.preventDefault();
        const url = window.location.href;
        if (network === "copy") {
          void navigator.clipboard?.writeText(url).then(() => {
            const status = share.querySelector<HTMLElement>('[role="status"]');
            if (status) { status.textContent = "Copied"; window.setTimeout(() => { status.textContent = ""; }, 1800); }
          }).catch(() => {});
        } else {
          const destination = network === "x" ? "https://x.com/intent/post?url=" : "https://www.linkedin.com/sharing/share-offsite/?url=";
          window.open(destination + encodeURIComponent(url), "_blank", "noopener,noreferrer");
        }
        return;
      }
      const menu = target.closest<HTMLElement>('[data-origin-name="Closed"]');
      if (menu && menu.textContent?.trim() === "Menu") { event.preventDefault(); open("Menu", menu); return; }
      const trigger = target.closest<HTMLElement>("[aria-label]");
      const label = trigger?.getAttribute("aria-label") || "";
      if (trigger && services[label]) { event.preventDefault(); open(label, trigger); }
      else if (trigger && label === "Play showreel") { event.preventDefault(); open("Showreel", trigger); }
      else {
        const card = target.closest<HTMLElement>('[data-origin-name="Services Item"]');
        const button = card?.querySelector<HTMLElement>("button[aria-label]");
        const service = button?.getAttribute("aria-label");
        if (button && service && services[service]) { event.preventDefault(); open(service, button); }
      }
    };
    const key = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement;
      if ((event.key === "Enter" || event.key === " ") && el.matches('[aria-label="Play showreel"][role="button"]')) {
        event.preventDefault(); open("Showreel", el); return;
      }
      if ((event.key === "Enter" || event.key === " ") && el.matches('[data-origin-name="Closed"]') && el.textContent?.trim() === "Menu") {
        event.preventDefault(); open("Menu", el);
      }
    };
    const apply = () => {
      const journal = pathname === "/blogs";
      document.querySelectorAll<HTMLElement>('[data-origin-name="Projects Item"], [data-origin-name="Blogs Item"]').forEach((card) => {
        const text = (card.textContent || "").toLowerCase();
        const { search, category } = filters.current;
        const shelf = card.closest<HTMLElement>('[data-origin-name$=" Shelf"]');
        const categoryText = journal && shelf ? (shelf.dataset.originName || "").toLowerCase() : text;
        card.hidden = !text.includes(search.toLowerCase()) || (category !== "All categories" && !categoryText.includes(category.toLowerCase()));
        card.style.display = card.hidden ? "none" : "";
      });
      if (journal) document.querySelectorAll<HTMLElement>('[data-origin-name$=" Shelf"]').forEach(shelf => {
        const active = !!(filters.current.search || filters.current.category !== "All categories");
        const cards = [...shelf.querySelectorAll<HTMLElement>('[data-origin-name="Blogs Item"]')];
        shelf.hidden = active && cards.length > 0 && cards.every(card => card.hidden);
      });
    };
    const search = (e: Event) => { filters.current.search = (e as CustomEvent<string>).detail; apply(); };
    const category = (e: Event) => { filters.current.category = (e as CustomEvent<string>).detail; apply(); };
    const submit = async (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement;
      if (!form.matches("form")) return;
      event.preventDefault();
      const data = new FormData(form);
      const contact = data.has("looking_for");
      const payload = contact ? Object.fromEntries(["name", "email", "looking_for", "budget", "start", "message"].map(k => [k, data.get(k)])) : { email: data.get("Email") || data.get("email") };
      let status = form.querySelector<HTMLElement>(".local-form-status");
      if (!status) { status = document.createElement("p"); status.className = "local-form-status"; status.setAttribute("role", "status"); form.append(status); }
      status.textContent = "Sending…";
      try {
        const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: contact ? "contact" : "newsletter", ...payload }) });
        if (!res.ok) throw new Error("Submission unavailable");
        status.textContent = "Thank you. Your submission was sent."; form.reset();
      } catch { status.textContent = "Submission is unavailable right now. Please email hello@origin.studio."; }
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed"); observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px 12% 0px" });
    const observe = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-reveal]:not(.is-revealed)")) observer.observe(root);
      root.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach(el => observer.observe(el));
    };
    observe(document);
    const mutations = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node instanceof Element) observe(node);
    })));
    mutations.observe(document.body, { childList: true, subtree: true });
    const visibleParallax = new Set<HTMLElement>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      visibleParallax.forEach(container => {
        const media = container.firstElementChild as HTMLElement | null;
        if (!media) return;
        const box = container.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - box.top) / (window.innerHeight + box.height)));
        const offset = reduced.matches ? 0 : (progress - 0.5) * 0.30 * box.height;
        media.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };
    const scheduleParallax = () => { if (!frame) frame = requestAnimationFrame(updateParallax); };
    const parallax = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const container = entry.target as HTMLElement;
        if (entry.isIntersecting) visibleParallax.add(container);
        else visibleParallax.delete(container);
      });
      scheduleParallax();
    }, { rootMargin: "100px" });
    document.querySelectorAll<HTMLElement>('[data-build^="parallax-image"]') .forEach(el => parallax.observe(el));
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax);
    reduced.addEventListener("change", scheduleParallax);
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    document.addEventListener("submit", submit);
    window.addEventListener("collection-search", search);
    window.addEventListener("collection-category", category);
    return () => {
      observer.disconnect(); mutations.disconnect();
      parallax.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleParallax); window.removeEventListener("resize", scheduleParallax);
      reduced.removeEventListener("change", scheduleParallax);
      document.removeEventListener("click", click); document.removeEventListener("keydown", key); document.removeEventListener("submit", submit);
      window.removeEventListener("collection-search", search); window.removeEventListener("collection-category", category);
    };
  }, [pathname]);

  function close() { setPanel(null); requestAnimationFrame(() => previous.current?.focus()); }
  return <dialog ref={dialog} className={panel === "Menu" ? "site-dialog site-menu" : "site-dialog"} onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => {
      if (event.target === dialog.current || (panel === "Menu" && (event.target as Element).closest("a[href^='/']"))) close();
    }}>
    <div className={panel === "Menu" ? "dialog-inner menu-inner" : "dialog-inner"}>
      <button type="button" className="dialog-close" onClick={close} aria-label="Close">×</button>
      {panel === "Menu" ? <div className={scope + " menu-footer"}><div className="origin-0lGgz">
        <FooterVariant1 /><FooterVariant2 />
      </div></div> :
        panel === "Showreel" ? <video controls autoPlay playsInline aria-label="Hive Vault Arc company film" poster="/media/hva-closing-no-cursor.png" src="/media/hva-company-film-52s.mp4" /> :
          <><h2>{panel}</h2><p>{panel ? services[panel] : ""}</p><Link href="/contact" onClick={close}>Book a call <ArrowUpRight /></Link></>}
    </div>
  </dialog>;
}
