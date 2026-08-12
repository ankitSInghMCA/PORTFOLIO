import { CheckCircle2, ExternalLink, ShoppingBag, Newspaper, Building2 } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "../data/portfolioData";

const projectIcons = {
  Sortbellaa: ShoppingBag,
  "Realty Samachhra": Newspaper,
  Bhumibazar: Building2,
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Projects</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Selected <span className="text-gradient">work</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = projectIcons[project.name] ?? ShoppingBag;
            return (
              <Reveal
                key={project.name}
                delay={index * 120}
                className="group glass relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-accent/30"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-opacity duration-300 group-hover:opacity-80" />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/50 ring-1 ring-white/10">
                    {project.category}
                  </span>
                </div>

                <h3 className="relative mt-6 text-2xl font-bold text-white">
                  {project.name}
                </h3>
                <p className="relative mt-1 text-sm font-medium text-accent">
                  {project.role}
                </p>

                <p className="relative mt-4 text-sm leading-relaxed text-white/60">
                  {project.description}
                </p>

                <ul className="relative mt-5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-white/55"
                    >
                      <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-accent/70" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 ring-1 ring-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="relative mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    disabled
                    title="Live link not provided"
                    className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white/40"
                  >
                    View Project
                    <ExternalLink size={14} />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
