import { Link } from "react-router-dom";
import { testimonials } from "../data/content";

export default function TestimonialsPage() {
  const [lead, ...rest] = testimonials;
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 lg:px-0 lg:py-24">
      <p className="kicker">Clients</p>
      <h1 className="display mt-4 text-4xl md:text-5xl">What Our Clients Say</h1>
      <blockquote className="mt-12 border-l-2 border-primary pl-6">
        <p className="font-header text-3xl leading-snug text-text italic md:text-4xl">“{lead.quote}”</p>
        <footer className="mt-6 text-sm">
          <span className="font-semibold text-primary">{lead.name}</span>
          <span className="text-text/70"> — {lead.title}</span>
        </footer>
      </blockquote>
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        {rest.map((item) => (
          <blockquote key={item.name} className="border-t border-sage/40 pt-6">
            <p className="font-header text-xl leading-relaxed italic">“{item.quote}”</p>
            <footer className="mt-4 text-sm">
              <span className="font-semibold text-primary">{item.name}</span>
              <span className="block text-text/70">{item.title}</span>
            </footer>
          </blockquote>
        ))}
      </div>
      <Link to="/contact" className="mt-12 inline-flex text-sm font-semibold text-primary">
        Start a conversation
      </Link>
    </article>
  );
}
