// sections/ProjectsSection.tsx
import { useEffect, useState } from "react";
import { Code2, ExternalLink, Info, X } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "../data/portfolioData";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

export default function ProjectsSection() {
  const { ref, isVisible } = useFadeInOnScroll();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-6 max-w-7xl mx-auto scroll-mt-16"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight text-center">
          Selected <span className="text-sky-400">Works</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.projects.map((proj) => (
            <article
              key={proj.id}
              className="group relative rounded-2xl overflow-hidden bg-black/40 border border-white/10 hover:border-sky-500/50 transition-colors duration-500 flex flex-col h-full"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-sky-900/40 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                <img
                  src={proj.img}
                  alt={proj.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow z-20 backdrop-blur-md bg-white/5">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow leading-relaxed">
                  {proj.desc}
                </p>

                <div className="mb-4">
                  <p className="text-sky-400 text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Outcome
                  </p>
                  <p className="text-slate-300 text-sm border-l-2 border-sky-500 pl-3">
                    {proj.metrics}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-slate-300 bg-white/10 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sky-400 text-sm font-semibold hover:text-white transition-colors"
                      >
                        Live <ExternalLink size={15} />
                      </a>
                    )}
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-300 text-sm font-medium hover:text-white transition-colors"
                      >
                        Code <Code2 size={15} />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    <Info size={14} /> Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#06182a]/95 border border-white/15 shadow-2xl"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/85 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-3xl font-bold text-white mb-2"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sky-400 text-sm font-medium">
                  {selectedProject.metrics}
                </p>
              </div>

              <p className="text-slate-300 leading-relaxed">
                {selectedProject.details}
              </p>

              {selectedProject.highlights.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-400 mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-sm list-disc list-inside">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-sky-200 bg-sky-500/15 border border-sky-500/30 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2 border-t border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-black font-semibold text-sm transition-colors"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                  >
                    Source Code <Code2 size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
