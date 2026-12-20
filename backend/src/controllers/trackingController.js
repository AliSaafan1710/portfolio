import crypto from "crypto";
import { env } from "../config/env.js";
import { Event } from "../models/Event.js";
import { TrackingLink } from "../models/TrackingLink.js";
import { Visit } from "../models/Visit.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { isLikelyCorporateOrg, isRecruiterReferrer, lookupIpGeo } from "../utils/geoLookup.js";
import { extractClientIp, extractReferrerHost } from "../utils/ipHelper.js";
import { parseUserAgent } from "../utils/userAgent.js";

/**
 * POST /api/track/visit
 * Records a new visitor session, detects company/recruiter attribution, IP geo/org, and device info.
 */
export const trackVisit = asyncHandler(async (req, res) => {
  const {
    visitorId: incomingVisitorId,
    companySlug: rawSlug,
    ref,
    utmSource = "",
    utmMedium = "",
    utmCampaign = "",
    referrer = "",
    landingPath = "/",
    pageTitle = "",
    language = "",
    screenResolution = "",
  } = req.body ?? {};

  const visitorId =
    typeof incomingVisitorId === "string" && incomingVisitorId.trim().length >= 8
      ? incomingVisitorId.trim().slice(0, 80)
      : crypto.randomUUID();
  const sessionId = crypto.randomUUID();

  const ip = extractClientIp(req);
  const uaString = req.headers["user-agent"] || "";
  const { browser, os, deviceType } = parseUserAgent(uaString);
  const geo = await lookupIpGeo(ip);
  const referrerHost = extractReferrerHost(referrer);

  const candidateSlug = (rawSlug || ref || "").toString().trim().toLowerCase().replace(/[^a-z0-9-]/g, "");

  let companySlug = null;
  let companyName = null;
  let recruiterName = null;
  let targetRole = null;
  let isRecruiterOrCompany = false;
  let attributionSource = "direct";

  if (candidateSlug) {
    const link = await TrackingLink.findOne({ slug: candidateSlug, isActive: true });
    if (link) {
      companySlug = link.slug;
      companyName = link.companyName;
      recruiterName = link.recruiterName || null;
      targetRole = link.targetRole || null;
      isRecruiterOrCompany = true;
      attributionSource = "tracking_link";

      await TrackingLink.updateOne(
        { _id: link._id },
        {
          $inc: { clicksCount: 1 },
          $addToSet: { uniqueVisitors: visitorId },
          $set: { lastOpenedAt: new Date() },
        }
      );
    } else {
      companySlug = candidateSlug;
      companyName = candidateSlug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      isRecruiterOrCompany = true;
      attributionSource = "tracking_link";
    }
  } else if (utmSource) {
    attributionSource = "utm";
    if (isRecruiterReferrer(utmSource) || /hr|recruit|hire|job|career/i.test(`${utmSource} ${utmCampaign}`)) {
      isRecruiterOrCompany = true;
      companyName = utmCampaign || utmSource;
    }
  } else if (isRecruiterReferrer(referrerHost)) {
    isRecruiterOrCompany = true;
    attributionSource = "referrer";
    companyName = `Recruiter via ${referrerHost}`;
  } else if (isLikelyCorporateOrg(geo.org, geo.isp)) {
    isRecruiterOrCompany = true;
    attributionSource = "ip_org";
    companyName = geo.org;
  }

  const visit = await Visit.create({
    visitorId,
    sessionId,
    ip,
    country: geo.country,
    countryCode: geo.countryCode,
    region: geo.region,
    city: geo.city,
    timezone: geo.timezone,
    isp: geo.isp,
    org: geo.org,
    asn: geo.asn,
    companySlug,
    companyName,
    recruiterName,
    targetRole,
    isRecruiterOrCompany,
    attributionSource,
    referrer: referrer || "Direct",
    referrerHost,
    utmSource: String(utmSource).slice(0, 100),
    utmMedium: String(utmMedium).slice(0, 100),
    utmCampaign: String(utmCampaign).slice(0, 120),
    userAgent: uaString.slice(0, 500),
    browser,
    os,
    deviceType,
    language: String(language).slice(0, 30),
    screenResolution: String(screenResolution).slice(0, 30),
    landingPath: String(landingPath).slice(0, 200),
    pagesViewed: [{ path: String(landingPath).slice(0, 200), title: String(pageTitle).slice(0, 120) }],
    lastActiveAt: new Date(),
  });

  await Event.create({
    type: "page_view",
    visitorId,
    sessionId,
    companySlug,
    companyName,
    target: String(landingPath).slice(0, 200),
    ip,
    metadata: { referrerHost, country: geo.country, deviceType },
  });

  res.status(201).json({
    visitorId: visit.visitorId,
    sessionId: visit.sessionId,
    companyName: visit.companyName,
  });
});

