import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  if (!env.mongoUri) {
    throw new Error("MONGODB_URI (or URL) is not defined in environment variables.");
  }

  mongoose.set("strictQuery", true);

  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.info(`[DB] Connected to MongoDB (${mongoose.connection.name})`);
}

export async function disconnectDB() {
  await mongoose.disconnect();
  console.info("[DB] Disconnected from MongoDB");
}
