import { createApp } from "../backend/src/app.js";
import { connectDB } from "../backend/src/config/db.js";

const app = createApp();

export default async function handler(req, res) {
  try {
    await connectDB();
    return app(req, res);
  } catch (err) {
    console.error("[Vercel API Error]", err);
    return res.status(500).json({ error: "Database connection failed." });
  }
}
