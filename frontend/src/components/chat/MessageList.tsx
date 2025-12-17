import { useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import type { ChatMessage } from '@shared/schema';

interface MessageListProps {
  messages: ChatMessage[];
  isLoading?: boolean;
  className?: string;
}

export function MessageList({ messages, isLoading = false, className }: MessageListProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  return (
    <div
      ref={scrollAreaRef}
      className={cn(
        "flex-1 overflow-y-auto px-6 py-8",
        "scrollbar-thin scrollbar-thumb-muted/40 scrollbar-track-transparent",
        className
      )}
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
      data-testid="message-list"
    >
      <div className="flex flex-col gap-6 max-w-3xl mx-auto">
        {messages.length === 0 && !isLoading && (
          <EmptyState />
        )}

        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
            />
          ))}

          {isLoading && (
            <TypingIndicator key="typing-indicator" />
          )}
        </AnimatePresence>

        <div ref={bottomRef} className="h-px" aria-hidden="true" />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4"
      data-testid="empty-state"
    >
      <div className="w-12 h-12 mb-6 rounded-full bg-muted/50 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
          />
        </svg>
      </div>

      <h2
        className="text-lg font-medium text-foreground mb-2"
        data-testid="text-empty-title"
      >
        Start a conversation
      </h2>

      <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
        Ask questions about sales, attendance, procurement, or any business data.
        You can type in English or Tamil.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {[
          "What were last month's sales?",
          "Show attendance summary",
          "Pending procurement orders",
        ].map((suggestion) => (
          <span
            key={suggestion}
            className="px-3 py-1.5 text-xs text-muted-foreground bg-muted/30 rounded-full"
          >
            {suggestion}
          </span>
        ))}
      </div>
    </div>
  );
}
