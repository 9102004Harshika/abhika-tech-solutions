import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { team } from "../data/content";

function Social({ href, label, children }) {
  if (!href || !href.startsWith("http")) return null;
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-text hover:text-primary">
      {children}
    </a>
  );
}

export default function TeamPage() {
  return (
    <>
      <PageHero kicker="The studio" title="Meet Our Team" lede="The minds behind the work, based in Kandivali West, Mumbai." />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-3 lg:px-12">
        {team.map((member) => (
          <article key={member.name} className="border border-sage/30 bg-white p-8 text-center">
            <img
              src={member.imageUrl}
              alt=""
              width="144"
              height="144"
              className="mx-auto h-36 w-36 rounded-full border-2 border-primary object-cover object-top"
            />
            <h2 className="mt-6 font-header text-2xl text-primary">{member.name}</h2>
            <p className="mt-1 text-sm font-semibold">{member.role}</p>
            <div className="mt-4 flex justify-center gap-4">
              <Social href={member.social.github} label={`${member.name} on GitHub`}>
                <FaGithub size={20} />
              </Social>
              <Social href={member.social.linkedin} label={`${member.name} on LinkedIn`}>
                <FaLinkedin size={20} />
              </Social>
            </div>
          </article>
        ))}
      </section>
      <div className="px-5 pb-16 text-center">
        <Link to="/contact" className="text-sm font-semibold text-primary">
          Start a conversation
        </Link>
      </div>
    </>
  );
}
