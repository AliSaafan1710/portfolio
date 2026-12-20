import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "page_view",
        "section_view",
        "project_view",
        "project_click",
        "project_like",
        "cv_download",
        "social_click",
        "contact_open",
        "contact_submit",
        "link_redirect",
      ],
      index: true,
    },
    visitorId: { type: String, default: "anonymous", index: true },
    sessionId: { type: String, default: null, index: true },
    companySlug: { type: String, default: null, index: true },
    companyName: { type: String, default: null },
    target: { type: String, default: "", index: true },
    ip: { type: String, default: "" },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

eventSchema.index({ createdAt: -1 });
eventSchema.index({ type: 1, createdAt: -1 });

export const Event = mongoose.model("Event", eventSchema);
