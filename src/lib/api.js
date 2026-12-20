const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  baseUrl: API_BASE,

  // Public Portfolio
  getProjects: (category) =>
    request(`/api/portfolio/projects${category && category !== "All" ? `?category=${encodeURIComponent(category)}` : ""}`),
  getProject: (slug) => request(`/api/portfolio/projects/${encodeURIComponent(slug)}`),
  likeProject: (slug, payload) =>
    request(`/api/portfolio/projects/${encodeURIComponent(slug)}/like`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getPublicStats: () => request("/api/portfolio/stats/public"),
  submitContact: (payload) =>
    request("/api/portfolio/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getCvDownloadUrl: ({ visitorId, sessionId, ref }) => {
    const params = new URLSearchParams();
    if (visitorId) params.set("visitorId", visitorId);
    if (sessionId) params.set("sessionId", sessionId);
    if (ref) params.set("ref", ref);
    const qs = params.toString();
    return `${API_BASE}/api/portfolio/cv${qs ? `?${qs}` : ""}`;
  },

  // Tracking
  trackVisit: (payload) =>
    request("/api/track/visit", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  trackEvent: (payload) =>
    request("/api/track/event", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  trackHeartbeat: (payload) =>
    request("/api/track/heartbeat", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Admin Analytics API
  adminLogin: (email, password) =>
    request("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  getAdminOverview: (token, days = 30) =>
    request(`/api/admin/overview?days=${days}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminCompanies: (token) =>
    request("/api/admin/companies", {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminVisits: (token, params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/admin/visits${qs ? `?${qs}` : ""}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  getAdminEvents: (token, limit = 50) =>
    request(`/api/admin/events?limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminLinks: (token) =>
    request("/api/admin/links", {
      headers: { Authorization: `Bearer ${token}` },
    }),
  createAdminLink: (token, payload) =>
    request("/api/admin/links", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    }),
  deleteAdminLink: (token, id) =>
    request(`/api/admin/links/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminMessages: (token) =>
    request("/api/admin/messages", {
      headers: { Authorization: `Bearer ${token}` },
    }),
  updateAdminMessage: (token, id, status) =>
    request(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),
  deleteAdminMessage: (token, id) =>
    request(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }),
};
