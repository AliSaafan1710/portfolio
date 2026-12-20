import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { env } from "../config/env.js";
import { ContactMessage } from "../models/ContactMessage.js";
import { Event } from "../models/Event.js";
import { Project } from "../models/Project.js";
import { TrackingLink } from "../models/TrackingLink.js";
import { Visit } from "../models/Visit.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { extractClientIp } from "../utils/ipHelper.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CV_FILE_PATH = path.resolve(__dirname, "../../assets/Ali_Saafan_Full_Stack_Modern_CV_20_12_2026.pdf");

/**
 * GET /api/portfolio/projects
 */
export const listProjects = asyncHandler(async (req, res) => {
  const { category, featured } = req.query;
  const filter = {};
  if (category && category !== "All") filter.category = category;
  if (featured === "true") filter.featured = true;

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
  res.json({ count: projects.length, projects });
});

/**
 * GET /api/portfolio/projects/:slug
 */
export const getProjectBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || "").trim().toLowerCase();
  const project = await Project.findOneAndUpdate(
    { slug },
    { $inc: { viewsCount: 1 } },
    { new: true }
  ).lean();

  if (!project) {
    return res.status(404).json({ error: "Project not found." });
  }

  res.json({ project });
});

/**
 * POST /api/portfolio/projects/:slug/like
 */
export const likeProject = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || "").trim().toLowerCase();
  const { visitorId = "anonymous", sessionId = null, companySlug = null } = req.body ?? {};

  const project = await Project.findOneAndUpdate(
    { slug },
    { $inc: { likesCount: 1 } },
    { new: true }
  ).lean();

  if (!project) {
    return res.status(404).json({ error: "Project not found." });
  }

  await Event.create({
    type: "project_like",
    visitorId,
    sessionId,
    companySlug,
    target: slug,
    ip: extractClientIp(req),
  });

  res.json({ slug: project.slug, likesCount: project.likesCount });
});

/**
 * GET /api/portfolio/cv
 * Streams the CV PDF and automatically logs a cv_download event.
 */
export const downloadCv = asyncHandler(async (req, res) => {
  if (!fs.existsSync(CV_FILE_PATH)) {
    return res.status(404).json({ error: "CV file not found on server." });
  }

  const { visitorId = "anonymous", sessionId = null, ref = null } = req.query;
  const ip = extractClientIp(req);
  const companySlug = ref ? String(ref).trim().toLowerCase() : null;

  await Event.create({
    type: "cv_download",
    visitorId: String(visitorId).slice(0, 80),
    sessionId: sessionId ? String(sessionId) : null,
    companySlug,
    target: "Ali_Saafan_Full_Stack_Modern_CV_20_12_2026.pdf",
    ip,
  });

  if (sessionId) {
    await Visit.updateOne({ sessionId: String(sessionId) }, { $set: { cvDownloaded: true, lastActiveAt: new Date() } });
  }
  if (companySlug) {
    await TrackingLink.updateOne({ slug: companySlug }, { $inc: { cvDownloadsCount: 1 } });
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'attachment; filename="Ali_Saafan_Full_Stack_CV.pdf"');
  return res.sendFile(CV_FILE_PATH);
});

/**
 * POST /api/portfolio/contact
 * Stores the message in MongoDB and optionally sends an email via SMTP if configured.
 */
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, company = "", role = "", message, visitorId = null, sessionId = null, companySlug = null } =
    req.body ?? {};

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 120) {
    return res.status(400).json({ error: "Name must be between 2 and 120 characters." });
  }
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }
  if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 4000) {
    return res.status(400).json({ error: "Message must be between 10 and 4000 characters." });
  }

  const ip = extractClientIp(req);

  const saved = await ContactMessage.create({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    company: String(company).trim().slice(0, 120),
    role: String(role).trim().slice(0, 120),
    message: message.trim(),
    visitorId,
    sessionId,
    companySlug,
    ip,
  });

  await Event.create({
    type: "contact_submit",
    visitorId: visitorId || "anonymous",
    sessionId,
    companySlug,
    target: company ? `${name.trim()} (${company})` : name.trim(),
    ip,
  });

  // Optional SMTP email notification (non-blocking if SMTP is not configured)
  let emailSent = false;
  if (env.smtp.host && env.smtp.user && env.smtp.pass && env.smtp.toEmail) {
    try {
      const transporter = nodemailer.createTransport({
        host: env.smtp.host,
        port: env.smtp.port,
        secure: env.smtp.secure,
        auth: { user: env.smtp.user, pass: env.smtp.pass },
      });
      await transporter.sendMail({
        from: `"Ali Saafan Portfolio" <${env.smtp.user}>`,
        to: env.smtp.toEmail,
        replyTo: { name: name.trim(), address: email.trim() },
        subject: `New Portfolio Inquiry from ${name.trim()}${company ? ` — ${company}` : ""}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nCompany: ${company || "N/A"}\nRole: ${role || "N/A"}\n\n${message.trim()}`,
      });
      emailSent = true;
    } catch (mailErr) {
      console.warn("[SMTP] Email notification failed (message still saved in DB):", mailErr.message);
    }
  }

  res.status(201).json({
    message: "Thank you! Your message has been received.",
    id: saved._id,
    emailSent,
  });
});

/**
 * GET /api/portfolio/stats/public
 * Lightweight public stats for interactive UI badges (e.g., total visits, total projects).
 */
export const getPublicStats = asyncHandler(async (_req, res) => {
  const [totalProjects, totalVisits, totalCvDownloads] = await Promise.all([
    Project.countDocuments(),
    Visit.countDocuments({ deviceType: { $ne: "bot" } }),
    Event.countDocuments({ type: "cv_download" }),
  ]);

  res.json({
    totalProjects,
    totalVisits,
    totalCvDownloads,
    availableForWork: true,
  });
});
