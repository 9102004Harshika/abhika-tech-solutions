import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import ClosingBand from "../components/ClosingBand";
import {
  company,
  services,
  principles,
  projects,
  industries,
  team,
  faq,
} from "../data/content";

function Panel({ tone = "teal" }) {
  const bg = tone === "ink" ? "bg-text" : tone === "sage" ? "bg-sage/25" : "bg-primary";
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-[4px] border border-sage/30 ${bg}`} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full text-mist/40" viewBox="0 0 400 300" fill="none">
        <circle cx="210" cy="140" r="90" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="210" cy="140" r="54" stroke="#97AE8E" strokeWidth="1" />
        <path d="M40 40 H360 V260 H40 Z" stroke="currentColor" strokeWidth="1" />
        <path d="M40 150 H360 M200 40 V260" stroke="#c9d8c5" strokeDasharray="4 4" />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="bg-paper px-5 py-16 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="kicker">Kandivali West, Mumbai</p>
            <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
              Innovate.
              <br />
              Build.
              <br />
              Succeed.
            </h1>
            <p className="hero-rise d1 mt-6 max-w-xl text-lg leading-relaxed text-text/80">{company.intro}</p>
            <div className="hero-rise d2 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-primary">
                Get a Free Consultation
              </Link>
              <Link to="/projects" className="btn btn-line">
                View our work
              </Link>
            </div>
          </div>
          <div className="hero-rise relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[4px] bg-primary p-8 text-paper sm:p-12 lg:col-span-5">
            <svg className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 text-sage/30" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="90" stroke="currentColor" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="58" stroke="currentColor" />
              <path d="M10 100 H190 M100 10 V190" stroke="currentColor" />
            </svg>
            <div className="relative space-y-4">
              <h2 className="font-header text-3xl leading-tight sm:text-4xl">Future-Proofing Your Business.</h2>
              <p className="font-header text-2xl text-mist italic sm:text-3xl">Crafting Digital Excellence.</p>
            </div>
            <p className="relative border-t border-sage/30 pt-6 text-sm text-mist">
              Web platforms, mobile applications, and interface design.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-sage/20 bg-white px-5 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="kicker">Services</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Our Services</h2>
          </Reveal>
          <div className="mt-12 divide-y divide-sage/30 border-y border-sage/30">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 70}>
                <Link to={`/services/${service.slug}`} className="group grid items-baseline gap-4 py-10 lg:grid-cols-12 lg:py-12">
                  <span className="font-header text-2xl font-light text-primary lg:col-span-2">{service.index}</span>
                  <h3 className="font-header text-3xl text-text transition-colors group-hover:text-primary lg:col-span-4">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text/80 lg:col-span-5">{service.summary}</p>
                  <span className="text-xs font-semibold tracking-[0.14em] text-primary uppercase lg:col-span-1 lg:text-right">
                    Explore
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-sage/20 bg-paper px-5 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="kicker">The studio</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">A technology partner.</h2>
            <p className="mt-5 leading-relaxed text-text/80">
              At Abhika Tech Solution, we see ourselves as more than just a service provider; we are your dedicated technology partner, wholly committed to architecting your digital success story.
            </p>
            <Link to="/about" className="mt-6 inline-flex text-sm font-semibold text-primary hover:text-text">
              Read our story
            </Link>
          </Reveal>
          <div className="divide-y divide-sage/30 lg:col-span-7">
            {principles.map((item, index) => (
              <Reveal key={item.title} className="flex gap-5 py-8" delay={index * 60}>
                <span className="font-header text-3xl font-light text-primary">{index + 1}</span>
                <div>
                  <h3 className="font-header text-2xl text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text/80">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-sage/20 bg-white px-5 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-sage/30 pb-6">
            <div>
              <p className="kicker">Portfolio</p>
              <h2 className="display mt-2 text-4xl">Selected Work</h2>
            </div>
            <Link to="/projects" className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              All projects
            </Link>
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Panel />
              <div className="mt-5 flex justify-between font-mono text-xs text-text/60">
                <span>Web</span>
                <span>{featured[0].completionDate}</span>
              </div>
              <h3 className="mt-2 font-header text-2xl text-text">{featured[0].title}</h3>
              <p className="mt-2 text-sm text-text/75">{featured[0].description}</p>
            </Reveal>
            <div className="flex flex-col gap-8 lg:col-span-5">
              {featured.slice(1).map((project, index) => (
                <Reveal key={project.id} delay={index * 80}>
                  <Panel tone={index === 0 ? "ink" : "sage"} />
                  <div className="mt-4 flex justify-between font-mono text-xs text-text/60">
                    <span className="capitalize">{project.category}</span>
                    <span>{project.completionDate}</span>
                  </div>
                  <h3 className="mt-1 font-header text-xl text-text">{project.title}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-sage/20 bg-paper px-5 py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="kicker">Industries</p>
            <p className="mt-3 max-w-2xl font-header text-2xl leading-snug text-text md:text-3xl">{faq[3].answer}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((name, index) => (
              <Reveal key={name} delay={index * 50} className="border border-sage/30 bg-white p-8">
                <p className="font-mono text-xs text-primary">0{index + 1}</p>
                <h3 className="mt-8 font-header text-2xl text-text">{name}</h3>
              </Reveal>
            ))}
          </div>
          <Link to="/faq" className="mt-8 inline-flex text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Read the FAQ
          </Link>
        </div>
      </section>

      <section className="border-t border-sage/40 bg-tertiary px-5 py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between border-b border-text/10 pb-5">
            <h2 className="font-header text-3xl text-text">Meet Our Team</h2>
            <Link to="/team" className="text-xs font-semibold tracking-[0.14em] text-text uppercase">
              Meet the team
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="border border-sage/40 bg-white/80 p-6">
                <img src={member.imageUrl} alt="" width="64" height="64" className="h-16 w-16 rounded-full object-cover" />
                <h3 className="mt-4 font-header text-xl text-text">{member.name}</h3>
                <p className="mt-1 text-xs tracking-wide text-text/70 uppercase">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  );
}
