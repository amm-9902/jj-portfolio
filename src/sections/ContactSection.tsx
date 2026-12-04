// sections/ContactSection.tsx
import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Link2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import GlassCard from "../components/GlassCard";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import useFadeInOnScroll from "../utils/useFadeInOnScroll";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const AUTOFILL_CLASSES =
  "[&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s]";

export default function ContactSection() {
  const { ref, isVisible } = useFadeInOnScroll();
  const { contact } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      if (contact.formEndpoint) {
        const res = await fetch(contact.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error("Failed to send message");
      } else {
        // Preview fallback while no form endpoint is configured
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 max-w-4xl mx-auto relative scroll-mt-16"
    >
      <div
        ref={ref}
        className={`w-full transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <GlassCard className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Let's <span className="text-sky-400">Connect</span>
              </h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                {contact.blurb}
              </p>
              <div className="space-y-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Mail size={20} />
                  </div>
                  {contact.email}
                </a>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-slate-300 hover:text-sky-400 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Link2 size={20} />
                  </div>
                  LinkedIn Profile
                </a>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent ${AUTOFILL_CLASSES}`}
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
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent ${AUTOFILL_CLASSES}`}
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
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-sky-400 transition-colors peer placeholder-transparent resize-none"
                  placeholder="Message"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3.5 text-sm text-sky-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-sky-400"
                >
                  Your Message
                </label>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-4 flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors group cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    Sending... <Loader2 size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message{" "}
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </button>

              {status === "success" && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-sm text-emerald-400"
                >
                  <CheckCircle2 size={16} /> Message sent! Thanks for reaching
                  out.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="flex items-center gap-2 text-sm text-rose-400"
                >
                  <AlertCircle size={16} /> Something went wrong. Please email
                  me directly instead.
                </p>
              )}
            </form>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
