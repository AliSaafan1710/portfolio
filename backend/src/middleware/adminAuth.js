import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function requireAdminAuth(req, res, next) {
  // 1. Check x-admin-key header
  const apiKey = req.headers["x-admin-key"];
  if (apiKey && apiKey === env.admin.apiKey) {
    req.admin = { email: env.admin.email, authMethod: "api_key" };
    return next();
  }

  // 2. Check Authorization: Bearer <jwt>
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    try {
      const payload = jwt.verify(token, env.admin.jwtSecret);
      req.admin = payload;
      return next();
    } catch {
      return res.status(401).json({ error: "Invalid or expired admin token." });
    }
  }

  return res.status(401).json({ error: "Admin authentication required." });
}
