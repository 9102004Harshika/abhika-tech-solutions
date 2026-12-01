import { Link } from "react-router-dom";
import { company } from "../data/content";

const explore = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
];

const more = [
  { to: "/faq", label: "FAQ" },
  { to: "/testimonials", label: "What Our Clients Say" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/policies", label: "Policies" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 lg:px-12">
        <div className="grid gap-12 border-b border-sage/40 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <p className="font-header text-3xl font-semibold tracking-tight">Abhika Tech Solutions</p>
              <p className="mt-1 text-xs tracking-[0.18em] text-mist uppercase">{company.tagline}</p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-mist/90">{company.homeDescription}</p>
            <div className="space-y-2 pt-2 text-sm text-mist">
              <p>{company.address}</p>
              <p>
                <a className="hover:text-white" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
              <p>
                <a className="hover:text-white" href={company.phoneHref}>
                  {company.phone}
                </a>
              </p>
            </div>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-mist uppercase">Navigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {explore.map((link) => (
                <li key={link.to}>
                  <Link className="text-mist/90 hover:text-white" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-mist uppercase">More</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {more.map((link) => (
                <li key={link.to}>
                  <Link className="text-mist/90 hover:text-white" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="pt-8 text-xs text-mist/80">
          © {new Date().getFullYear()} Abhika Tech Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
