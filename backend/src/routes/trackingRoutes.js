import { Router } from "express";
import { trackEvent, trackHeartbeat, trackVisit } from "../controllers/trackingController.js";
import { trackingLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/visit", trackingLimiter, trackVisit);
router.post("/event", trackingLimiter, trackEvent);
router.post("/heartbeat", trackingLimiter, trackHeartbeat);

export default router;
