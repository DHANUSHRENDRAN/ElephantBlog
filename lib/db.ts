import mongoose from "mongoose";

export async function connectDB() {
  if (mongoose.connections[0]?.readyState) return true;

  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/elephantDB");
    return true;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    return false;
  }
}
