import { Link } from "react-router-dom";

export default function PageHero({ kicker, title, lede, crumbs = [] }) {
  return (
    <header className="border-b border-sage/20 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-12 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text/70">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          {crumbs.map((crumb) => (
            <span key={crumb.to}>
              <span className="px-2" aria-hidden="true">
                /
              </span>
              <Link to={crumb.to} className="hover:text-primary">
                {crumb.label}
              </Link>
            </span>
          ))}
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-text">{title}</span>
        </nav>
        <p className="kicker">{kicker}</p>
        <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
          <h1 className="display text-[clamp(2.4rem,5vw,4.25rem)] lg:col-span-7">{title}</h1>
          {lede && <p className="text-lg leading-relaxed text-text/80 lg:col-span-5">{lede}</p>}
        </div>
      </div>
    </header>
  );
}
