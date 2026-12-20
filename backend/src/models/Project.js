import mongoose from "mongoose";

const metricSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    company: { type: String, default: "Nofal SEO", trim: true },
    year: { type: String, default: "2025" },
    role: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["Mobility", "Delivery", "Retail / POS", "Travel / OTA", "Charity / Social", "Full Stack"],
      default: "Full Stack",
      index: true,
    },
    summary: { type: String, required: true },
    highlights: { type: [String], default: [] },
    metrics: { type: [metricSchema], default: [] },
    techStack: { type: [String], default: [] },
    featured: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    viewsCount: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);
