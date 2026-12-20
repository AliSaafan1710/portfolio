import { isPrivateIp } from "./ipHelper.js";

const geoCache = new Map();
const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const KNOWN_RECRUITER_REFERRERS = [
  "linkedin.com",
  "lnkd.in",
  "wuzzuf.net",
  "indeed.com",
  "glassdoor.com",
  "bayt.com",
  "wellfound.com",
  "angel.co",
  "greenhouse.io",
  "lever.co",
  "workable.com",
  "ashbyhq.com",
  "recruitee.com",
];

const CONSUMER_ISP_KEYWORDS = [
  "telecom egypt",
  "te data",
  "we ",
  "vodafone egypt",
  "orange egypt",
  "etisalat misr",
  "comcast",
  "verizon",
  "at&t",
  "charter",
  "t-mobile",
  "spectrum",
  "cox communications",
  "bt ",
  "virgin media",
  "stc ",
  "mobily",
  "zain",
  "du ",
  "etisalat",
  "cloudflare",
  "google llc",
  "amazon",
  "digitalocean",
  "hetzner",
];

export async function lookupIpGeo(ip) {
  if (isPrivateIp(ip)) {
    return {
      country: "Local / Private",
      countryCode: "LOCAL",
      region: "",
      city: "Localhost",
      timezone: "",
      isp: "Local Network",
      org: "",
      asn: "",
    };
  }

  const cached = geoCache.get(ip);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);

    const response = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Geo API HTTP ${response.status}`);
    }

    const json = await response.json();
    if (!json.success) {
      throw new Error(json.message || "Geo lookup failed");
    }

    const data = {
      country: json.country || "Unknown",
      countryCode: json.country_code || "",
      region: json.region || "",
      city: json.city || "",
      timezone: json.timezone?.id || "",
      isp: json.connection?.isp || "",
      org: json.connection?.org || "",
      asn: json.connection?.asn ? `AS${json.connection.asn}` : "",
    };

    geoCache.set(ip, { data, expiresAt: Date.now() + CACHE_TTL_MS });
    return data;
  } catch {
    return {
      country: "Unknown",
      countryCode: "",
      region: "",
      city: "",
      timezone: "",
      isp: "",
      org: "",
      asn: "",
    };
  }
}

export function isLikelyCorporateOrg(org, isp) {
  const candidate = (org || "").trim();
  if (!candidate) return false;
  const lower = candidate.toLowerCase();
  if (isp && lower === isp.trim().toLowerCase()) {
    // Often consumer ISP sets org === isp; check if it matches known consumer ISPs
    if (CONSUMER_ISP_KEYWORDS.some((kw) => lower.includes(kw))) return false;
  }
  return !CONSUMER_ISP_KEYWORDS.some((kw) => lower.includes(kw));
}

export function isRecruiterReferrer(referrerHost) {
  if (!referrerHost || referrerHost === "Direct") return false;
  const lower = referrerHost.toLowerCase();
  return KNOWN_RECRUITER_REFERRERS.some((domain) => lower === domain || lower.endsWith(`.${domain}`));
}
