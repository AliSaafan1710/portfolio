import { Router } from "express";
import {
  downloadCv,
  getProjectBySlug,
  getPublicStats,
  likeProject,
  listProjects,
  submitContact,
} from "../controllers/portfolioController.js";
import { contactLimiter, trackingLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.get("/projects", listProjects);
router.get("/projects/:slug", getProjectBySlug);
router.post("/projects/:slug/like", trackingLimiter, likeProject);
router.get("/cv", downloadCv);
router.post("/contact", contactLimiter, submitContact);
router.get("/stats/public", getPublicStats);

export default router;
