import dotenv from "dotenv";
// 1. MUST BE AT THE TOP: Load environment variables before anything else
dotenv.config(); 

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import userRouter from "./routes/userRoutes.js";
import imageRouter from "./routes/imageRoutes.js";

// Check if URI is actually loading
if (!process.env.MONGO_URI) {
    console.error("❌ ERROR: MONGO_URI is not defined in your .env file!");
    process.exit(1);
}

console.log("MONGO URI 👉", process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);

app.get("/", (req, res) => res.send("API Working"));

// 🔥 MongoDB connection + server start
const startServer = async () => {
  try {
    // We use the EXACT name from your .env file
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 🚀`);
    });

  } catch (error) {
    console.error("Failed to start server ❌", error.message);
    process.exit(1);
  }
};

startServer();