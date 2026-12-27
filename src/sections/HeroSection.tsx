// sections/HeroSection.tsx
import { ChevronDown, FileText, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function HeroSection() {
  const { hero, contact } = PORTFOLIO_DATA;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-20 relative">
      <div className="text-center z-10 space-y-6 max-w-4xl">
        <p className="text-sky-400 font-medium tracking-widest uppercase text-xs md:text-sm">
          {hero.eyebrow}
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter drop-shadow-lg">
          {hero.title}
        </h1>
        <p className="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto drop-shadow-md leading-relaxed">
          {hero.subtitle}
        </p>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 hover:bg-sky-500/35 hover:text-white hover:scale-105 transition-all duration-300 backdrop-blur-sm font-medium"
          >
            {hero.primaryCta.label} <ChevronDown size={18} />
          </a>
          {/* <a
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 text-slate-200 border border-white/15 hover:bg-white/15 hover:border-white/30 hover:scale-105 transition-all duration-300 backdrop-blur-sm font-medium"
          >
            <FileText size={17} /> {hero.secondaryCta.label}
          </a> */}
        </div>

        <div className="pt-4 flex items-center justify-center gap-5 text-slate-400">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:text-sky-400 hover:border-sky-500/40 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:text-sky-400 hover:border-sky-500/40 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H6V17.34H8.34M7.17 9.21A1.36 1.36 0 1 0 7.17 6.5A1.36 1.36 0 0 0 7.17 9.21M18 17.34V13.4C18 11.29 16.87 10 15.17 10C13.86 10 13.27 10.72 12.95 11.22V10.17H10.61C10.64 10.83 10.61 17.34 10.61 17.34H12.95V13.33C12.95 13.11 12.97 12.9 13.03 12.74C13.21 12.31 13.62 11.86 14.31 11.86C15.22 11.86 15.66 12.55 15.66 13.56V17.34H18Z" />
            </svg>
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:text-sky-400 hover:border-sky-500/40 transition-colors"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
