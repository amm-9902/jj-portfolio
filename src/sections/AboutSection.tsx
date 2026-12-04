// sections/AboutSection.tsx
import { GraduationCap, Layout } from "lucide-react";
import GlassCard from "../components/GlassCard";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

export default function AboutSection() {
  const { ref, isVisible } = useFadeInOnScroll();
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 max-w-6xl mx-auto scroll-mt-16"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 tracking-tight">
          About <span className="text-sky-400">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <GlassCard>
            <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <GraduationCap className="text-sky-400 shrink-0" />{" "}
              {about.journeyTitle}
            </h3>
            <div className="space-y-4">
              {about.journeyParagraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-slate-300 leading-relaxed text-base md:text-lg"
                >
                  {text}
                </p>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <Layout className="text-sky-400 shrink-0" /> {about.focusTitle}
            </h3>
            <div className="space-y-4">
              {about.focusParagraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-slate-300 leading-relaxed text-base md:text-lg"
                >
                  {text}
                </p>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
