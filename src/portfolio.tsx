import FlowWaveBackground from "./components/FlowWaveBackground";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import ExperienceSection from "./sections/ExperienceSection";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";

export default function Portfolio() {
  return (
    <div className="w-full min-h-screen text-slate-50 font-sans selection:bg-sky-500/30 ">
      <FlowWaveBackground />

      <div className="relative z-10 w-full flex flex-col items-center ">
        <nav className="w-full fixed top-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm bg-black/10 border-b border-white/5">
          <div className="text-xl font-bold tracking-tighter">AU.</div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#about" className="hover:text-sky-400 transition-colors">
              About
            </a>
            <a
              href="#experience"
              className="hover:text-sky-400 transition-colors"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="hover:text-sky-400 transition-colors"
            >
              Work
            </a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">
              Contact
            </a>
          </div>
        </nav>

        <div className="w-full max-w-350 ">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </div>

        <footer className="w-full py-6 text-center text-slate-500 text-sm border-t border-white/10 backdrop-blur-md bg-black/40">
          &copy; {new Date().getFullYear()} Anas Uddin. Built with React,
          Tailwind & Three.js.
        </footer>
      </div>
    </div>
  );
}
