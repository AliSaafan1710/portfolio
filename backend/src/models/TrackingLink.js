import mongoose from "mongoose";

const trackingLinkSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[a-z0-9-]+$/,
      index: true,
    },
    companyName: { type: String, required: true, trim: true },
    recruiterName: { type: String, trim: true, default: "" },
    targetRole: { type: String, trim: true, default: "" },
    notes: { type: String, trim: true, default: "" },
    isActive: { type: Boolean, default: true },
    clicksCount: { type: Number, default: 0 },
    uniqueVisitors: { type: [String], default: [] },
    cvDownloadsCount: { type: Number, default: 0 },
    lastOpenedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const TrackingLink = mongoose.model("TrackingLink", trackingLinkSchema);
