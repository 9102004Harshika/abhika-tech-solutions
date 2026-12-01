import { Link } from "react-router-dom";
import { projectCta } from "../data/content";

export default function ClosingBand() {
  return (
    <section className="bg-primary px-5 py-20 text-paper lg:px-12 lg:py-24">
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-mist uppercase">Consultation</p>
        <h2 className="font-header text-4xl font-semibold tracking-tight md:text-5xl">{projectCta.title}</h2>
        <p className="mx-auto max-w-xl text-mist">{projectCta.text}</p>
        <Link to="/contact" className="btn btn-mist">
          Get a Free Consultation
        </Link>
      </div>
    </section>
  );
}
