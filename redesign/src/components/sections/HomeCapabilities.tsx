import { CapabilityOrbit } from "@/components/motion/CapabilityOrbit";
import { DotCta } from "@/components/ui/DotCta";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import { ServiceDiagram } from "@/components/interactive/ServiceDiagram";
import { ServiceCard } from "@/components/interactive/ServiceCard";
import { services } from "@/site/services";

const serviceIcons = ["code", "cpu-setting", "flash", "chart-2", "global", "shield-tick"];

export function HomeCapabilities() {
  return (
    <section className="hva-capabilities" aria-labelledby="hva-capabilities-title">
      <header className="hva-capabilities__header" data-reveal="">
        <h2 id="hva-capabilities-title">What <span>we build.</span></h2>
        <p>Explore how Hive Vault Arc helps businesses build, connect and improve their digital operations.</p>
      </header>
      <div className="hva-capabilities__grid">
        <aside className="hva-capabilities__meta" aria-label="H.V.A services overview">
          <div className="hva-capabilities__overview hva-capabilities__overview--orbit-card">
            <CapabilityOrbit />
            <div className="hva-capabilities__rating">
              <div><strong>5.0</strong> <span>/ 5</span> <span className="hva-capabilities__rating-dots" aria-label="5 out of 5">●●●●●</span></div>
              <p><strong>100+</strong> <span>Happy Brands</span></p>
            </div>
          </div>
          <div className="hva-capabilities__action">
            <p>Digital solutions by Hive Vault Arc.</p>
            <DotCta href="/contact">Book a call</DotCta>
          </div>
        </aside>
        <div className="hva-capabilities__cards">
          {services.map((service, index) => (
            <div key={service.title} data-origin-name="Services Item" data-reveal="">
              <ServiceCard>
                <div className="home-services__visual"><ServiceDiagram index={index} /></div>
                <div className="home-services__content">
                  <div className="home-services__card-heading">
                    <h3>{service.title}</h3>
                    <span className="home-services__number" aria-hidden="true">
                      <i className="home-services__icon" style={{ maskImage: `url(/media/iconsax/${serviceIcons[index]}.svg)`, WebkitMaskImage: `url(/media/iconsax/${serviceIcons[index]}.svg)` }} />
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="home-services__card-body">
                    <p>{service.description}</p>
                  </div>
                  <button type="button" className="home-services__open" aria-label={service.title}>
                    Explore service <ArrowUpRight />
                  </button>
                </div>
              </ServiceCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
