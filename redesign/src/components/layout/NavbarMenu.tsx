"use client";

import Link from "next/link";
import { StudioStatus } from "@/components/interactive/Forms";
import { journalArticles } from "@/site/journal";
import { localizedArticle } from "@/site/journal-translations";
import { siteNavigation, localHref, navCopy, type Locale } from "@/site/navigation-content";

export function NavbarMenu({ close, locale = "en", open }: { close: () => void; locale?: Locale; open: boolean }) {
  const c = navCopy(locale);
  const { primary, secondary } = siteNavigation(locale);
  const [services, projects, about, contact] = primary;
  const [industries, insights, faq] = secondary;
  const links = [{ label: c.home, href: "/" }, services, industries, projects, insights, about, contact, faq];
  const article = journalArticles[0];
  const translated = locale === "en" ? article : localizedArticle(article, locale);
  const legal = {
    en: ["Privacy Policy", "Terms of Service"],
    fr: ["Confidentialité", "Conditions d’utilisation"],
    ar: ["سياسة الخصوصية", "شروط الخدمة"],
  }[locale];
  return <div id="site-navbar-menu" className="navbar-menu-panel" data-open={open} inert={!open} aria-hidden={!open} dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className="navbar-menu-panel__navigation">
      <div className="navbar-menu-panel__meta">
        <span>{c.menu} · 2026</span>
        <StudioStatus locale={locale} />
      </div>
      <nav aria-label={c.menu}>
        {links.map(item => <Link key={item.href} href={localHref(item.href, locale)} onClick={close}>{item.label}</Link>)}
      </nav>
      <div className="navbar-menu-panel__legal">
        <div>
          <Link href={localHref("/legal/privacy-policy", locale)} onClick={close}>{legal[0]}</Link>
          <Link href={localHref("/legal/terms-of-service", locale)} onClick={close}>{legal[1]}</Link>
        </div>
        <span>© Hive Vault Arc</span>
      </div>
    </div>
    <Link className="navbar-menu-panel__article" href={localHref(`/blogs/${article.slug}`, locale)} onClick={close}>
      <img src={article.image} alt="" />
      <div className="navbar-menu-panel__article-body">
        <div className="navbar-menu-panel__article-meta"><span>{article.label}</span></div>
        <h2>{translated.title}</h2>
        <p>{translated.summary}</p>
      </div>
    </Link>
  </div>;
}
