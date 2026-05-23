import { MONGODB_URI } from "../config";
import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  await mongoose.connect(MONGODB_URI);
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
