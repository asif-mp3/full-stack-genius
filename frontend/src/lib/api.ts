import type { ChatMessage, TranscriptionResult } from "@shared/schema"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ""

export async function sendMessage(content: string, language: "en" | "ta"): Promise<ChatMessage> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ content, language }),
  })

  if (!response.ok) {
    throw new Error("Failed to send message")
  }

  return response.json()
}

export async function transcribeAudio(audioBlob: Blob): Promise<TranscriptionResult> {
  const formData = new FormData()
  formData.append("audio", audioBlob, "recording.webm")

  const response = await fetch(`${API_BASE_URL}/api/transcribe`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Failed to transcribe audio")
  }

  return response.json()
}

export function detectLanguage(text: string): "en" | "ta" {
  // Tamil Unicode range: U+0B80 to U+0BFF
  const tamilPattern = /[\u0B80-\u0BFF]/
  return tamilPattern.test(text) ? "ta" : "en"
}

export async function getMessages(): Promise<ChatMessage[]> {
  const response = await fetch(`${API_BASE_URL}/api/messages`)

  if (!response.ok) {
    throw new Error("Failed to fetch messages")
  }

  return response.json()
}

export async function clearMessages(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/messages`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to clear messages")
  }
}
