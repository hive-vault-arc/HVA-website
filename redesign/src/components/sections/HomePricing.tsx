import { DotCta } from "@/components/ui/DotCta";

const engagements = [
  { title: "Full project", cadence: "By milestone", description: "Build a new digital product or modernize a major system.", includes: ["Discovery and planning", "Design and development", "Testing and handover"] },
  { title: "Focused sprint", cadence: "Short scope", description: "Resolve one defined business challenge with a focused team.", includes: ["Process and needs review", "Prototype or targeted build", "Findings and next steps"] },
  { title: "Ongoing support", cadence: "Monthly", description: "Keep your existing systems reliable and improving.", includes: ["Monitoring and maintenance", "Issue resolution", "Prioritized improvements"] },
];

export function HomePricing() {
  return <section className="engagement-section" aria-labelledby="priced-before-we-start">
    <div className="engagement-section__wrap">
      <header className="engagement-section__header">
        <h2 id="priced-before-we-start">Pricing at H.V.A.</h2>
        <p>Choose the way we work together. Every engagement is scoped with your team and quoted before work begins.</p>
      </header>
      <div className="engagement-section__grid">
        {engagements.map((item, index) => <article className="engagement-section__card" key={item.title}>
          <div className="engagement-section__meta"><span>0{index + 1}</span><span>{item.cadence}</span></div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <ul>{item.includes.map(line => <li key={line}>{line}</li>)}</ul>
          <div className="engagement-section__bottom"><strong>Custom quote</strong><DotCta href="/contact">Book a call</DotCta></div>
        </article>)}
      </div>
      <p className="engagement-section__note">Not sure which fits? Tell us about your needs on the first call.</p>
    </div>
  </section>;
}
