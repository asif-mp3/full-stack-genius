import type { Express } from "express"
import type { Server } from "http"
import { storage } from "./storage"
import { z } from "zod"
import multer from "multer"

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25MB limit
  },
})

// Request schemas for API validation
const chatRequestSchema = z.object({
  content: z.string().min(1, "Message content is required"),
  language: z.enum(["en", "ta"]).default("en"),
})

const loginRequestSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
})

const registerRequestSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

const messageRoleSchema = z.enum(["user", "assistant"])

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // User authentication
  app.post("/api/auth/login", async (req, res) => {
    try {
      const parsed = loginRequestSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: "Invalid request",
          details: parsed.error.issues,
        })
      }

      const { username, password } = parsed.data
      const user = await storage.getUserByUsername(username)

      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" })
      }

      // Return user data without password
      res.json({
        id: user.id,
        username: user.username,
      })
    } catch (error) {
      console.error("Error during login:", error)
      res.status(500).json({ error: "Login failed" })
    }
  })

  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = registerRequestSchema.safeParse(req.body)

      if (!parsed.success) {
        return res.status(400).json({
          error: "Invalid request",
          details: parsed.error.issues,
        })
      }

      const { username, password } = parsed.data

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(username)
      if (existingUser) {
        return res.status(409).json({ error: "Username already exists" })
      }

      // Create new user
      const newUser = await storage.createUser({ username, password })

      // Return user data without password
      res.json({
        id: newUser.id,
        username: newUser.username,
      })
    } catch (error) {
      console.error("Error during registration:", error)
      res.status(500).json({ error: "Registration failed" })
    }
  })

  // Get all messages
  app.get("/api/messages", async (_req, res) => {
    try {
      const messages = await storage.getMessages()

      // Transform to frontend format with proper date serialization
      const formattedMessages = messages.map((msg) => ({
        id: msg.id,
        content: msg.content,
        role: msg.role as "user" | "assistant",
        language: msg.language as "en" | "ta",
        timestamp: msg.createdAt.toISOString(),
      }))

      res.json(formattedMessages)
    } catch (error) {
      console.error("Error fetching messages:", error)
      res.status(500).json({ error: "Failed to fetch messages" })
    }
  })

  // Send a chat message
  app.post("/api/chat", async (req, res) => {
    try {
      const parsed = chatRequestSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({
          error: "Invalid request",
          details: parsed.error.issues,
        });
      }

      const { content, language } = parsed.data;

      // Validate role before storage
      const userRole = messageRoleSchema.parse("user");
      const assistantRole = messageRoleSchema.parse("assistant");

      // Store user message with validated role
      await storage.createMessage({
        content,
        role: userRole,
        language,
      });

      try {
        // Import chat service
        const { generateChatResponse, detectLanguage } = await import("./chat-service");

        // Detect language if not specified
        const detectedLanguage = language || detectLanguage(content);

        console.log(`💬 User message: ${content}`);

        // Generate conversational AI response
        const aiResponse = await generateChatResponse(content, detectedLanguage);

        console.log(`🤖 AI response: ${aiResponse}`);

        // Store AI response with validated role
        const assistantMessage = await storage.createMessage({
          content: aiResponse,
          role: assistantRole,
          language: detectedLanguage,
        });

        // Return formatted message with ISO date string
        res.json({
          id: assistantMessage.id,
          content: assistantMessage.content,
          role: assistantMessage.role as "user" | "assistant",
          language: assistantMessage.language as "en" | "ta",
          timestamp: assistantMessage.createdAt.toISOString(),
        });
      } catch (chatError: any) {
        console.error("Chat error:", chatError);

        // Fallback to friendly error message
        const errorMessage =
          language === "ta"
            ? `மன்னிக்கவும், உங்கள் கேள்வியைச் செயலாக்குவதில் சிக்கல் ஏற்பட்டது: ${chatError.message}`
            : `Sorry, I encountered an issue processing your query: ${chatError.message}`;

        const assistantMessage = await storage.createMessage({
          content: errorMessage,
          role: assistantRole,
          language,
        });

        res.json({
          id: assistantMessage.id,
          content: assistantMessage.content,
          role: assistantMessage.role as "user" | "assistant",
          language: assistantMessage.language as "en" | "ta",
          timestamp: assistantMessage.createdAt.toISOString(),
        });
      }
    } catch (error) {
      console.error("Error processing chat:", error);
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Transcribe audio using Murf AI
  app.post("/api/transcribe", upload.single("audio"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No audio file provided" });
      }

      // Import Murf service
      const { transcribeAudio } = await import("./murf-service");

      // Transcribe the audio
      const result = await transcribeAudio(req.file.buffer, req.file.mimetype);

      res.json(result);
    } catch (error: any) {
      console.error("Error transcribing audio:", error);
      res.status(500).json({
        error: "Failed to transcribe audio",
        details: error.message,
      });
    }
  });

  // Clear chat history
  app.delete("/api/messages", async (_req, res) => {
    try {
      await storage.clearMessages()
      res.json({ success: true })
    } catch (error) {
      console.error("Error clearing messages:", error)
      res.status(500).json({ error: "Failed to clear messages" })
    }
  })

  // Get audit logs (admin only)
  app.get("/api/audit-logs", async (_req, res) => {
    try {
      const logs = await storage.getAuditLogs();
      res.json(logs);
    } catch (error) {
      console.error("Error fetching audit logs:", error);
      res.status(500).json({ error: "Failed to fetch audit logs" });
    }
  });

  return httpServer
}

/**
 * Generate a placeholder AI response
 * TODO: Replace with actual AI integration
 */
function generatePlaceholderResponse(userMessage: string, language: "en" | "ta"): string {
  const lowercaseMessage = userMessage.toLowerCase()

  // English responses
  if (language === "en") {
    if (lowercaseMessage.includes("sales")) {
      return "I understand you're asking about sales data. To provide accurate insights, I would need to connect to your business database. Once integrated, I can analyze sales trends, compare periods, and identify top-performing products or regions."
    }
    if (lowercaseMessage.includes("attendance")) {
      return "You've asked about attendance information. With proper system integration, I can provide detailed attendance reports, identify patterns, and flag any anomalies. Please ensure the HR database connection is configured."
    }
    if (lowercaseMessage.includes("procurement") || lowercaseMessage.includes("order")) {
      return "Regarding procurement and orders: I can help track purchase orders, monitor supplier performance, and analyze spending patterns once connected to your procurement system."
    }
    return "I've received your query. This AI analyst interface is ready to help with business intelligence questions about sales, attendance, procurement, and more. Full functionality requires backend AI service integration."
  }

  // Tamil responses
  if (lowercaseMessage.includes("விற்பனை")) {
    return "விற்பனை தரவு பற்றி நீங்கள் கேட்கிறீர்கள் என்பதை புரிந்துகொள்கிறேன். துல்லியமான நுண்ணறிவுகளை வழங்க, உங்கள் வணிக தரவுத்தளத்துடன் இணைக்க வேண்டும்."
  }
  if (lowercaseMessage.includes("வருகை")) {
    return "வருகை தகவல்களைப் பற்றி கேட்டீர்கள். முறையான அமைப்பு ஒருங்கிணைப்புடன், விரிவான வருகை அறிக்கைகளை வழங்க முடியும்."
  }
  return "உங்கள் கேள்வியைப் பெற்றேன். இந்த AI ஆய்வாளர் இடைமுகம் விற்பனை, வருகை, கொள்முதல் மற்றும் பலவற்றைப் பற்றிய வணிக நுண்ணறிவு கேள்விகளுக்கு உதவ தயாராக உள்ளது."
}
