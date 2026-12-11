import express from "express";
import { prisma } from "../config/prisma.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all journal entries
router.get("/", protect, async (req, res) => {
  try {
    const entries = await prisma.journalEntry.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      entries,
    });
  } catch (error) {
    console.error("Fetch Journal Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch journal entries",
    });
  }
});

// CREATE journal entry
router.post("/", protect, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const entry = await prisma.journalEntry.create({
      data: {
        userId: req.user.userId,
        title: title.trim(),
        content: content.trim(),
      },
    });

    return res.status(201).json({
      success: true,
      message: "Journal entry created",
      entry,
    });
  } catch (error) {
    console.error("Create Journal Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create journal entry",
    });
  }
});

// UPDATE journal entry
router.put("/:id", protect, async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const result = await prisma.journalEntry.updateMany({
      where: {
        id,
        userId: req.user.userId,
      },
      data: {
        title: title.trim(),
        content: content.trim(),
      },
    });

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Journal entry updated",
    });
  } catch (error) {
    console.error("Update Journal Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update journal entry",
    });
  }
});

// DELETE journal entry
router.delete("/:id", protect, async (req, res) => {
  try {
    const result = await prisma.journalEntry.deleteMany({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Journal entry deleted",
    });
  } catch (error) {
    console.error("Delete Journal Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete journal entry",
    });
  }
});

export default router;