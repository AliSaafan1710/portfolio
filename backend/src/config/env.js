import "dotenv/config";

export const env = {
  port: Number(process.env.PORT) || 4500,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGODB_URI || process.env.URL || "",
  frontendUrl: (
    process.env.FRONTEND_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://portfolio-ali-zeta.vercel.app")
  ).replace(/\/+$/, ""),
  corsOrigins: (
    process.env.CORS_ORIGIN ||
    "http://localhost:5173,https://portfolio-ali-zeta.vercel.app"
  )
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  admin: {
    email: process.env.ADMIN_EMAIL || "saafanali07@gmail.com",
    password: process.env.ADMIN_PASSWORD || "AliSaafan@2026Admin",
    apiKey: process.env.ADMIN_API_KEY || "ali-portfolio-admin-secret-key-2026",
    jwtSecret: process.env.JWT_SECRET || "ali-portfolio-jwt-super-secret-2026",
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    toEmail: process.env.CONTACT_TO_EMAIL || "saafanali07@gmail.com",
  },
};
