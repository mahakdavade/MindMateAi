import express from "express";
import rateLimit from "express-rate-limit";

import { protect } from "../middleware/authMiddleware.js";

import {
  sendMessage,
  getConversations,
  getMessages,
  deleteConversation,
} from "../controllers/chatController.js";

const router = express.Router();

// Limit repeated AI requests
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages. Please try again in a minute.",
  },
});

// Send a message to AI
router.post("/", protect, chatLimiter, sendMessage);

// Get all conversations
router.get("/", protect, getConversations);

// Get messages from a conversation
router.get("/:id", protect, getMessages);

// Delete a conversation
router.delete("/:id", protect, deleteConversation);

export default router;