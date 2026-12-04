// sections/ExperienceSection.tsx
import { Briefcase, GraduationCap } from "lucide-react";
import GlassCard from "../components/GlassCard";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

export default function ExperienceSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-6 max-w-4xl mx-auto scroll-mt-16"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight text-center">
          My <span className="text-sky-400">Journey</span>
        </h2>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-sky-500/50 before:to-transparent">
          {PORTFOLIO_DATA.experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#03101d] bg-sky-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 relative">
                {exp.type === "Education" ? (
                  <GraduationCap size={16} />
                ) : (
                  <Briefcase size={16} />
                )}
              </div>

              <GlassCard className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 hover:border-sky-500/50 text-left md:group-odd:text-right">
                <div className="flex flex-col md:flex-row md:group-odd:flex-row-reverse items-start md:items-center justify-between gap-1 mb-2">
                  <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                  <span className="text-sky-400 text-xs font-semibold uppercase tracking-wider shrink-0">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-slate-400 font-medium mb-3">
                  {exp.company}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {exp.desc}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
