import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
  if (!env.mongoUri) {
    throw new Error("MONGODB_URI (or URL) is not defined in environment variables.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!globalThis.__portfolioMongoPromise) {
    mongoose.set("strictQuery", true);
    globalThis.__portfolioMongoPromise = mongoose
      .connect(env.mongoUri, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((conn) => {
        console.info(`[DB] Connected to MongoDB (${conn.connection.name})`);
        return conn;
      })
      .catch((err) => {
        globalThis.__portfolioMongoPromise = null;
        throw err;
      });
  }

  return globalThis.__portfolioMongoPromise;
}

export async function disconnectDB() {
  globalThis.__portfolioMongoPromise = null;
  await mongoose.disconnect();
  console.info("[DB] Disconnected from MongoDB");
}
