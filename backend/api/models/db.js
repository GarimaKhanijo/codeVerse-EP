import mongoose from "mongoose";

export const connectdb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/codecollab", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Database connected successfully!");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    console.log("db not connected");
  }
};
