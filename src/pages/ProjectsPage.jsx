import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { projectCta, projectFilters, projects } from "../data/content";

export default function ProjectsPage() {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? projects : projects.filter((project) => project.category === active);

  return (
    <>
      <PageHero
        kicker="Selected work"
        title="Our Projects"
        lede="Discover our innovative solutions and successful implementations."
      />
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-12">
        <div className="mb-10 flex flex-wrap gap-x-6 gap-y-3" role="toolbar" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active === filter.id}
              onClick={() => setActive(filter.id)}
              className={`border-b-2 pb-1 text-sm font-semibold ${
                active === filter.id ? "border-primary text-primary" : "border-transparent text-text/70"
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {visible.map((project, index) => (
            <article key={project.id} className={`border border-sage/30 bg-white ${index === 0 ? "md:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden bg-primary ${index === 0 ? "aspect-[21/9]" : "aspect-[16/10]"}`} aria-hidden="true">
                <svg className="absolute inset-0 h-full w-full text-mist/40" viewBox="0 0 400 200" fill="none">
                  <circle cx="300" cy="90" r="70" stroke="currentColor" />
                  <path d="M24 24 H376 V176 H24 Z" stroke="#97AE8E" />
                </svg>
                {project.status === "ongoing" && (
                  <span className="absolute top-4 right-4 bg-secondary px-2 py-1 text-xs font-semibold text-text">
                    In Progress
                  </span>
                )}
              </div>
              <div className="space-y-3 p-6">
                <div className="flex justify-between text-xs tracking-wide text-text/60 uppercase">
                  <span>{project.category}</span>
                  <span>
                    {project.completionDate} · {project.teamSize}
                  </span>
                </div>
                <h2 className="font-header text-2xl text-primary">{project.title}</h2>
                <p className="text-sm leading-relaxed">{project.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="bg-tertiary px-2 py-1 text-xs text-text">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="mt-8">No projects in this category.</p>}
        <div className="mt-16 flex flex-col items-start gap-4 border-t border-sage/30 pt-10">
          <h2 className="font-header text-3xl text-primary">{projectCta.title}</h2>
          <p className="max-w-xl">{projectCta.text}</p>
          <Link to="/contact" className="btn btn-primary">
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
}
