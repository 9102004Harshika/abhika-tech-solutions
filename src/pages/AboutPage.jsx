import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { aboutParagraphs, principles, team } from "../data/content";

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title="About Abhika Tech Solution"
        lede="Our mission, vision, and values. A technology partner in Kandivali West, Mumbai."
      />
      <section className="bg-tertiary/70 px-5 py-16 lg:px-12 lg:py-24">
        <Reveal className="mx-auto max-w-4xl">
          <blockquote className="font-header text-3xl leading-snug text-primary italic md:text-4xl">
            “to empower businesses with transformative technology that fuels innovation and propels growth.”
          </blockquote>
        </Reveal>
      </section>
      <section className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg leading-relaxed lg:py-24">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </section>
      <section className="border-t border-sage/20 bg-paper px-5 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          {principles.map((item) => (
            <Reveal key={item.title}>
              <h2 className="font-header text-2xl text-primary">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-text/80">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-5 py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-sage/30 pt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-header text-2xl text-text">
            Meet {team.map((member) => member.name).join(", ")}.
          </p>
          <div className="flex gap-6 text-sm font-semibold text-primary">
            <Link to="/team">Meet the team</Link>
            <Link to="/contact">Start a conversation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
