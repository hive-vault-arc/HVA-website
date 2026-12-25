import { DotCta } from "@/components/ui/DotCta";

const founders = [
  { name: "Khalid Chalhi", role: "Co-founder & CEO", focus: "Business strategy and company direction", image: "/media/hva-founder-khalid.webp" },
  { name: "Ali Amrani", role: "Co-founder & CTO", focus: "Technology and product engineering", image: "/media/hva-founder-ali.webp" },
  { name: "Oubaye El Ghammat", role: "Co-founder & COO", focus: "Operations and project delivery", image: "/media/hva-founder-oubaye.webp" },
];

export function HomeTeam() {
  return <section className="home-team team-section" aria-labelledby="home-team-title">
    <div className="team-section__wrap">
      <header className="team-section__header">
        <div><h2 id="home-team-title">Meet the team.</h2><p>Meet the three co-founders behind Hive Vault Arc.</p></div>
        <DotCta href="/studio">Explore our studio</DotCta>
      </header>
      <div className="team-section__grid">
        {founders.map((founder, index) => <article key={founder.name} className="team-section__person">
          <div className="team-section__portrait"><img src={founder.image} alt="" loading="lazy" /></div>
          <div className="team-section__bio">
            <span className="team-section__index" aria-hidden="true">0{index + 1}</span>
            <div><h3>{founder.name}</h3><p>{founder.role}</p><p className="team-section__focus">{founder.focus}</p></div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
