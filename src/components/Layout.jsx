import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Seo from "./Seo";
import { legacyHashes } from "../data/content";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const mounted = useRef(false);
  const animate = mounted.current;

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash || "");
    const next = legacyHashes[hash];
    if (next && next !== location.pathname) navigate(next, { replace: true });
  }, [location.pathname, navigate]);

  useEffect(() => {
    mounted.current = true;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-text">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Seo />
      <Navbar />
      <main id="content" key={location.pathname} className={animate ? "route-fade" : undefined}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
