import Link from "next/link";
import { TestimonialRail } from "@/components/interactive/TestimonialRail";
import { ClientStoryOrbit } from "@/components/interactive/ClientStoryOrbit";
import GhostFibers from "@/components/interactive/GhostFibers";
import { DotCta } from "@/components/ui/DotCta";

// Project notes are written by H.V.A. The Premium Advice excerpt is translated
// from the signed French testimonial.
const stories = [
  { client: "Immoworld · CRM", author: "Project notes", role: "Hive Vault Arc", image: "6d41421bcb251c6d.jpeg", avatar: "30c888d6de57b5d9.jpg", quote: "Our custom CRM connects leads, properties and visits, giving Immoworld a clearer view of sales activity and team performance.", href: "/blogs/immoworld-crm-from-enquiry-to-visit" },
  { client: "Premium Advice · Training", author: "Client testimonial", role: "Premium Advice & Training · translated from French", image: "e8d4f16d50486acb.jpeg", avatar: "2feed42f5cb9c3ac.jpg", quote: "Our learners now have a smooth experience with courses, quizzes and exams. Our administrators can manage content efficiently.", testimonial: true, href: "/work" },
  { client: "ALWISSAM · Website", author: "Project notes", role: "Hive Vault Arc", image: "4b55bb5747b883cb.jpeg", avatar: "b73d30a496afb703.jpg", quote: "A multilingual website designed to make Hajj and Umrah programs easy to explore and enquiries easy to send.", href: "/work" },
  { client: "Tarik Rami · Immobilier", author: "Project notes", role: "Hive Vault Arc", image: "d4952d18f5354bd0.jpeg", avatar: "f5b9ad3571c43339.jpg", quote: "We connected prospect records, search criteria and visits so the team can see the next action for each property enquiry.", href: "/work" },
  { client: "Immoworld · Reporting", author: "Project notes", role: "Hive Vault Arc", image: "6f898904afd29b13.jpeg", avatar: "01671755ff4e6d00.jpg", quote: "Shared pipeline and activity views help managers spot opportunities that need follow-up.", href: "/blogs/immoworld-crm-from-enquiry-to-visit" },
  { client: "Premium Advice · Learning", author: "Project notes", role: "Hive Vault Arc", image: "68eb222985f385a1.jpeg", avatar: "55fcd607c6c0cb29.jpg", quote: "Students access courses and exams in one space. Administrators can review submissions and track progress.", href: "/work" },
  { client: "Pack Design · Website", author: "Project notes", role: "Hive Vault Arc", quote: "For Pack Design in Belgium, we built a website to present its identity and work clearly to prospective clients." },
  { client: "Trans 4 · Website", author: "Project notes", role: "Hive Vault Arc", quote: "We built a multilingual website for Trans 4 in Tangier, bringing its transport, transit and logistics services together for prospective clients." },
];

const clientLogos: Record<string, string> = {
  Immoworld: "immoworld-icon-color.png",
  "Premium Advice": "premium-advice-a-icon-color.png",
  ALWISSAM: "alwissam-arabic-icon-color.png",
  "Tarik Rami": "tarik-rami-r-icon-color.png",
  "Pack Design": "pack-design-icon-color.png",
  "Trans 4": "trans-4-icon-color.png",
};

function clientLogo(client: string) {
  return clientLogos[client.split(" · ")[0]];
}

const clientThemes: Record<string, string> = {
  Immoworld: "immoworld",
  "Premium Advice": "premium",
  ALWISSAM: "alwissam",
  "Tarik Rami": "tarik",
  "Pack Design": "pack",
  "Trans 4": "trans4",
};

const fiberColors: Record<string, { glow: string; line: string; secondary: string }> = {
  Immoworld: { glow: "#29445e", line: "#617b92", secondary: "#d4a437" },
  "Premium Advice": { glow: "#2453d4", line: "#6585e2", secondary: "#841b36" },
  ALWISSAM: { glow: "#b88425", line: "#d1a64f", secondary: "#e5bd68" },
  "Tarik Rami": { glow: "#36766e", line: "#67958e", secondary: "#80a9a0" },
  "Pack Design": { glow: "#dc6800", line: "#ed8e39", secondary: "#26323b" },
  "Trans 4": { glow: "#d91f26", line: "#df6569", secondary: "#29333d" },
};

export function HomeClientStories() {
  return <section className="home-client-stories" aria-labelledby="client-stories-title">
    <header className="home-client-stories__header">
      <h2 id="client-stories-title">Our client stories.</h2>
      <p>Explore the projects behind our trusted partnerships and the work we’ve done together.</p>
    </header>
    <div className="home-client-stories__grid">
      <aside className="home-client-stories__meta">
        <div className="home-client-stories__rating">
          <ClientStoryOrbit images={Object.values(clientLogos).map(logo => `partners/${logo}`)} />
          <div className="home-client-stories__score"><strong>{Object.keys(clientLogos).length}</strong> partners <span aria-hidden="true">{"●".repeat(Object.keys(clientLogos).length)}</span></div>
          <div className="home-client-stories__rating-label">Featured client projects</div>
        </div>
        <div className="home-client-stories__action">
          <p>Client projects<br />by H.V.A.</p>
          <DotCta href="/contact">Leave a review</DotCta>
        </div>
      </aside>
      <TestimonialRail labels={stories.map(story => story.client)} descriptions={stories.map(story => story.author)} interval={8000} pauseOnHover={false}>
        {stories.map(story => <div className={`trl-card home-client-stories__slide home-client-stories__slide--${clientThemes[story.client.split(" · ")[0]]}`} key={story.client}>
          <div className="home-client-stories__fibers" aria-hidden="true">
            <GhostFibers className="home-client-stories__fibers-renderer"
              glowColor={fiberColors[story.client.split(" · ")[0]].glow}
              lineColor={fiberColors[story.client.split(" · ")[0]].line}
              secondaryColor={fiberColors[story.client.split(" · ")[0]].secondary}
              lightMode />
          </div>
          <figure className="trl-content">
            <div className="home-client-stories__client">{story.client}</div>
            <blockquote className="trl-quote">{story.testimonial ? `“${story.quote}”` : story.quote}</blockquote>
            <figcaption className="trl-author">
              <img className={`trl-av home-client-stories__logo${story.client.startsWith("ALWISSAM ·") ? " home-client-stories__logo--alwissam" : ""}`} src={`/media/partners/${clientLogo(story.client)}`} alt="" loading="lazy" />
              <div className="trl-who"><cite className="trl-name">{story.author}</cite>
                <span className="trl-role">{story.role} · {story.href ? <Link href={story.href}>{story.client}</Link> : story.client}</span>
              </div>
            </figcaption>
          </figure>
        </div>)}
      </TestimonialRail>
    </div>
  </section>;
}
