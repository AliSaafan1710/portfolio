import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { ContactMessage } from "../models/ContactMessage.js";
import { Event } from "../models/Event.js";
import { Project } from "../models/Project.js";
import { TrackingLink } from "../models/TrackingLink.js";
import { Visit } from "../models/Visit.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * POST /api/admin/login
 */
export const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    email.trim().toLowerCase() !== env.admin.email.toLowerCase() ||
    password !== env.admin.password
  ) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  const token = jwt.sign({ email: env.admin.email, role: "admin" }, env.admin.jwtSecret, {
    expiresIn: env.admin.jwtExpiresIn,
  });

  res.json({
    token,
    admin: { email: env.admin.email, role: "admin" },
  });
});

/**
 * GET /api/admin/overview
 * High-level analytics dashboard summary for Ali.
 */
export const getAdminOverview = asyncHandler(async (req, res) => {
  const days = Math.min(Math.max(Number(req.query.days) || 30, 1), 365);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const nonBotFilter = { deviceType: { $ne: "bot" } };

  const [
    totalVisits,
    uniqueVisitorsArr,
    companyVisits,
    cvDownloads,
    unreadMessages,
    totalMessages,
    activeTrackingLinks,
    topCountries,
    topReferrers,
    deviceBreakdown,
    dailyVisits,
    topProjects,
  ] = await Promise.all([
    Visit.countDocuments(nonBotFilter),
    Visit.distinct("visitorId", nonBotFilter),
    Visit.countDocuments({ ...nonBotFilter, isRecruiterOrCompany: true }),
    Event.countDocuments({ type: "cv_download" }),
    ContactMessage.countDocuments({ status: "new" }),
    ContactMessage.countDocuments(),
    TrackingLink.countDocuments({ isActive: true }),
    Visit.aggregate([
      { $match: nonBotFilter },
      { $group: { _id: "$country", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
      { $project: { country: "$_id", count: 1, _id: 0 } },
    ]),
    Visit.aggregate([
      { $match: nonBotFilter },
      { $group: { _id: "$referrerHost", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
      { $project: { referrer: "$_id", count: 1, _id: 0 } },
    ]),
    Visit.aggregate([
      { $match: nonBotFilter },
      { $group: { _id: "$deviceType", count: { $sum: 1 } } },
      { $project: { deviceType: "$_id", count: 1, _id: 0 } },
    ]),
    Visit.aggregate([
      { $match: { ...nonBotFilter, createdAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          visits: { $sum: 1 },
          companyVisits: { $sum: { $cond: ["$isRecruiterOrCompany", 1, 0] } },
          uniqueVisitors: { $addToSet: "$visitorId" },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          date: "$_id",
          visits: 1,
          companyVisits: 1,
          uniqueVisitors: { $size: "$uniqueVisitors" },
          _id: 0,
        },
      },
    ]),
    Project.find().sort({ viewsCount: -1, likesCount: -1 }).limit(8).select("slug title viewsCount likesCount category").lean(),
  ]);

  res.json({
    periodDays: days,
    kpis: {
      totalVisits,
      uniqueVisitors: uniqueVisitorsArr.length,
      companyVisits,
      cvDownloads,
      unreadMessages,
      totalMessages,
      activeTrackingLinks,
    },
    charts: {
      dailyVisits,
      topCountries,
      topReferrers,
      deviceBreakdown,
      topProjects,
    },
  });
});

/**
 * GET /api/admin/visits
 * Paginated, filterable log of everyone who opened the portfolio.
 */
export const getVisits = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 25, 1), 100);
  const { onlyCompanies, companySlug, country, search, includeBots } = req.query;

  const filter = {};
  if (includeBots !== "true") filter.deviceType = { $ne: "bot" };
  if (onlyCompanies === "true") filter.isRecruiterOrCompany = true;
  if (companySlug) filter.companySlug = String(companySlug).toLowerCase();
  if (country) filter.country = country;
  if (search) {
    const regex = new RegExp(String(search).trim(), "i");
    filter.$or = [
      { companyName: regex },
      { companySlug: regex },
      { org: regex },
      { city: regex },
      { country: regex },
      { referrerHost: regex },
      { ip: regex },
    ];
  }

  const [total, visits] = await Promise.all([
    Visit.countDocuments(filter),
    Visit.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
  ]);

  res.json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    visits,
  });
});

/**
 * GET /api/admin/companies
 * Aggregated company & recruiter intelligence report:
 * Shows every company that opened the portfolio, how many times, whether they downloaded the CV,
 * which projects they viewed, and total time spent.
 */
