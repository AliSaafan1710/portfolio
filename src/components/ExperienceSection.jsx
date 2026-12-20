import { Briefcase, GraduationCap } from "lucide-react";
import { EDUCATION_AND_INTERNSHIPS, EXPERIENCE } from "../data/portfolioData.js";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/[0.08] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
          CAREER PATH
        </div>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Experience<span className="text-[#FF5A1F]">.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Work Experience Timeline */}
          <div className="space-y-6 lg:col-span-8">
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="relative rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-[#FF5A1F]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                        {job.company} · {job.location}
                      </span>
                      {job.current && (
                        <span className="rounded-full bg-[#FF5A1F]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF5A1F]">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">{job.role}</h3>
                  </div>

                  <span className="rounded-full border border-white/10 bg-[#0B0B0D] px-3.5 py-1 font-mono text-xs text-zinc-300">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Internships */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <GraduationCap className="h-4 w-4 text-[#FF5A1F]" />
              EDUCATION &amp; INTERNSHIPS
            </div>

            {EDUCATION_AND_INTERNSHIPS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF5A1F]">
                    {item.type}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">{item.period}</span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold text-white">{item.title}</h4>
                <p className="mt-0.5 text-xs font-medium text-zinc-300">{item.org}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
