// portfolio.tsx
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import FlowWaveBackground from "./components/FlowWaveBackground";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import ExperienceSection from "./sections/ExperienceSection";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full min-h-screen text-slate-50 font-sans selection:bg-sky-500/30">
      <FlowWaveBackground />

      <div className="relative z-10 w-full flex flex-col items-center">
        <header className="w-full fixed top-0 z-50 backdrop-blur-md bg-[#03101d]/60 border-b border-white/5">
          <nav
            aria-label="Primary"
            className="max-w-[1400px] mx-auto px-6 py-4 flex justify-between items-center"
          >
            <a
              href="#top"
              onClick={() => setActiveSection("")}
              className="text-xl font-bold tracking-tighter text-white hover:text-sky-400 transition-colors"
            >
              {PORTFOLIO_DATA.brand.initials}
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-8 text-sm font-medium">
              {PORTFOLIO_DATA.nav.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`transition-colors ${
                      isActive
                        ? "text-sky-400"
                        : "text-slate-300 hover:text-sky-400"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden px-6 pb-6 pt-2 border-t border-white/5 bg-[#03101d]/90 backdrop-blur-xl flex flex-col gap-4">
              {PORTFOLIO_DATA.nav.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium py-1 transition-colors ${
                      isActive
                        ? "text-sky-400"
                        : "text-slate-300 hover:text-sky-400"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </header>

        <main id="top" className="w-full max-w-[1400px]">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <footer className="w-full py-6 text-center text-slate-400 text-sm border-t border-white/10 backdrop-blur-md bg-black/40">
          &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.brand.fullName}.
          Built with {PORTFOLIO_DATA.brand.footerTech}.
        </footer>
      </div>
    </div>
  );
}
