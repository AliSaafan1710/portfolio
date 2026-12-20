import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { redirectCompanyLink } from "./controllers/trackingController.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import adminRoutes from "./routes/adminRoutes.js";
import portfolioRoutes from "./routes/portfolioRoutes.js";
import trackingRoutes from "./routes/trackingRoutes.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes("*") || env.corsOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error("Origin is not allowed by CORS."));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: "30kb" }));
  if (env.nodeEnv !== "test") {
    app.use(morgan("dev"));
  }

  // Health check
  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      service: "ali-saafan-portfolio-backend",
      timestamp: new Date().toISOString(),
    });
  });

  // Short company redirect link: /go/:slug -> redirects to FRONTEND_URL/?ref=:slug
  app.get("/go/:slug", redirectCompanyLink);

  // API Routes
  app.use("/api/track", trackingRoutes);
  app.use("/api/portfolio", portfolioRoutes);
  app.use("/api/admin", adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
