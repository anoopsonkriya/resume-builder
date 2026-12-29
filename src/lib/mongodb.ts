import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoose = await import("mongoose");
    await mongoose.default.connect(process.env.MONGO_URI!);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
