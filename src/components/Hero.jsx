import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { CORE_STACK, PROFILE } from "../data/portfolioData.js";
import { StackIcon } from "./StackIcons.jsx";

export function Hero({ onViewWork, cvDownloadUrl, onCvClick }) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-14 lg:px-10 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Available badge */}
            <div className="mb-7 inline-flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-300">
                {PROFILE.availableText}
              </span>
            </div>

            {/* Huge Bold Heading */}
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[76px]">
              Full Stack
              <br />
              Developer<span className="text-[#FF5A1F]">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-zinc-400 sm:text-[19px]">
              I&apos;m Ali Saafan, a developer{" "}
              <span className="font-medium text-zinc-100">based in Cairo.</span> I build real-time
              APIs and dashboards for mobility, delivery and retail.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onViewWork}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF5A1F] px-7 py-3.5 text-[15px] font-bold text-[#0B0B0D] shadow-[0_8px_30px_rgba(255,90,31,0.3)] transition-all hover:bg-[#FF6E38] hover:shadow-[0_12px_36px_rgba(255,90,31,0.42)] active:scale-[0.98]"
              >
                View work
                <ArrowDown className="h-4 w-4 stroke-[2.5]" />
              </button>

              <a
                href={cvDownloadUrl}
                download="Ali_Saafan_Full_Stack_CV.pdf"
                onClick={onCvClick}
                className="group inline-flex items-center gap-2.5 px-2 py-2 text-[15px] font-medium text-zinc-100 transition-colors hover:text-[#FF5A1F]"
              >
                Download CV
                <Download className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-y-0.5 group-hover:text-[#FF5A1F]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Hardware/Code Stack Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div className="relative flex w-full max-w-[520px] items-center justify-center py-6">
              {/* Ambient orange glow behind 3D chip */}
              <div className="hero-radial-glow animate-pulse-glow pointer-events-none absolute inset-0 rounded-full blur-2xl" />

              {/* Decorative technical + crosshairs matching mockup */}
              <span className="pointer-events-none absolute left-2 top-4 select-none font-mono text-lg text-zinc-600/80">
                +
              </span>
              <span className="pointer-events-none absolute right-2 top-4 select-none font-mono text-lg text-zinc-600/80">
                +
              </span>
              <span className="pointer-events-none absolute bottom-4 left-2 select-none font-mono text-lg text-zinc-600/80">
                +
              </span>
              <span className="pointer-events-none absolute bottom-4 right-2 select-none font-mono text-lg text-zinc-600/80">
                +
              </span>

              <img
                src="/hero-stack.png"
                alt="3D Full Stack Architecture Chip"
                className="animate-float-slow relative z-10 w-[86%] max-w-[440px] select-none object-contain drop-shadow-[0_28px_50px_rgba(0,0,0,0.9)]"
                draggable={false}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom CORE STACK Strip */}
      <div className="border-y border-white/[0.08] bg-[#0B0B0D]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-6 py-6 md:flex-row md:items-center lg:px-10">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            CORE STACK
          </span>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            {CORE_STACK.map((item) => (
              <div
                key={item.id}
                className="group flex items-center gap-2.5 text-zinc-200 transition-colors hover:text-white"
              >
                <StackIcon
                  id={item.id}
                  className="h-6 w-6 text-white transition-colors group-hover:text-[#FF5A1F]"
                />
                <span className="text-[15px] font-medium tracking-tight">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
