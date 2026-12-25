import Link from "next/link";
import { DotCta } from "@/components/ui/DotCta";

const options = [
  { number: "02", term: "Short scope", title: "Sprint", description: "Tackle one focused business challenge.", detail: "Discovery, a focused build or a prototype" },
  { number: "03", term: "Monthly", title: "Ongoing support", description: "Keep your systems running and improving.", detail: "Maintenance and continuous improvements" },
];

function Arrow() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M8 6h10v10" /></svg>;
}

function CallButton() {
  return <DotCta href="/contact">Book a call</DotCta>;
}

export function PricingOptions() {
  return (
    <section className="hva-pricing" aria-labelledby="pricing-title">
      <header className="hva-pricing__header">
        <h2 id="pricing-title">Pricing <span>at H.V.A.</span></h2>
        <p>Choose how we work together. We agree on the scope and a custom quote before work begins.</p>
      </header>
      <div className="hva-pricing__grid">
        <article className="hva-pricing__card hva-pricing__feature">
          <div className="hva-pricing__meta"><span className="hva-pricing__number">01</span><span>By milestone</span></div>
          <h3>Full project</h3>
          <p className="hva-pricing__intro">For a new digital product or a major system build, from planning to handover.</p>
          <ul>
            {["Discovery and technical planning", "Design and development", "Testing and documentation", "Launch and handover"].map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
          </ul>
          <div className="hva-pricing__feature-footer">
            <div className="hva-pricing__quote"><small>Pricing</small><strong>Custom quote</strong></div>
            <CallButton />
          </div>
        </article>
        <div className="hva-pricing__side">
          {options.map(option => (
            <Link className="hva-pricing__card hva-pricing__option" href="/contact" key={option.number}>
              <div className="hva-pricing__meta"><span className="hva-pricing__number">{option.number}</span><span>{option.term}</span></div>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <div className="hva-pricing__option-bottom"><span>{option.detail}</span><strong>Custom quote</strong><span className="hva-pricing__arrow"><Arrow /></span></div>
            </Link>
          ))}
          <div className="hva-pricing__help">
            <div><h3>Not sure where to start?</h3><p>Talk through your needs with our team.</p></div>
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}
