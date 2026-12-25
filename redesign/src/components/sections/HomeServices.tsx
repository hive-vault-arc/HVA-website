import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import Link from "next/link";
import { ServiceDiagram } from "@/components/interactive/ServiceDiagram";
import { ServiceCard } from "@/components/interactive/ServiceCard";
import { services } from "@/site/services";
import { expertise } from "@/site/navigation";

const serviceIcons = ["code", "cpu-setting", "flash", "chart-2", "global", "shield-tick"];

export function HomeServices() {
  return (
    <section className="home-services" aria-labelledby="our-services">
      <div className="home-services__header" data-reveal="">
        <h2 id="our-services">Our <span>Services</span></h2>
        <p>Practical ways to improve your business, from first idea to ongoing support.</p>
      </div>
      <div className="home-services__grid">
        {services.map((service, index) => (
          <div key={service.title} data-origin-name="Services Item" data-reveal="">
            <ServiceCard>
              <div className="home-services__visual">
                <ServiceDiagram index={index} />
              </div>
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
              <Link className="home-services__open" href={`/expertise/${expertise[index + 1].id}`}>
                Explore service <ArrowUpRight />
              </Link>
              </div>
            </ServiceCard>
          </div>
        ))}
      </div>
    </section>
  );
}
