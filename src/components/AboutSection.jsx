import { Cpu, Globe2, ShieldCheck, Zap } from "lucide-react";
import { PROFILE, SKILL_GROUPS } from "../data/portfolioData.js";

const PILLARS = [
  {
    icon: Zap,
    title: "Real-Time Dispatch & WebSockets",
    desc: "Sub-second GPS tracking via Redis Geospatial, Socket.IO rooms, and race-condition-free distributed locks.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Region Payments & Security",
    desc: "Stripe Pre-Auth & Connect (USA), Paymob HMAC-SHA512 (Egypt), Checkr KYC, JWT, CSRF, and granular RBAC.",
  },
  {
    icon: Cpu,
    title: "Multi-Tenant SaaS & Offline Sync",
    desc: "Branch-isolated relational schemas, signed device-bound offline licensing, and automated Vitest/Pest suites.",
  },
  {
    icon: Globe2,
    title: "Operations Dashboards & Mobile APIs",
    desc: "Clean REST contracts for Flutter apps paired with React & EJS back-office consoles for operations teams.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.08] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Bio + Pillars */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              ABOUT ME
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Engineering for Real Operations<span className="text-[#FF5A1F]">.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">{PROFILE.aboutBio}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#111114] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/10 text-[#FF5A1F]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Skills Matrix */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  TECHNICAL TOOLKIT
                </span>
                <span className="font-mono text-xs text-[#FF5A1F]">FULL STACK · PRODUCTION</span>
              </div>

              <div className="mt-6 space-y-6">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {group.label}
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/[0.08] bg-[#0B0B0D] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#FF5A1F]/50 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
                <div>
                  <div className="font-mono text-[11px] text-zinc-500">LANGUAGES</div>
                  <div className="mt-1 text-sm font-medium text-white">Arabic · English</div>
                </div>
                <div>
                  <div className="font-mono text-[11px] text-zinc-500">LOCATION</div>
                  <div className="mt-1 text-sm font-medium text-white">{PROFILE.location}</div>
                </div>
                <div>
                  <div className="font-mono text-[11px] text-zinc-500">AVAILABILITY</div>
                  <div className="mt-1 text-sm font-medium text-[#FF5A1F]">Open to Offers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
