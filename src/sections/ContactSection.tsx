import { Link2, Mail, Send } from "lucide-react";
import GlassCard from "../components/GlassCard";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

export default function ContactSection() {
  const { ref, isVisible } = useFadeInOnScroll();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact"
      className="min-h-[80vh] flex items-center py-24 px-6 max-w-4xl mx-auto relative mb-20"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-24"}`}
      >
        <GlassCard className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Let's <span className="text-sky-400">Connect</span>
              </h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Currently open for new opportunities. Whether you have a
                question, a project idea, or just want to say hi, I'll try my
                best to get back to you!
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:hello@example.com"
                  className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Mail size={20} />
                  </div>
                  hello@example.com
                </a>
                <a
                  href="#"
                  className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Link2 size={20} />
                  </div>
                  LinkedIn Profile
                </a>
                <a
                  href="#"
                  className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Link2 size={20} />
                  </div>
                  GitHub Repositories
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6 pt-2">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent"
                  placeholder="Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 -top-3.5 text-sm text-sky-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-sky-400"
                >
                  Name
                </label>
              </div>
              <div className="relative mt-4">
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent"
                  placeholder="Email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 -top-3.5 text-sm text-sky-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-sky-400"
                >
                  Email Address
                </label>
              </div>
              <div className="relative mt-4 flex-grow">
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3.5 text-sm text-sky-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-sky-400"
                >
                  Your Message
                </label>
              </div>
              <button
                type="submit"
                className="mt-4 flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 text-black font-semibold py-3 px-6 rounded-lg transition-colors group"
              >
                Send Message{" "}
                <Send
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </form>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
