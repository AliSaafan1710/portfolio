import mongoose from "mongoose";

const pageViewSchema = new mongoose.Schema(
  {
    path: { type: String, required: true, trim: true },
    title: { type: String, trim: true, default: "" },
    viewedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const visitSchema = new mongoose.Schema(
  {
    visitorId: { type: String, required: true, index: true },
    sessionId: { type: String, required: true, unique: true, index: true },

    // Network & Geo-Intelligence
    ip: { type: String, default: "unknown", index: true },
    country: { type: String, default: "Unknown", index: true },
    countryCode: { type: String, default: "" },
    region: { type: String, default: "" },
    city: { type: String, default: "" },
    timezone: { type: String, default: "" },
    isp: { type: String, default: "" },
    org: { type: String, default: "", index: true },
    asn: { type: String, default: "" },

    // Company / Recruiter Attribution
    companySlug: { type: String, default: null, index: true },
    companyName: { type: String, default: null, index: true },
    recruiterName: { type: String, default: null },
    targetRole: { type: String, default: null },
    isRecruiterOrCompany: { type: Boolean, default: false, index: true },
    attributionSource: {
      type: String,
      enum: ["tracking_link", "utm", "referrer", "ip_org", "direct"],
      default: "direct",
    },

    // Marketing / Referrer
    referrer: { type: String, default: "Direct" },
    referrerHost: { type: String, default: "Direct", index: true },
    utmSource: { type: String, default: "" },
    utmMedium: { type: String, default: "" },
    utmCampaign: { type: String, default: "" },

    // Client / Device
    userAgent: { type: String, default: "" },
    browser: { type: String, default: "Unknown" },
    os: { type: String, default: "Unknown" },
    deviceType: {
      type: String,
      enum: ["desktop", "mobile", "tablet", "bot", "unknown"],
      default: "desktop",
    },
    language: { type: String, default: "" },
    screenResolution: { type: String, default: "" },

    // Engagement
    landingPath: { type: String, default: "/" },
    pagesViewed: { type: [pageViewSchema], default: [] },
    durationSeconds: { type: Number, default: 0, min: 0 },
    cvDownloaded: { type: Boolean, default: false },
    projectsViewed: { type: [String], default: [] },
    lastActiveAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

visitSchema.index({ createdAt: -1 });
visitSchema.index({ companySlug: 1, createdAt: -1 });
visitSchema.index({ isRecruiterOrCompany: 1, createdAt: -1 });

export const Visit = mongoose.model("Visit", visitSchema);
