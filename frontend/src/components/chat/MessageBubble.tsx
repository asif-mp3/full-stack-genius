import { useState, useMemo, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { messageVariants } from '@/lib/motion';
import { LanguageBadge } from './LanguageBadge';
import type { ChatMessage } from '@shared/schema';

interface MessageBubbleProps {
  message: ChatMessage;
  className?: string;
}

export const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(
  function MessageBubble({ message, className }, ref) {
    const [isHovered, setIsHovered] = useState(false);
    const isUser = message.role === 'user';

    const formattedTime = useMemo(() => {
      const date = new Date(message.timestamp);
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    }, [message.timestamp]);

    return (
      <motion.div
        ref={ref}
        variants={messageVariants}
        initial="hidden"
        animate="visible"
        className={cn(
          "flex flex-col gap-1",
          isUser ? "items-end" : "items-start",
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-testid={`message-bubble-${message.id}`}
      >
        <div
          className={cn(
            "relative max-w-[85%] px-4 py-3 rounded-2xl transition-all duration-200",
            isUser
              ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-tr-md shadow-md hover:shadow-lg"
              : "bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 text-gray-900 rounded-tl-md hover:shadow-md",
            isHovered && "scale-[1.01]"
          )}
        >
          <p
            className={cn(
              "text-[15px] leading-relaxed whitespace-pre-wrap break-words",
              isUser ? "text-white" : "text-gray-900"
            )}
            data-testid={`text-message-content-${message.id}`}
          >
            {message.content}
          </p>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 px-1",
            isUser ? "flex-row-reverse" : "flex-row"
          )}
        >
          {!isUser && (
            <LanguageBadge language={message.language} />
          )}

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 0.6 : 0 }}
            transition={{ duration: 0.15 }}
            className="text-[11px] text-muted-foreground tabular-nums"
            aria-label={`Sent at ${formattedTime}`}
          >
            {formattedTime}
          </motion.span>
        </div>
      </motion.div>
    );
  }
);
