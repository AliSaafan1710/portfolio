import { Router } from "express";
import {
  adminLogin,
  createTrackingLink,
  deleteMessage,
  deleteTrackingLink,
  getAdminOverview,
  getCompanyInsights,
  getVisits,
  listMessages,
  listRecentEvents,
  listTrackingLinks,
  updateMessageStatus,
  updateTrackingLink,
} from "../controllers/adminController.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/login", loginLimiter, adminLogin);

// All routes below require Admin JWT or x-admin-key
router.use(requireAdminAuth);

router.get("/overview", getAdminOverview);
router.get("/visits", getVisits);
router.get("/companies", getCompanyInsights);
router.get("/events", listRecentEvents);

router.get("/links", listTrackingLinks);
router.post("/links", createTrackingLink);
router.patch("/links/:id", updateTrackingLink);
router.delete("/links/:id", deleteTrackingLink);

router.get("/messages", listMessages);
router.patch("/messages/:id", updateMessageStatus);
router.delete("/messages/:id", deleteMessage);

export default router;
