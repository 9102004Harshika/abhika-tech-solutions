import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <p className="kicker">404</p>
      <h1 className="display mt-4 text-5xl">This page is not on the site.</h1>
      <Link to="/" className="btn btn-primary mt-8">
        Back home
      </Link>
    </section>
  );
}
