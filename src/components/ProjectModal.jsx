import { CheckCircle2, Eye, Heart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROJECT_COVERS_MAP, PROJECT_GALLERY_MAP } from "../data/portfolioData.js";

export function ProjectModal({ project, onClose, onLikeProject, isLiked }) {
  const cover = project ? PROJECT_COVERS_MAP[project.slug] : null;
  const screens = project ? PROJECT_GALLERY_MAP[project.slug] || [] : [];
  const gallery = cover ? [cover, ...screens] : screens;
  const [selectedImage, setSelectedImage] = useState(gallery[0] || null);

  useEffect(() => {
    setSelectedImage(gallery[0] || null);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3 py-0.5 font-mono text-xs text-[#FF5A1F]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {project.company} · {project.year}
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-extrabold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.role}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary */}
        <p className="mt-6 text-base leading-relaxed text-zinc-300">{project.summary}</p>

        {/* Metrics */}
        {project.metrics?.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.08] bg-[#0B0B0D] px-4 py-3"
              >
                <div className="font-display text-xl font-extrabold text-[#FF5A1F]">{m.value}</div>
                <div className="mt-0.5 text-xs text-zinc-400">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Interactive App Screenshots Gallery */}
        {gallery.length > 0 && (
          <div className="mt-7">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              APP SCREENS & FLOWS
            </h4>
            <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0D] p-4">
              {selectedImage && (
                <div className="flex justify-center">
                  <img
                    src={selectedImage}
                    alt={`${project.title} preview`}
                    className="max-h-[380px] rounded-xl border border-white/10 object-contain"
                  />
                </div>
              )}
              <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSelectedImage(src)}
                    className={`shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImage === src
                        ? "border-[#FF5A1F]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${project.title} thumbnail ${i + 1}`}
                      className="h-16 w-12 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Engineering Highlights */}
        {project.highlights?.length > 0 && (
          <div className="mt-7">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              ENGINEERING HIGHLIGHTS
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack & Footer Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {(project.techStack || []).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#0B0B0D] px-2.5 py-1 font-mono text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
              <Eye className="h-4 w-4" />
              {project.viewsCount || 0} views
            </span>
            <button
              type="button"
              onClick={() => onLikeProject(project.slug)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                isLiked
                  ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]"
                  : "border-white/15 bg-[#0B0B0D] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-[#FF5A1F]" : ""}`} />
              {isLiked ? "Appreciated" : "Appreciate"} ({project.likesCount || 0})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
