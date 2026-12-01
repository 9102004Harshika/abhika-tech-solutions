import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import { engagementNote, services } from "../data/content";

export default function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <Navigate to="/services" replace />;
  const others = services.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        kicker={service.title}
        title={service.title}
        lede={service.description}
        crumbs={[{ to: "/services", label: "Services" }]}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:px-12">
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="kicker">Also in the studio</p>
          <ul className="mt-4 space-y-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link to={`/services/${item.slug}`} className="font-header text-2xl text-text hover:text-primary">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        <div className="lg:col-span-8">
          <ul className="space-y-4 border-t border-sage/30 pt-6">
            {service.points.map((point) => (
              <li key={point} className="border-b border-sage/20 pb-4 font-header text-2xl text-text">
                {point}
              </li>
            ))}
          </ul>
          <blockquote className="mt-10 border-l-2 border-primary pl-5 font-header text-2xl text-primary italic">
            {engagementNote}
          </blockquote>
          <Link to="/contact" className="btn btn-primary mt-10">
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
