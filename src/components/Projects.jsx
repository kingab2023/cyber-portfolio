import { useState } from "react";
import { featuredProjects } from "../data/profile";

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/15 bg-slate-900/95 p-8 shadow-2xl backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm text-sky-300">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-white transition hover:bg-white/10"
          >
            ✕
          </button>
        </div>

        <p className="mt-4 leading-7 text-slate-300">{project.description}</p>

        {project.impact && (
          <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-emerald-300">Impact</div>
            <p className="mt-1 text-sm text-slate-100">{project.impact}</p>
          </div>
        )}

        {project.technologies && (
          <div className="mt-6">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Technologies</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="border-y border-white/10 bg-white/[0.03]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-300">
            Featured Work
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            Projects that show engineering maturity
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            These project themes reflect the kind of work I have delivered across security
            operations, integrations, governance, and analytics. They are positioned to show
            business value, technical ownership, and operational impact.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-[28px] border border-white/10 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-xl hover:shadow-sky-950/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/30 to-emerald-500/30 text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                    <span className="text-xs text-slate-400">Click to expand</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold text-white transition group-hover:text-sky-300">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                  Portfolio Highlight
                </div>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>

              {project.impact && (
                <p className="mt-3 text-xs font-medium text-emerald-300">
                  ✦ {project.impact}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 transition group-hover:border-sky-400/20 group-hover:bg-sky-400/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
