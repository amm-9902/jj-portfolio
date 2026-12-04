import { ExternalLink } from "lucide-react";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Neon Nexus",
    desc: "A futuristic e-commerce platform built with Next.js and Three.js featuring real-time 3D product configuration and AR previews.",
    tags: ["React", "Three.js", "WebGL", "Next.js"],
    img: "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&q=80&w=800",
    metrics: "Increased user engagement by 150%",
  },
  {
    id: 2,
    title: "Algorithmic Botanica",
    desc: "An interactive generative art installation that grows unique digital flora based on real-time weather data inputs.",
    tags: ["GLSL", "Canvas API", "Math", "Data Viz"],
    img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
    metrics: "Featured on Awwwards Site of the Day",
  },
  {
    id: 3,
    title: "Quantum Ledger",
    desc: "A high-performance dashboard for a fintech startup, rendering complex real-time datasets with zero layout shifts.",
    tags: ["TypeScript", "React", "D3.js", "Tailwind"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    metrics: "Handles 100k+ data points at 60fps",
  },
];

export default function ProjectsSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-6 max-w-7xl mx-auto"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight text-center">
          Selected <span className="text-sky-400">Works</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((proj) => (
            <div
              key={proj.id}
              className="group relative rounded-2xl overflow-hidden bg-black/40 border border-white/10 hover:border-sky-500/50 transition-colors duration-500 flex flex-col h-full"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-sky-900/40 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow z-20 backdrop-blur-md bg-white/5">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 flex-grow">
                  {proj.desc}
                </p>

                <div className="mb-4">
                  <p className="text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">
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
                      className="text-xs font-medium text-slate-300 bg-white/10 px-2 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sky-400 text-sm font-semibold hover:text-white transition-colors"
                >
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
