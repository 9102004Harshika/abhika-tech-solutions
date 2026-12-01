import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";
import { navLinks } from "../data/content";

const itemClass = ({ isActive }) =>
  `text-sm font-medium transition-colors duration-150 ${
    isActive ? "text-primary font-semibold" : "text-text/80 hover:text-primary"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-sage/30 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-12">
        <Link to="/" className="flex items-center gap-3" aria-label="Abhika Tech Solutions, home">
          <img src={logo} alt="" width="44" height="44" className="h-11 w-11 rounded-full object-cover" />
          <span className="flex flex-col leading-none">
            <span className="font-header text-2xl font-semibold tracking-tight text-text">Abhika</span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
              Tech Solutions
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={itemClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn btn-line hidden sm:inline-flex">
            Get a Free Consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-text lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="menu-pop border-t border-sage/30 bg-paper lg:hidden" aria-label="Mobile">
          <div className="flex flex-col px-5 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className="border-b border-sage/20 py-4 text-lg font-header text-text"
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary mt-5">
              Get a Free Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
