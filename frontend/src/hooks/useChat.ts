import { useState, useCallback, useEffect } from 'react';
import type { ChatMessage } from '@shared/schema';
import { sendMessage, getMessages, detectLanguage } from '@/lib/api';

interface UseChatReturn {
  messages: ChatMessage[];
  isLoading: boolean;
  isFetching: boolean;
  error: string | null;
  sendUserMessage: (content: string) => Promise<void>;
  clearError: () => void;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch existing messages on mount
  useEffect(() => {
    let isMounted = true;
    
    async function fetchMessages() {
      try {
        const existingMessages = await getMessages();
        if (isMounted) {
          setMessages(existingMessages.map(msg => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          })));
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to fetch messages:', err);
        }
      } finally {
        if (isMounted) {
          setIsFetching(false);
        }
      }
    }

    fetchMessages();
    
    return () => {
      isMounted = false;
    };
  }, []);

  const sendUserMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const language = detectLanguage(content);

    // Optimistic update: add user message immediately with temporary ID
    const tempUserId = `temp-user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: tempUserId,
      content: content.trim(),
      role: 'user',
      language,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Send to API and get response
      const assistantMessage = await sendMessage(content.trim(), language);
      
      // Replace temp message with confirmed and add assistant response
      setMessages(prev => {
        // Find and keep all non-temp messages, then add the assistant's response
        const withoutTemp = prev.filter(m => m.id !== tempUserId);
        return [
          ...withoutTemp,
          {
            ...userMessage,
            id: `user-${Date.now()}`, // Replace temp ID
          },
          {
            ...assistantMessage,
            timestamp: new Date(assistantMessage.timestamp),
          },
        ];
      });
    } catch (err) {
      // Remove optimistic message on error
      setMessages(prev => prev.filter(m => m.id !== tempUserId));
      setError(err instanceof Error ? err.message : 'Failed to get response');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    isFetching,
    error,
    sendUserMessage,
    clearError,
  };
}
