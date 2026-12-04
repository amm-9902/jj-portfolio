import { Briefcase, GraduationCap } from "lucide-react";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

const EXPERIENCES_DATA = [
  {
    id: 1,
    role: "Computer Science Student",
    company: "Rangsit University",
    period: "Present",
    desc: "Currently pursuing a BSc in Computer Science, focusing on software development, data structures, and algorithms. Engaged in various projects that enhance problem-solving skills and practical application of programming concepts.",
    type: "Education",
  },
  {
    id: 2,
    role: "Student Ambassador",
    company: "Tampere University",
    period: "Present",
    desc: "Co-authored several published blog posts and social media campaigns detailing the international student experience in Finland, including 'Humans of TAU' and 'Finnish Friendships 101'.",
    type: "Experience",
  },
  {
    id: 3,
    role: "Software Engineer",
    company: "Previous Company (Placeholder)",
    period: "Past",
    desc: "Worked on building scalable web applications and desktop solutions. (Please update with specific details from your original site).",
    type: "Experience",
  },
];

export default function ExperienceSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}`}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight text-center">
          My <span className="text-sky-400">Journey</span>
        </h2>
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-sky-500/50 before:to-transparent">
          {EXPERIENCES_DATA.map((exp) => (
            <div
              key={exp.id}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#03101d] bg-sky-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 relative">
                {exp.type === "Education" ? (
                  <GraduationCap size={16} />
                ) : (
                  <Briefcase size={16} />
                )}
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-white/10 backdrop-blur-md bg-white/5 shadow-xl transition-all duration-300 hover:border-sky-500/50 hover:bg-white/10 group-odd:text-left md:group-odd:text-right">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-2">
                  <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                  <span className="text-sky-400 text-sm font-semibold mt-1 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-slate-400 font-medium mb-3">
                  {exp.company}
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
