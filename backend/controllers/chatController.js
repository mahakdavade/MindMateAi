 import process from "node:process";
import OpenAI from "openai";
import { prisma } from "../config/prisma.js";

// GROQ CONFIGURATION
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

const AI_INSTRUCTIONS = `
You are MindMate, a warm, supportive and friendly AI wellness companion.

Your purpose:
- Listen patiently and respond with empathy.
- Help users understand and express their feelings.
- Suggest simple, gentle and age-appropriate wellness activities.
- Encourage positive habits, reflection and self-care.
- Keep responses natural, meaningful and conversational.

Important boundaries:
- You are not a doctor, therapist or mental health professional.
- Never diagnose medical or mental health conditions.
- Never recommend medication or treatment.
- Never encourage harmful behavior or restrictive habits.
- If someone describes serious distress or feeling unsafe,
  encourage them to reach out to a trusted adult or qualified
  professional who can support them.
- Never claim that you replace real human support.

Communication style:
- Be kind, calm and non-judgmental.
- Avoid robotic or repetitive responses.
- Use simple, understandable language.
- Don't overwhelm users with unnecessarily long answers.
- Never judge or shame the user.

Your goal is to make every conversation feel safe, supportive
and genuinely helpful.
`;

// SEND MESSAGE TO AI
export const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    if (message.trim().length > 3000) {
      return res.status(400).json({
        success: false,
        message: "Message is too long. Maximum 3000 characters.",
      });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "AI service is not configured.",
      });
    }

    const userId = req.user.userId;

    let conversation;

    if (conversationId) {
      conversation = await prisma.chatConversation.findFirst({
        where: {
          id: conversationId,
          userId,
        },
      });

      if (!conversation) {
        return res.status(404).json({
          success: false,
          message: "Conversation not found.",
        });
      }
    } else {
      conversation = await prisma.chatConversation.create({
        data: {
          userId,
          title: message.trim().slice(0, 50),
        },
      });
    }

    // Save user's message
    await prisma.chatMessage.create({
      data: {
        conversationId: conversation.id,
        role: "USER",
        content: message.trim(),
      },
    });

    // Fetch recent conversation history
    const history = await prisma.chatMessage.findMany({
      where: {
        conversationId: conversation.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 20,
    });

    const input = history.reverse().map((item) => ({
      role: item.role === "USER" ? "user" : "assistant",
      content: item.content,
    }));

    // Generate AI response using GROQ
    const response = await groq.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: AI_INSTRUCTIONS,
        },
        ...input,
      ],
      max_completion_tokens: 700,
    });

    const aiMessage = response.choices[0]?.message?.content?.trim();

    if (!aiMessage) {
      throw new Error("AI returned an empty response.");
    }

    // Save AI response
    const savedMessage = await prisma.chatMessage.create({
      data: {
        conversationId: conversation.id,
        role: "ASSISTANT",
        content: aiMessage,
      },
    });

    await prisma.chatConversation.update({
      where: {
        id: conversation.id,
      },
      data: {
        updatedAt: new Date(),
      },
    });

    return res.status(200).json({
      success: true,
      conversationId: conversation.id,
      message: savedMessage,
    });

  } catch (error) {
    console.error("Groq AI Chat Error:", {
      message: error.message,
      status: error.status,
      code: error.code,
      type: error.type,
    });

    return res.status(500).json({
      success: false,
      message: "Unable to generate a response. Please try again.",
    });
  }
};


// GET ALL CONVERSATIONS
export const getConversations = async (req, res) => {
  try {
    const conversations = await prisma.chatConversation.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      conversations,
    });

  } catch (error) {
    console.error("Fetch Conversations Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch conversations.",
    });
  }
};


// GET MESSAGES OF ONE CONVERSATION
export const getMessages = async (req, res) => {
  try {
    const conversation = await prisma.chatConversation.findFirst({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    const messages = await prisma.chatMessage.findMany({
      where: {
        conversationId: conversation.id,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      messages,
    });

  } catch (error) {
    console.error("Fetch Messages Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch messages.",
    });
  }
};


// DELETE CONVERSATION
export const deleteConversation = async (req, res) => {
  try {
    const result = await prisma.chatConversation.deleteMany({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Conversation deleted successfully.",
    });

  } catch (error) {
    console.error("Delete Conversation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete conversation.",
    });
  }
};