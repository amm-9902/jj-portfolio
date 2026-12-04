import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 relative">
      <div className="text-center z-10 space-y-6">
        <h2 className="text-sky-400 font-medium tracking-widest uppercase text-sm md:text-base animate-pulse">
          Welcome to my digital space
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter drop-shadow-lg">
          Aung Myint Myat.
        </h1>
        <p className="text-xl md:text-3xl text-slate-300 font-light max-w-2xl mx-auto drop-shadow-md">
          FullStack Developer and Computer Science Student building elegant,
          scalable, and meaningful solutions.
        </p>
        <div className="pt-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 hover:bg-sky-500/40 hover:scale-105 transition-all duration-300 backdrop-blur-sm"
          >
            View My Work <ChevronDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
