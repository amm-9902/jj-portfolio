import { GraduationCap, Layout } from "lucide-react";
import GlassCard from "../components/GlassCard";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

export default function AboutSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-20 px-6 max-w-6xl mx-auto"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 tracking-tight">
          About <span className="text-sky-400">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <GlassCard>
            <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <GraduationCap className="text-sky-400" /> The Journey
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg mb-4">
              I am a software engineer and currently pursuing an MSc in Data
              Science (minor in Software, Web & Cloud Technologies) at Tampere
              University.
            </p>
            <p className="text-slate-300 leading-relaxed text-lg">
              My passion lies in bridging the gap between complex data systems
              and intuitive software architecture to create meaningful digital
              solutions. I am driven by learning and adapting to new
              technologies.
            </p>
          </GlassCard>
          <GlassCard>
            <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <Layout className="text-sky-400" /> Focus Areas
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg mb-4">
              I have a strong foundation in Database Systems, Data Modeling, and
              Distributed Data Systems. I enjoy exploring architecture mapping
              and building scalable applications.
            </p>
            <p className="text-slate-300 leading-relaxed text-lg">
              Beyond coding, I'm an active Student Ambassador at Tampere
              University, sharing my journey as an international student from
              Dhaka to Finland through blogs and social media to inspire others.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
