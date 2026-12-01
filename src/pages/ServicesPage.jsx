import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ClosingBand from "../components/ClosingBand";
import { services, faq, industries } from "../data/content";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="What we offer"
        title="Our Services"
        lede="Web platforms, mobile applications, and interface design, delivered with a transparent, agile process."
      />
      <section className="px-5 py-8 lg:px-12">
        <div className="mx-auto max-w-7xl divide-y divide-sage/30">
          {services.map((service, index) => (
            <Reveal key={service.slug} className={`grid items-center gap-8 py-14 lg:grid-cols-12 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className={`lg:col-span-4 ${index % 2 ? "lg:text-right" : ""}`}>
                <p className="font-header text-5xl font-light text-primary">{service.index}</p>
                <h2 className="mt-3 font-header text-4xl text-text">{service.title}</h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-2xl text-lg leading-relaxed text-text/85">{service.description}</p>
                <Link to={`/services/${service.slug}`} className="mt-5 inline-flex text-sm font-semibold text-primary">
                  Read more
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-y border-sage/20 bg-paper px-5 py-14 lg:px-12">
        <div className="mx-auto max-w-3xl space-y-4">
          <p className="text-lg leading-relaxed">{faq[0].answer}</p>
          <p>
            {faq[3].answer}{" "}
            <Link to="/faq" className="font-semibold text-primary">
              Read the FAQ
            </Link>
          </p>
          <p className="text-sm tracking-wide text-text/70 uppercase">{industries.join(" · ")}</p>
        </div>
      </section>
      <ClosingBand />
    </>
  );
}
