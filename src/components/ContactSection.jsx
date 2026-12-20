import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/portfolioData.js";
import { api } from "../lib/api.js";

export function ContactSection({ visitorId, sessionId, companySlug, onSocialClick }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", text: "" });

    try {
      const res = await api.submitContact({
        ...form,
        visitorId,
        sessionId,
        companySlug,
      });
      setStatus({ type: "success", text: res.message || "Message received! I'll get back to you soon." });
      setForm({ name: "", email: "", company: "", role: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Failed to send message." });
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              LET&apos;S TALK
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Have a role or project in mind<span className="text-[#FF5A1F]">?</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Whether you&apos;re hiring a Full Stack / Backend engineer or building a real-time
              product from scratch, send a message and I&apos;ll reply promptly.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => onSocialClick("email")}
                className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] p-4 text-sm text-zinc-200 transition-colors hover:border-[#FF5A1F]/40"
              >
                <Mail className="h-4 w-4 text-[#FF5A1F]" />
                <span>{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                onClick={() => onSocialClick("whatsapp")}
                className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] p-4 text-sm text-zinc-200 transition-colors hover:border-[#FF5A1F]/40"
              >
                <Phone className="h-4 w-4 text-[#FF5A1F]" />
                <span>{PROFILE.phone}</span>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111114] p-4 text-sm text-zinc-300">
                <MapPin className="h-4 w-4 text-[#FF5A1F]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => onSocialClick("github")}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => onSocialClick("linkedin")}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ahmed Hassan"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="recruiter@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Company (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company name"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Role / Subject (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="Senior Node.js / Full Stack"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Message *
                </label>
                <textarea
                  required
                  minLength={10}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, team, or project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#FF5A1F]"
                />
              </div>

              {status.type === "success" && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === "error" && (
                <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === "loading"}
                className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold text-black transition-all hover:bg-[#FF6E38] disabled:opacity-60"
              >
                {status.type === "loading" ? "Sending..." : "Send message"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
