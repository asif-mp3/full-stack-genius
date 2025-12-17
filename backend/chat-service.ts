import { CohereClient } from "cohere-ai";

const COHERE_API_KEY = process.env.COHERE_API_KEY;

if (!COHERE_API_KEY) {
  throw new Error("⚠️  COHERE_API_KEY not found in environment variables. Please add it to your .env file.");
}

const cohere = new CohereClient({
  token: COHERE_API_KEY,
});

/**
 * Generate a conversational AI response using Cohere
 */
export async function generateChatResponse(
  userMessage: string,
  language: "en" | "ta" = "en"
): Promise<string> {
  try {
    const systemPrompt = language === "ta"
      ? "நீங்கள் ஒரு உதவிகரமான, நட்பு மற்றும் அறிவுள்ள AI உதவியாளர். பயனர்களின் கேள்விகளுக்கு தெளிவாகவும், பயனுள்ளதாகவும் பதிலளிக்கவும். எப்போதும் மரியாதையாகவும் உதவிகரமாகவும் இருங்கள்."
      : "You are a helpful, friendly, and knowledgeable AI assistant. Respond to user questions clearly and helpfully. Always be polite and supportive.";

    const response = await cohere.chat({
      message: userMessage,
      preamble: systemPrompt,
      model: "command-a-03-2025",
      temperature: 0.7,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating chat response:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    throw new Error(`Failed to generate response: ${errorMessage}`);
  }
}

/**
 * Detect language from user query
 */
export function detectLanguage(text: string): "en" | "ta" {
  // Simple Tamil detection - check for Tamil Unicode characters
  const tamilRegex = /[\u0B80-\u0BFF]/;
  return tamilRegex.test(text) ? "ta" : "en";
}
