import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { MessageList } from './MessageList';
import { InputBar } from './InputBar';
import { useChat } from '@/hooks/useChat';
import { pageLoadVariants } from '@/lib/motion';

interface ChatShellProps {
  className?: string;
}

export function ChatShell({ className }: ChatShellProps) {
  const { messages, isLoading, isFetching, sendUserMessage } = useChat();

  // Handle reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      variants={prefersReducedMotion ? {} : pageLoadVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        "flex flex-col h-full w-full",
        className
      )}
      data-testid="chat-shell"
    >
      <main className="flex flex-col flex-1 min-h-0 w-full max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-gray-200">
          <MessageList
            messages={messages}
            isLoading={isLoading || isFetching}
          />

          <InputBar
            onSendMessage={sendUserMessage}
            isLoading={isLoading}
          />
        </div>
      </main>
    </motion.div>
  );
}