export const getCompanyInsights = asyncHandler(async (_req, res) => {
  const companies = await Visit.aggregate([
    { $match: { isRecruiterOrCompany: true, deviceType: { $ne: "bot" } } },
    {
      $group: {
        _id: { $ifNull: ["$companyName", "$org"] },
        companySlug: { $first: "$companySlug" },
        recruiterName: { $first: "$recruiterName" },
        targetRole: { $first: "$targetRole" },
        attributionSource: { $first: "$attributionSource" },
        totalVisits: { $sum: 1 },
        uniqueVisitors: { $addToSet: "$visitorId" },
        countries: { $addToSet: "$country" },
        cities: { $addToSet: "$city" },
        cvDownloaded: { $max: "$cvDownloaded" },
        totalDurationSeconds: { $sum: "$durationSeconds" },
        projectsViewedNested: { $push: "$projectsViewed" },
        firstSeenAt: { $min: "$createdAt" },
        lastSeenAt: { $max: "$lastActiveAt" },
      },
    },
    { $sort: { lastSeenAt: -1 } },
    {
      $project: {
        companyName: "$_id",
        companySlug: 1,
        recruiterName: 1,
        targetRole: 1,
        attributionSource: 1,
        totalVisits: 1,
        uniqueVisitorsCount: { $size: "$uniqueVisitors" },
        countries: 1,
        cities: 1,
        cvDownloaded: 1,
        totalDurationSeconds: 1,
        projectsViewed: {
          $reduce: {
            input: "$projectsViewedNested",
            initialValue: [],
            in: { $setUnion: ["$$value", "$$this"] },
          },
        },
        firstSeenAt: 1,
        lastSeenAt: 1,
        _id: 0,
      },
    },
  ]);

  res.json({ count: companies.length, companies });
});

/**
 * GET /api/admin/links
 */
export const listTrackingLinks = asyncHandler(async (_req, res) => {
  const links = await TrackingLink.find().sort({ createdAt: -1 }).lean();
  const formatted = links.map((link) => ({
    ...link,
    uniqueVisitorsCount: link.uniqueVisitors?.length || 0,
    portfolioUrl: `${env.frontendUrl}/?ref=${link.slug}`,
    shortRedirectPath: `/go/${link.slug}`,
  }));
  res.json({ count: formatted.length, links: formatted });
});

/**
 * POST /api/admin/links
 * Create a custom tracking link for a specific company or recruiter.
 */
export const createTrackingLink = asyncHandler(async (req, res) => {
  const { companyName, slug: rawSlug, recruiterName = "", targetRole = "", notes = "" } = req.body ?? {};

  if (!companyName || typeof companyName !== "string" || companyName.trim().length < 2) {
    return res.status(400).json({ error: "companyName is required (at least 2 characters)." });
  }

  const slug = (rawSlug || companyName)
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (!slug) {
    return res.status(400).json({ error: "Could not generate a valid slug. Use English letters/numbers." });
  }

  const link = await TrackingLink.create({
    slug,
    companyName: companyName.trim(),
    recruiterName: String(recruiterName).trim(),
    targetRole: String(targetRole).trim(),
    notes: String(notes).trim(),
  });

  res.status(201).json({
    link: {
      ...link.toObject(),
      uniqueVisitorsCount: 0,
      portfolioUrl: `${env.frontendUrl}/?ref=${link.slug}`,
      shortRedirectPath: `/go/${link.slug}`,
    },
  });
});

/**
 * PATCH /api/admin/links/:id
 */
export const updateTrackingLink = asyncHandler(async (req, res) => {
  const allowed = ["companyName", "recruiterName", "targetRole", "notes", "isActive"];
  const updates = {};
  for (const key of allowed) {
    if (req.body?.[key] !== undefined) updates[key] = req.body[key];
  }

  const link = await TrackingLink.findByIdAndUpdate(req.params.id, updates, { new: true }).lean();
  if (!link) return res.status(404).json({ error: "Tracking link not found." });

  res.json({
    link: {
      ...link,
      uniqueVisitorsCount: link.uniqueVisitors?.length || 0,
      portfolioUrl: `${env.frontendUrl}/?ref=${link.slug}`,
      shortRedirectPath: `/go/${link.slug}`,
    },
  });
});

/**
 * DELETE /api/admin/links/:id
 */
export const deleteTrackingLink = asyncHandler(async (req, res) => {
  const deleted = await TrackingLink.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Tracking link not found." });
  res.json({ deleted: true });
});

/**
 * GET /api/admin/messages
 */
export const listMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 }).limit(100).lean();
  res.json({ count: messages.length, messages });
});

/**
 * PATCH /api/admin/messages/:id
 */
export const updateMessageStatus = asyncHandler(async (req, res) => {
  const { status } = req.body ?? {};
  if (!["new", "read", "replied", "archived"].includes(status)) {
    return res.status(400).json({ error: "Invalid status." });
  }
  const message = await ContactMessage.findByIdAndUpdate(req.params.id, { status }, { new: true }).lean();
  if (!message) return res.status(404).json({ error: "Message not found." });
  res.json({ message });
});

/**
 * DELETE /api/admin/messages/:id
 */
export const deleteMessage = asyncHandler(async (req, res) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Message not found." });
  res.json({ deleted: true });
});

/**
 * GET /api/admin/events
 * Live activity stream (CV downloads, project views, contact opens, etc.).
 */
export const listRecentEvents = asyncHandler(async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
  const { type, companySlug } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (companySlug) filter.companySlug = String(companySlug).toLowerCase();

  const events = await Event.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
  res.json({ count: events.length, events });
});
