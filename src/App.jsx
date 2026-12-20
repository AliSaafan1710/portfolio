import { BarChart3 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AboutSection } from "./components/AboutSection.jsx";
import { AdminDashboard } from "./components/AdminDashboard.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { ExperienceSection } from "./components/ExperienceSection.jsx";
import { Hero } from "./components/Hero.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { ProjectDetailsPage } from "./components/ProjectDetailsPage.jsx";
import { BrandLogo } from "./components/StackIcons.jsx";
import { WorkSection } from "./components/WorkSection.jsx";
import { FALLBACK_PROJECTS, FEATURED_PROJECT_ORDER, PROFILE } from "./data/portfolioData.js";
import { usePortfolioTracker } from "./hooks/usePortfolioTracker.js";
import { api } from "./lib/api.js";

function parseRoute() {
  const hash = window.location.hash || "";
  if (hash === "#/admin" || window.location.pathname === "/admin") {
    return { view: "admin", slug: null };
  }
  const projectMatch = hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  if (projectMatch) {
    return { view: "project", slug: projectMatch[1].toLowerCase() };
  }
  return { view: "home", slug: null };
}

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [activeSection, setActiveSection] = useState("home");
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [likedSlugs, setLikedSlugs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ali_liked_projects") || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  });

  const adminMode = route.view === "admin";
  const tracker = usePortfolioTracker(adminMode);

  useEffect(() => {
    const onHashChange = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Fetch projects from backend (fallback to local data if offline)
  useEffect(() => {
    if (adminMode) return;
    let active = true;
    api
      .getProjects()
      .then((res) => {
        if (active && Array.isArray(res.projects) && res.projects.length > 0) {
          setProjects(res.projects);
        } else if (active) {
          setProjects(FALLBACK_PROJECTS);
        }
      })
      .catch(() => {
        if (active) setProjects(FALLBACK_PROJECTS);
      })
      .finally(() => {
        if (active) setLoadingProjects(false);
      });
    return () => {
      active = false;
    };
  }, [adminMode]);

  // Keep projects ordered with featured 3 first for clean Next Project navigation
  const orderedProjects = useMemo(() => {
    const bySlug = new Map(projects.map((p) => [p.slug, p]));
    const first = FEATURED_PROJECT_ORDER.map((s) => bySlug.get(s)).filter(Boolean);
    const firstSet = new Set(FEATURED_PROJECT_ORDER);
    const rest = projects.filter((p) => !firstSet.has(p.slug));
    return [...first, ...rest];
  }, [projects]);

  const activeProject = useMemo(() => {
    if (route.view !== "project" || !route.slug) return null;
    return orderedProjects.find((p) => p.slug === route.slug) || null;
  }, [route, orderedProjects]);

  const nextProject = useMemo(() => {
    if (!activeProject || orderedProjects.length < 2) return null;
    const idx = orderedProjects.findIndex((p) => p.slug === activeProject.slug);
    return orderedProjects[(idx + 1) % orderedProjects.length];
  }, [activeProject, orderedProjects]);

  // Active nav section spy on scroll (home view only)
  useEffect(() => {
    if (route.view !== "home") return;
    const sectionIds = ["home", "work", "experience", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.4] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route.view]);

  const scrollToSection = (id) => {
    if (route.view !== "home") {
      window.location.hash = "";
      setRoute({ view: "home", slug: null });
      setActiveSection(id);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
      tracker.trackEvent("section_view", id);
      return;
    }
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    tracker.trackEvent("section_view", id);
  };

  const handleSelectProject = (project) => {
    window.location.hash = `#/projects/${project.slug}`;
    setRoute({ view: "project", slug: project.slug });
    tracker.trackEvent("project_view", project.slug, { title: project.title });

    api
      .getProject(project.slug)
      .then((res) => {
        if (res.project) {
          setProjects((prev) => prev.map((p) => (p.slug === res.project.slug ? res.project : p)));
        }
      })
      .catch(() => {});
  };

  const handleBackToProjects = () => {
    window.location.hash = "";
    setRoute({ view: "home", slug: null });
    setActiveSection("work");
    setTimeout(() => {
      const el = document.getElementById("work");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const handleLikeProject = (slug) => {
    if (likedSlugs.has(slug)) return;
    const next = new Set(likedSlugs);
    next.add(slug);
    setLikedSlugs(next);
    try {
      localStorage.setItem("ali_liked_projects", JSON.stringify([...next]));
    } catch {
      // ignore
    }

    setProjects((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, likesCount: (p.likesCount || 0) + 1 } : p))
    );

    api
      .likeProject(slug, {
        visitorId: tracker.visitorId,
        sessionId: tracker.sessionId,
        companySlug: tracker.companySlug,
      })
      .catch(() => {});
  };

  const openAdmin = () => {
    window.location.hash = "#/admin";
    setRoute({ view: "admin", slug: null });
  };

  const exitAdmin = () => {
    window.location.hash = "";
    setRoute({ view: "home", slug: null });
  };

  if (adminMode) {
    return <AdminDashboard onExit={exitAdmin} />;
  }

  const cvDownloadUrl = api.getCvDownloadUrl({
    visitorId: tracker.visitorId,
    sessionId: tracker.sessionId,
    ref: tracker.companySlug,
  });

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      <Navbar
        activeSection={route.view === "project" ? "work" : activeSection}
        onNavigate={scrollToSection}
        companyName={tracker.companyName}
      />

      {route.view === "project" && activeProject ? (
        <ProjectDetailsPage
          project={activeProject}
          nextProject={nextProject}
          onBack={handleBackToProjects}
          onSelectProject={handleSelectProject}
          onLikeProject={handleLikeProject}
          isLiked={likedSlugs.has(activeProject.slug)}
        />
      ) : (
        <main>
          <Hero
            onViewWork={() => scrollToSection("work")}
            cvDownloadUrl={cvDownloadUrl}
            onCvClick={() => tracker.trackEvent("cv_download", "hero_button")}
          />

          <WorkSection
            projects={projects}
            loading={loadingProjects}
            onSelectProject={handleSelectProject}
            onLikeProject={handleLikeProject}
            likedSlugs={likedSlugs}
          />

          <ExperienceSection />

          <AboutSection />

          <ContactSection
            visitorId={tracker.visitorId}
            sessionId={tracker.sessionId}
            companySlug={tracker.companySlug}
            onSocialClick={(platform) => tracker.trackEvent("social_click", platform)}
          />
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <BrandLogo className="h-4 w-auto text-zinc-300" />
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. Built in Cairo.
            </span>
          </div>

          <button
            type="button"
            onClick={openAdmin}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[11px] text-zinc-500 transition-colors hover:border-[#FF5A1F]/40 hover:text-[#FF5A1F]"
            title="Admin Analytics Dashboard"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Analytics
          </button>
        </div>
      </footer>
    </div>
  );
}
