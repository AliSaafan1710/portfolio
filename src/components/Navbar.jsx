import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/portfolioData.js";
import { BrandLogo } from "./StackIcons.jsx";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
];

export function Navbar({ activeSection, onNavigate, companyName }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0B0D]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Left Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("home");
          }}
          className="group flex items-center gap-3 text-white"
        >
          <BrandLogo className="h-6 w-auto text-white transition-colors group-hover:text-[#FF5A1F]" />
          <span className="font-display text-lg font-bold tracking-tight">{PROFILE.name}</span>
          {companyName && (
            <span className="hidden rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#FF5A1F] sm:inline-flex">
              Welcome, {companyName}
            </span>
          )}
        </a>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_#FF5A1F]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleClick("contact");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-sm font-medium text-white transition-all hover:border-[#FF5A1F] hover:bg-[#FF5A1F]/10 hover:text-[#FF5A1F]"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:border-white/30 hover:text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0D] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.id);
                }}
                className={`flex items-center justify-between text-base font-medium ${
                  activeSection === item.id ? "text-white" : "text-zinc-400"
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClick("contact");
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-2.5 text-sm font-semibold text-black"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
