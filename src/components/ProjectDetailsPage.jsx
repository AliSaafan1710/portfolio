import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Eye,
  Heart,
  Layers,
  RefreshCw,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  PROJECT_CASE_STUDIES,
  PROJECT_COVERS_MAP,
  PROJECT_GALLERY_MAP,
} from "../data/portfolioData.js";

function StepIcon({ name }) {
  const cls = "h-7 w-7 shrink-0 text-[#FF5A1F]";
  switch (name) {
    case "target":
      return <Target className={cls} strokeWidth={1.75} />;
    case "clock":
      return <Clock className={cls} strokeWidth={1.75} />;
    case "refresh":
      return <RefreshCw className={cls} strokeWidth={1.75} />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
    case "layers":
      return <Layers className={cls} strokeWidth={1.75} />;
    default:
      return <Target className={cls} strokeWidth={1.75} />;
  }
}

export function ProjectDetailsPage({
  project,
  nextProject,
  onBack,
  onSelectProject,
  onLikeProject,
  isLiked,
}) {
  const study = PROJECT_CASE_STUDIES[project.slug] || {};
  const cover = PROJECT_COVERS_MAP[project.slug] || project.coverImage || null;
  const screens = PROJECT_GALLERY_MAP[project.slug] || [];
  const heroImage = cover || screens[0] || null;

  const [activeScreen, setActiveScreen] = useState(screens[0] || cover || null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveScreen(screens[0] || cover || null);
  }, [project.slug]);

  const eyebrow = study.eyebrow || `${project.category} PLATFORM`.toUpperCase();
  const heroPitch = study.heroPitch || project.summary;
  const heroTags = study.heroTags || (project.techStack || []).slice(0, 4);
  const heroStats =
    study.heroStats ||
    (project.metrics || []).slice(0, 2).map((m) => ({ value: m.value, label: m.label }));
  const howItWorksTitle = study.howItWorksTitle || "How the architecture works";
  const howItWorksSteps = study.howItWorksSteps || [];
  const challenges = study.challenges || [];

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10">
        {/* Back Link */}
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to projects
        </button>

        {/* Top Split Hero — Exact Match to Mockup */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            key={`${project.slug}-left`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF5A1F]">
              {eyebrow}
            </div>

            <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px]">
              {project.title}
              <span className="text-[#FF5A1F]">.</span>
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-300">{heroPitch}</p>

            {/* Tech Stack Outline Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Real CV Stats with Vertical Divider */}
            {heroStats.length > 0 && (
              <div className="mt-9 flex items-center gap-8">
                {heroStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={idx > 0 ? "border-l border-white/15 pl-8" : ""}
                  >
                    <div className="font-display text-4xl font-extrabold tracking-tight text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Column: Hero Artwork */}
          <motion.div
            key={`${project.slug}-right`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0E0E10] shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#16161A] via-[#0E0E10] to-[#1A100B] p-8 text-center">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
                    {eyebrow}
                  </span>
                  <span className="mt-3 font-display text-4xl font-extrabold text-white">
                    {project.title}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Section 2: How It Works (3-Column Horizontal Steps — Exact Match to Mockup) */}
        {howItWorksSteps.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
              {howItWorksTitle}
              <span className="text-[#FF5A1F]">.</span>
            </h2>

            <div className="mt-9 grid gap-8 md:grid-cols-3">
              {howItWorksSteps.map((step) => (
                <div key={step.title} className="flex items-start gap-4">
                  <div className="mt-0.5">
                    <StepIcon name={step.icon} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3: App & Dashboard Gallery */}
        {screens.length > 0 && (
          <div className="mt-20 border-t border-white/10 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
                  PRODUCT SCREENS
                </div>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
                  App &amp; Dashboard Gallery<span className="text-[#FF5A1F]">.</span>
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-500">
                {screens.length} screens captured from production
              </span>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              {/* Main Active Preview */}
              <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-6 lg:col-span-8">
                {activeScreen && (
                  <img
                    src={activeScreen}
                    alt={`${project.title} screen`}
                    className="max-h-[460px] rounded-xl border border-white/10 object-contain shadow-2xl"
                  />
                )}
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-2 lg:content-start">
                {screens.map((src, idx) => {
                  const isActive = activeScreen === src;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveScreen(src)}
                      className={`overflow-hidden rounded-xl border-2 bg-[#111114] p-1.5 transition-all ${
                        isActive
                          ? "border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.2)]"
                          : "border-white/10 opacity-70 hover:border-white/30 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${project.title} thumbnail ${idx + 1}`}
                        loading="lazy"
                        className="h-28 w-full rounded-lg object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Section 4: Technical Challenges & Solutions */}
        {(challenges.length > 0 || project.highlights?.length > 0) && (
          <div className="mt-20 border-t border-white/10 pt-14">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              ENGINEERING DEEP DIVE
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">
              Challenges &amp; Solutions<span className="text-[#FF5A1F]">.</span>
            </h2>

            {challenges.length > 0 && (
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {challenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-2xl border border-white/10 bg-[#111114] p-6"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      <Wrench className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      CHALLENGE
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {item.challenge}
                    </h3>
                    <div className="mt-4 border-t border-white/[0.07] pt-4">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#FF5A1F]">
                        SOLUTION
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Full Tech Stack */}
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111114] p-6">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                COMPLETE STACK &amp; ROLE
              </div>
              <p className="mt-2 text-sm text-zinc-300">
                <strong className="text-white">{project.role}</strong> · {project.company} ({project.year})
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(project.techStack || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#0B0B0D] px-3.5 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Section 5: Engagement & Next Project Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-4 py-2 text-xs text-zinc-300">
              <Eye className="h-4 w-4 text-zinc-400" />
              {project.viewsCount || 0} views
            </span>

            <button
              type="button"
              onClick={() => onLikeProject(project.slug)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition-all ${
                isLiked
                  ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]"
                  : "border-white/20 bg-[#111114] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-[#FF5A1F]" : ""}`} />
              {isLiked ? "Appreciated" : "Appreciate"} ({project.likesCount || 0})
            </button>
          </div>

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group inline-flex items-center gap-4 rounded-full border border-white/20 bg-[#111114] py-2.5 pl-6 pr-3 text-left transition-all hover:border-[#FF5A1F] hover:bg-[#16161B]"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  NEXT PROJECT
                </div>
                <div className="font-display text-base font-bold text-white group-hover:text-[#FF5A1F]">
                  {nextProject.title}
                </div>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF5A1F] text-black transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
