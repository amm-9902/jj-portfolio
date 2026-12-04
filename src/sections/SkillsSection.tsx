// sections/SkillsSection.tsx
import { Code2, Database, Layers, Wrench } from "lucide-react";
import GlassCard from "../components/GlassCard";
import { PORTFOLIO_DATA, type SkillIconKey } from "../data/portfolioData";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

const SKILL_ICONS: Record<SkillIconKey, typeof Code2> = {
  code: Code2,
  database: Database,
  tools: Wrench,
  layers: Layers,
};

export default function SkillsSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-6 max-w-5xl mx-auto scroll-mt-16"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 tracking-tight text-center">
          Technical <span className="text-sky-400">Arsenal</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skills.map((group) => {
            const Icon = SKILL_ICONS[group.icon] ?? Code2;
            return (
              <GlassCard
                key={group.category}
                className="flex flex-col text-center items-center"
              >
                <Icon className="text-sky-400 mb-4" size={32} />
                <h3 className="text-xl font-semibold text-white mb-6 border-b border-white/20 pb-2 w-full">
                  {group.category}
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full bg-sky-950/50 border border-sky-500/20 text-slate-200 text-sm shadow-inner hover:border-sky-400/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