/**
 * POST /api/track/event
 * Records interactive portfolio events (project clicks, CV downloads, social clicks, section views).
 */
export const trackEvent = asyncHandler(async (req, res) => {
  const { type, visitorId = "anonymous", sessionId = null, companySlug = null, target = "", metadata = {} } =
    req.body ?? {};

  const allowedTypes = [
    "page_view",
    "section_view",
    "project_view",
    "project_click",
    "project_like",
    "cv_download",
    "social_click",
    "contact_open",
    "contact_submit",
  ];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({ error: `Invalid event type. Allowed: ${allowedTypes.join(", ")}` });
  }

  const ip = extractClientIp(req);
  let resolvedCompanyName = null;
  let resolvedCompanySlug = companySlug || null;

  if (sessionId) {
    const visit = await Visit.findOne({ sessionId }).select("companySlug companyName");
    if (visit) {
      resolvedCompanySlug = resolvedCompanySlug || visit.companySlug;
      resolvedCompanyName = visit.companyName;

      const update = { $set: { lastActiveAt: new Date() } };
      if (type === "cv_download") update.$set.cvDownloaded = true;
      if ((type === "project_view" || type === "project_click") && target) {
        update.$addToSet = { projectsViewed: String(target).slice(0, 100) };
      }
      if (type === "page_view" && target) {
        update.$push = { pagesViewed: { path: String(target).slice(0, 200), viewedAt: new Date() } };
      }
      await Visit.updateOne({ sessionId }, update);
    }
  }

  if (type === "cv_download" && resolvedCompanySlug) {
    await TrackingLink.updateOne({ slug: resolvedCompanySlug }, { $inc: { cvDownloadsCount: 1 } });
  }

  await Event.create({
    type,
    visitorId: String(visitorId).slice(0, 80),
    sessionId,
    companySlug: resolvedCompanySlug,
    companyName: resolvedCompanyName,
    target: String(target).slice(0, 200),
    ip,
    metadata: typeof metadata === "object" && metadata !== null ? metadata : {},
  });

  res.status(201).json({ recorded: true });
});

/**
 * POST /api/track/heartbeat
 * Keeps track of active session time-on-site.
 */
export const trackHeartbeat = asyncHandler(async (req, res) => {
  const { sessionId, durationDelta = 15, currentPath } = req.body ?? {};
  if (!sessionId) {
    return res.status(400).json({ error: "sessionId is required." });
  }

  const safeDelta = Math.min(Math.max(Number(durationDelta) || 0, 0), 120);
  const update = {
    $inc: { durationSeconds: safeDelta },
    $set: { lastActiveAt: new Date() },
  };

  if (currentPath && typeof currentPath === "string") {
    update.$push = {
      pagesViewed: {
        $each: [{ path: currentPath.slice(0, 200), viewedAt: new Date() }],
        $slice: -50,
      },
    };
  }

  await Visit.updateOne({ sessionId }, update);
  res.json({ ok: true });
});

/**
 * GET /go/:slug
 * Shareable short link for companies (e.g., /go/paymob).
 */
export const redirectCompanyLink = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");

  if (!slug) {
    return res.redirect(302, env.frontendUrl);
  }

  const ip = extractClientIp(req);
  const link = await TrackingLink.findOne({ slug, isActive: true });

  await Event.create({
    type: "link_redirect",
    visitorId: "redirect",
    companySlug: slug,
    companyName: link?.companyName || slug,
    target: `/go/${slug}`,
    ip,
    metadata: { userAgent: (req.headers["user-agent"] || "").slice(0, 200) },
  });

  const redirectUrl = `${env.frontendUrl}/?ref=${encodeURIComponent(slug)}`;
  return res.redirect(302, redirectUrl);
});
