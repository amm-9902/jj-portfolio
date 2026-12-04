import { Code2 } from "lucide-react";
import GlassCard from "../components/GlassCard";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

const SKILLS_DATA = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Databases & Architecture",
    items: [
      "Database Systems",
      "Data Modeling",
      "Distributed Data Systems",
      "Architecture Mapping",
    ],
  },
  {
    category: "Tools & Other",
    items: ["Git", "Processing", "Android Development", "Technical Writing"],
  },
];

export default function SkillsSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 tracking-tight text-center">
          Technical <span className="text-sky-400">Arsenal</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILLS_DATA.map((group, idx) => (
            <GlassCard
              key={idx}
              className="flex flex-col text-center items-center"
            >
              <Code2 className="text-sky-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-6 border-b border-white/20 pb-2 w-full">
                {group.category}
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-sky-950/50 border border-sky-500/20 text-slate-200 text-sm shadow-inner"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
