import { motion } from "framer-motion";
import { ArrowUpRight, ChevronUp, Heart } from "lucide-react";
import { useMemo, useState } from "react";
import {
  FEATURED_PROJECT_ORDER,
  PROJECT_CARD_OVERRIDES,
  PROJECT_COVERS_MAP,
  PROJECT_GALLERY_MAP,
} from "../data/portfolioData.js";

const CATEGORIES = ["All", "Mobility", "Delivery", "Retail / POS", "Travel / OTA", "Charity / Social"];

export function WorkSection({ projects, loading, onSelectProject, onLikeProject, likedSlugs }) {
  const [showAll, setShowAll] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  // Featured 3 projects in exact mockup order: Spring, Doghri, Gold POS
  const featuredThree = useMemo(() => {
    const bySlug = new Map(projects.map((p) => [p.slug, p]));
    const ordered = FEATURED_PROJECT_ORDER.map((slug) => bySlug.get(slug)).filter(Boolean);
    if (ordered.length === 3) return ordered;
    return projects.slice(0, 3);
  }, [projects]);

  const displayedProjects = useMemo(() => {
    if (!showAll) return featuredThree;
    if (activeCategory === "All") {
      // Keep the 3 featured projects first, then the rest
      const featuredSet = new Set(FEATURED_PROJECT_ORDER);
      const rest = projects.filter((p) => !featuredSet.has(p.slug));
      return [...featuredThree, ...rest];
    }
    return projects.filter((p) => p.category === activeCategory);
  }, [showAll, featuredThree, projects, activeCategory]);

  return (
    <section id="work" className="relative border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Header Row — Matches Mockup */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[58px]">
            {showAll ? "All Projects" : "Featured Projects"}
            <span className="text-[#FF5A1F]">.</span>
          </h2>

          <button
            type="button"
            onClick={() => {
              setShowAll((prev) => !prev);
              setActiveCategory("All");
            }}
            className="group inline-flex w-fit items-center gap-1.5 border-b border-white/60 pb-1 text-sm font-medium text-zinc-100 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            {showAll ? (
              <>
                Show featured only
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                View all projects ({projects.length})
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </div>

        {/* Category Filter Pills (shown when expanded to all projects) */}
        {showAll && (
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#FF5A1F] font-semibold text-black"
                      : "border border-white/15 bg-[#111114] text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Projects 3-Column Card Grid */}
        {loading ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[440px] animate-pulse rounded-[22px] border border-white/[0.08] bg-[#111114]"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.map((project, idx) => {
              const override = PROJECT_CARD_OVERRIDES[project.slug] || {};
              const coverImg =
                PROJECT_COVERS_MAP[project.slug] ||
                project.coverImage ||
                (PROJECT_GALLERY_MAP[project.slug]?.[0] ?? null);
              const isArtworkCover = Boolean(PROJECT_COVERS_MAP[project.slug]);
              const shortDesc = override.shortDesc || project.summary;
              const tags = override.cardTags || (project.techStack || []).slice(0, 3);
              const isLiked = likedSlugs.has(project.slug);

              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
                  onClick={() => onSelectProject(project)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#0E0E10] transition-all duration-300 hover:border-[#FF5A1F]/55 hover:shadow-[0_18px_50px_rgba(255,90,31,0.12)]"
                >
                  {/* Top Visual Cover Area */}
                  <div className="relative aspect-[4/3.4] w-full overflow-hidden border-b border-white/10 bg-[#08080A]">
                    {coverImg ? (
                      <img
                        src={coverImg}
                        alt={project.title}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                          isArtworkCover ? "object-cover object-center" : "object-cover object-top opacity-90"
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#16161A] via-[#0E0E10] to-[#1A100B] p-6 text-center">
                        <span className="rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3 py-1 font-mono text-[11px] text-[#FF5A1F]">
                          {project.category}
                        </span>
                        <span className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white/90">
                          {project.title}
                        </span>
                        <span className="mt-1 font-mono text-xs text-zinc-500">
                          {project.company} · {project.year}
                        </span>
                      </div>
                    )}

                    {/* Subtle dark bottom vignette for seamless transition */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0E0E10]/70 to-transparent" />

                    {/* Subtle interactive like button floating top-right */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onLikeProject(project.slug);
                      }}
                      className={`absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] backdrop-blur-md transition-all ${
                        isLiked
                          ? "border-[#FF5A1F]/60 bg-[#FF5A1F]/20 text-[#FF5A1F]"
                          : "border-white/15 bg-black/50 text-zinc-300 opacity-0 hover:border-[#FF5A1F]/50 hover:text-[#FF5A1F] group-hover:opacity-100"
                      }`}
                      title="Appreciate project"
                    >
                      <Heart className={`h-3 w-3 ${isLiked ? "fill-[#FF5A1F]" : ""}`} />
                      <span>{project.likesCount || 0}</span>
                    </button>
                  </div>

                  {/* Bottom Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#FF5A1F]">
                          {project.title}
                        </h3>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-black">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-zinc-400">
                        {shortDesc}
                      </p>
                    </div>

                    {/* 3 Sleek Outline Pill Tags */}
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {tags.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/25 px-3.5 py-1 text-xs font-medium text-zinc-200 transition-colors group-hover:border-white/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
