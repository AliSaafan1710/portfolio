import {
  ArrowLeft,
  Building2,
  Check,
  Copy,
  Download,
  Eye,
  Link2,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { BrandLogo } from "./StackIcons.jsx";

const TOKEN_KEY = "ali_portfolio_admin_token";

function formatDuration(sec = 0) {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminDashboard({ onExit }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || "");
  const [email, setEmail] = useState("saafanali07@gmail.com");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("companies");
  const [loading, setLoading] = useState(false);
  const [overview, setOverview] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [visits, setVisits] = useState([]);
  const [links, setLinks] = useState([]);
  const [messages, setMessages] = useState([]);
  const [onlyCompanies, setOnlyCompanies] = useState(false);
  const [search, setSearch] = useState("");

  // New tracking link form
  const [newLink, setNewLink] = useState({ companyName: "", slug: "", recruiterName: "", targetRole: "" });
  const [creatingLink, setCreatingLink] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const loadAll = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [ov, comp, vis, lnk, msg] = await Promise.all([
        api.getAdminOverview(token, 30),
        api.getAdminCompanies(token),
        api.getAdminVisits(token, {
          limit: 50,
          ...(onlyCompanies ? { onlyCompanies: "true" } : {}),
          ...(search ? { search } : {}),
        }),
        api.getAdminLinks(token),
        api.getAdminMessages(token),
      ]);
      setOverview(ov);
      setCompanies(comp.companies || []);
      setVisits(vis.visits || []);
      setLinks(lnk.links || []);
      setMessages(msg.messages || []);
    } catch (err) {
      if (err.message.toLowerCase().includes("token") || err.message.toLowerCase().includes("auth")) {
        localStorage.removeItem(TOKEN_KEY);
        setToken("");
      }
    } finally {
      setLoading(false);
    }
  }, [token, onlyCompanies, search]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await api.adminLogin(email, password);
      localStorage.setItem(TOKEN_KEY, res.token);
      setToken(res.token);
      setPassword("");
    } catch (err) {
      setAuthError(err.message || "Invalid credentials.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
  };

  const handleCreateLink = async (e) => {
    e.preventDefault();
    if (!newLink.companyName.trim()) return;
    setCreatingLink(true);
    try {
      await api.createAdminLink(token, newLink);
      setNewLink({ companyName: "", slug: "", recruiterName: "", targetRole: "" });
      await loadAll();
    } catch (err) {
      alert(err.message);
    } finally {
      setCreatingLink(false);
    }
  };

  const handleCopy = (id, url) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDeleteLink = async (id) => {
    await api.deleteAdminLink(token, id);
    await loadAll();
  };

  const handleMessageStatus = async (id, status) => {
    await api.updateAdminMessage(token, id, status);
    await loadAll();
  };

  const handleDeleteMessage = async (id) => {
    await api.deleteAdminMessage(token, id);
    await loadAll();
  };

  // Login Gate
  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] px-6">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111114] p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-white">
              <BrandLogo className="h-5 w-auto text-[#FF5A1F]" />
              <span className="font-display text-base font-bold">Portfolio Analytics</span>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to site
            </button>
          </div>

          <div className="mt-6">
            <h1 className="font-display text-2xl font-extrabold text-white">Admin Sign In</h1>
            <p className="mt-1 text-xs text-zinc-400">
              Track visitors, companies, CV downloads, and custom recruiter links.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] py-3 text-sm font-bold text-black transition-colors hover:bg-[#FF6E38] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {loggingIn ? "Signing in..." : "Open Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const kpis = overview?.kpis || {};

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0B0B0D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-5 w-auto text-[#FF5A1F]" />
            <span className="font-display text-base font-bold">Visitor &amp; Company Monitor</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-300 hover:border-[#FF5A1F] hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-[#FF5A1F]" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-300 hover:border-white/35 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1.5 text-xs text-red-300 hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Total Visits", value: kpis.totalVisits ?? 0, icon: Eye },
            { label: "Unique Visitors", value: kpis.uniqueVisitors ?? 0, icon: Users },
            { label: "Company Visits", value: kpis.companyVisits ?? 0, icon: Building2, highlight: true },
            { label: "CV Downloads", value: kpis.cvDownloads ?? 0, icon: Download },
            { label: "Unread Messages", value: kpis.unreadMessages ?? 0, icon: Mail },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className={`rounded-2xl border p-5 ${
                  card.highlight
                    ? "border-[#FF5A1F]/40 bg-[#FF5A1F]/[0.06]"
                    : "border-white/[0.08] bg-[#111114]"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>{card.label}</span>
                  <Icon className={`h-4 w-4 ${card.highlight ? "text-[#FF5A1F]" : "text-zinc-500"}`} />
                </div>
                <div className="mt-3 font-display text-3xl font-extrabold text-white">
                  {card.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4">
          {[
            { id: "companies", label: `Companies (${companies.length})` },
            { id: "links", label: `Tracking Links (${links.length})` },
            { id: "visits", label: `All Visitors (${visits.length})` },
            { id: "messages", label: `Inbox (${messages.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-[#FF5A1F] text-black"
                  : "border border-white/10 bg-[#111114] text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: COMPANIES */}
        {activeTab === "companies" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
            {companies.length === 0 ? (
              <div className="p-10 text-center text-sm text-zinc-400">
                No company visits recorded yet. Create a custom link in the{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("links")}
                  className="text-[#FF5A1F] underline"
                >
                  Tracking Links
                </button>{" "}
                tab and share it with recruiters!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 bg-[#0B0B0D] font-mono text-[11px] uppercase text-zinc-400">
                    <tr>
                      <th className="px-5 py-3.5">Company / Source</th>
                      <th className="px-5 py-3.5">Visits</th>
                      <th className="px-5 py-3.5">CV Downloaded</th>
                      <th className="px-5 py-3.5">Projects Viewed</th>
                      <th className="px-5 py-3.5">Time Spent</th>
                      <th className="px-5 py-3.5">Last Seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {companies.map((c) => (
                      <tr key={c.companyName} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4">
                          <div className="font-semibold text-white">{c.companyName}</div>
                          <div className="font-mono text-xs text-zinc-500">
                            {c.targetRole || c.attributionSource}
                            {c.countries?.length ? ` · ${c.countries.join(", ")}` : ""}
                          </div>
                        </td>
                        <td className="px-5 py-4 font-mono text-zinc-200">
                          {c.totalVisits} ({c.uniqueVisitorsCount} unique)
                        </td>
                        <td className="px-5 py-4">
                          {c.cvDownloaded ? (
                            <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-xs text-emerald-300">
                              Yes
                            </span>
                          ) : (
                            <span className="font-mono text-xs text-zinc-500">No</span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-xs text-zinc-300">
                          {c.projectsViewed?.length ? c.projectsViewed.join(", ") : "—"}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-zinc-300">
                          {formatDuration(c.totalDurationSeconds)}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-zinc-400">
                          {formatDate(c.lastSeenAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CUSTOM COMPANY TRACKING LINKS */}
        {activeTab === "links" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateLink}
              className="h-fit rounded-2xl border border-white/[0.08] bg-[#111114] p-6 lg:col-span-4"
            >
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <Link2 className="h-4 w-4 text-[#FF5A1F]" />
                Generate Company Link
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Send a custom link when applying to a company so you know the exact moment they open your portfolio.
              </p>

              <div className="mt-5 space-y-3.5">
                <input
                  type="text"
                  required
                  placeholder="Company Name (e.g. Paymob)"
                  value={newLink.companyName}
                  onChange={(e) => setNewLink({ ...newLink, companyName: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
                <input
                  type="text"
                  placeholder="Custom slug (optional, e.g. paymob-hr)"
                  value={newLink.slug}
                  onChange={(e) => setNewLink({ ...newLink, slug: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
                <input
                  type="text"
                  placeholder="Target Role (e.g. Senior Backend)"
                  value={newLink.targetRole}
                  onChange={(e) => setNewLink({ ...newLink, targetRole: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
                <input
                  type="text"
                  placeholder="Recruiter Name (optional)"
                  value={newLink.recruiterName}
                  onChange={(e) => setNewLink({ ...newLink, recruiterName: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
                <button
                  type="submit"
                  disabled={creatingLink}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] py-2.5 text-sm font-bold text-black hover:bg-[#FF6E38]"
                >
                  <Plus className="h-4 w-4" />
                  {creatingLink ? "Creating..." : "Create Tracking Link"}
                </button>
              </div>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {links.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-10 text-center text-sm text-zinc-400">
                  No tracking links created yet.
                </div>
              ) : (
                links.map((link) => {
                  const shareUrl = `${window.location.origin}/?ref=${link.slug}`;
                  return (
                    <div
                      key={link._id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114] p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-lg font-bold text-white">
                            {link.companyName}
                          </span>
                          {link.targetRole && (
                            <span className="rounded-full border border-white/10 bg-[#0B0B0D] px-2.5 py-0.5 text-[11px] text-zinc-300">
                              {link.targetRole}
                            </span>
                          )}
                        </div>
                        <div className="mt-1 font-mono text-xs text-[#FF5A1F]">{shareUrl}</div>
                        <div className="mt-2 flex flex-wrap gap-4 font-mono text-[11px] text-zinc-400">
                          <span>Clicks: {link.clicksCount}</span>
                          <span>Unique: {link.uniqueVisitorsCount}</span>
                          <span>CV Downloads: {link.cvDownloadsCount}</span>
                          <span>Last opened: {formatDate(link.lastOpenedAt)}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(link._id, shareUrl)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0B0D] px-3.5 py-2 text-xs font-medium text-white hover:border-[#FF5A1F]"
                        >
                          {copiedId === link._id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Link
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLink(link._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:border-red-500/40 hover:text-red-400"
                          title="Delete link"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 3: ALL VISITORS */}
        {activeTab === "visits" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Search company, country, city, IP, referrer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-sm rounded-full border border-white/10 bg-[#111114] px-4 py-2 text-xs text-white outline-none focus:border-[#FF5A1F]"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={onlyCompanies}
                  onChange={(e) => setOnlyCompanies(e.target.checked)}
                  className="accent-[#FF5A1F]"
                />
                Companies / Recruiters only
              </label>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 bg-[#0B0B0D] font-mono uppercase text-zinc-400">
                    <tr>
                      <th className="px-4 py-3">Company / Org</th>
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Referrer</th>
                      <th className="px-4 py-3">Device</th>
                      <th className="px-4 py-3">Duration</th>
                      <th className="px-4 py-3">CV</th>
                      <th className="px-4 py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {visits.map((v) => (
                      <tr key={v._id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3">
                          <div className="font-medium text-white">
                            {v.companyName || v.org || "Direct Visitor"}
                          </div>
                          <div className="font-mono text-[11px] text-zinc-500">{v.ip}</div>
                        </td>
                        <td className="px-4 py-3 text-zinc-300">
                          {v.city ? `${v.city}, ` : ""}
                          {v.country}
                        </td>
                        <td className="px-4 py-3 font-mono text-zinc-400">{v.referrerHost}</td>
                        <td className="px-4 py-3 text-zinc-300">
                          {v.deviceType} · {v.browser}
                        </td>
                        <td className="px-4 py-3 font-mono text-zinc-300">
                          {formatDuration(v.durationSeconds)}
                        </td>
                        <td className="px-4 py-3">
                          {v.cvDownloaded ? (
                            <span className="text-emerald-400">Yes</span>
                          ) : (
                            <span className="text-zinc-600">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-mono text-zinc-400">
                          {formatDate(v.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: INBOX MESSAGES */}
        {activeTab === "messages" && (
          <div className="mt-6 space-y-3">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-10 text-center text-sm text-zinc-400">
                No messages yet.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m._id}
                  className="rounded-2xl border border-white/[0.08] bg-[#111114] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-base font-bold text-white">{m.name}</span>
                        {m.company && (
                          <span className="rounded-full bg-[#FF5A1F]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#FF5A1F]">
                            {m.company}
                          </span>
                        )}
                        <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase text-zinc-400">
                          {m.status}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-zinc-400">
                        {m.email} {m.role ? `· ${m.role}` : ""} · {formatDate(m.createdAt)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {m.status !== "read" && (
                        <button
                          type="button"
                          onClick={() => handleMessageStatus(m._id, "read")}
                          className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300 hover:border-[#FF5A1F] hover:text-white"
                        >
                          Mark Read
                        </button>
                      )}
                      {m.status !== "replied" && (
                        <button
                          type="button"
                          onClick={() => handleMessageStatus(m._id, "replied")}
                          className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300"
                        >
                          Replied
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(m._id)}
                        className="rounded-full border border-white/10 p-1.5 text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">
                    {m.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
