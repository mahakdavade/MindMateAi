import express from "express";
import { prisma } from "../config/prisma.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's mood entries
router.get("/", protect, async (req, res) => {
  try {
    const moods = await prisma.moodEntry.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      moods,
    });
  } catch (error) {
    console.error("Get Moods Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch mood entries",
    });
  }
});

// Save or update today's mood
router.post("/", protect, async (req, res) => {
  try {
    const { mood, moodDate } = req.body;

    if (!mood || !moodDate) {
      return res.status(400).json({
        success: false,
        message: "Mood and date are required",
      });
    }

    const savedMood = await prisma.moodEntry.upsert({
      where: {
        userId_moodDate: {
          userId: req.user.userId,
          moodDate,
        },
      },
      update: {
        mood,
      },
      create: {
        userId: req.user.userId,
        mood,
        moodDate,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Mood saved successfully",
      mood: savedMood,
    });
  } catch (error) {
    console.error("Save Mood Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save mood",
    });
  }
});

export default router;