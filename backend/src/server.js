import { createApp } from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { env } from "./config/env.js";

async function startServer() {
  await connectDB();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.info(`[Server] Portfolio Backend running on http://localhost:${env.port}`);
    console.info(`[Server] Environment: ${env.nodeEnv}`);
  });

  const shutdown = async (signal) => {
    console.info(`\n[Server] ${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

startServer().catch((err) => {
  console.error("[Server] Failed to start:", err);
  process.exit(1);
});
