 import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import process from "node:process";
import { prisma } from "./config/prisma.js";

import authRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import journalRoutes from "./routes/journalRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

const PORT = process.env.PORT || 5000;

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

// JSON middleware
app.use(express.json({ limit: "10kb" }));

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to MindMate AI Backend!",
    status: "Running",
  });
});

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      success: true,
      message: "MindMate AI Backend is running!",
      database: "Connected successfully",
    });
  } catch (error) {
    console.error("Database Error:", error);

    return res.status(503).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Mood routes
app.use("/api/moods", moodRoutes);

// Journal routes
app.use("/api/journal", journalRoutes);

// AI Companion routes
app.use("/api/chat", chatRoutes);

// Invalid route handler
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Server Error:", error);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`MindMate AI Backend running on port ${PORT}`);
});