import Link from "next/link";
import { DotCta } from "@/components/ui/DotCta";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { StudioStatus } from "@/components/interactive/Forms";
import { RibbonGallery } from "@/components/motion/Artwork";
import { PartnerLogoStrip } from "@/components/interactive/PartnerLogoStrip";
import { localHref, type Locale } from "@/site/navigation-content";

const heroCopy = {
  en: { title: "Digital solutions built around", emphasis: "the way your business works.", intro: "H.V.A builds websites, apps, CRMs and automated workflows around your team’s needs. From the first conversation through design, development and launch, we stay involved with ongoing support as your business grows.", book: "Book a call", work: "Our Work" },
  fr: { title: "Des solutions numériques adaptées", emphasis: "au fonctionnement de votre entreprise.", intro: "H.V.A crée des sites, applications, CRM et workflows automatisés adaptés aux besoins de votre équipe. De la première conversation à la conception, au développement et au lancement, nous assurons aussi un support continu à mesure que votre entreprise évolue.", book: "Prendre rendez-vous", work: "Nos projets" },
  ar: { title: "حلول رقمية مصممة لتناسب", emphasis: "طريقة عمل شركتك.", intro: "تطوّر H.V.A مواقع وتطبيقات وأنظمة إدارة العملاء وأتمتة سير العمل وفق احتياجات فريقك. نرافقك من المحادثة الأولى عبر التصميم والتطوير والإطلاق، ونواصل تقديم الدعم مع نمو أعمالك.", book: "احجز مكالمة", work: "أعمالنا" },
};

const reviewLabels = {
  en: { trusted: "Trusted by our clients", link: "View reviews on Google" },
  fr: { trusted: "La confiance de nos clients", link: "Voir les avis sur Google" },
  ar: { trusted: "بثقة عملائنا", link: "عرض التقييمات على Google" },
};

export function HomeHero({ locale = "en" }: { locale?: Locale }) {
  const copy = heroCopy[locale];
  return <section className="home-hero" aria-labelledby="home-hero-title">
    <div className="home-hero__ribbon home-hero__ribbon--left"><RibbonGallery side="left" /></div>
    <div className="home-hero__ribbon home-hero__ribbon--right"><RibbonGallery side="right" /></div>
    <div className="home-hero__content">
      <div className="home-hero__status"><StudioStatus locale={locale} /></div>
      <h1 id="home-hero-title">{copy.title}<br className="home-hero__break" /> <span>{copy.emphasis}</span></h1>
      <p className="home-hero__subtitle">{copy.intro}</p>
      <div className="home-hero__actions">
        <DotCta href={localHref("/contact", locale)}>{copy.book}</DotCta>
        <Link className="home-hero__secondary" href={localHref("/work", locale)}>{copy.work} <span aria-hidden="true"><ArrowUpRight /></span></Link>
      </div>
      <a className="home-hero__google" href="https://www.google.com/maps/search/?api=1&query=Hive%20Vault%20Arc%20Tangier"
        target="_blank" rel="noopener noreferrer" aria-label={reviewLabels[locale].link}>
        <svg className="home-hero__google-mark" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.7 1.22 9.19 3.6l6.85-6.85C35.9 2.39 30.5 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.73 9.5 24 9.5Z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.47-4.77 7.17l7.68 5.96c4.48-4.14 7.13-10.23 7.13-17.6Z"/>
          <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 0 1 9.75 24c0-1.6.28-3.15.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.86.92 7.51 2.56 10.78l7.97-6.19Z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.92-2.13 15.89-5.81l-7.68-5.96c-2.14 1.45-4.89 2.31-8.21 2.31-6.27 0-11.57-4.22-13.47-9.95l-7.97 6.19C6.51 42.62 14.62 48 24 48Z"/>
        </svg>
        <span className="home-hero__google-copy">
          <span className="home-hero__stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map(star => <svg key={star} viewBox="0 0 24 24" focusable="false"><path d="m12 2 2.95 6.25 6.9.85-5.05 4.85 1.3 6.85L12 17.45l-6.1 3.35 1.3-6.85L2.15 9.1l6.9-.85L12 2Z" /></svg>)}
          </span>
          <span className="home-hero__google-label">{reviewLabels[locale].trusted}</span>
        </span>
      </a>
      <div className="home-trusted">
        <PartnerLogoStrip rows={2} />
      </div>
    </div>
  </section>;
}
