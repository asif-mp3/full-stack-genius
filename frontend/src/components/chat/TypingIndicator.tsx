import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { typingDotVariants, messageVariants } from '@/lib/motion';

interface TypingIndicatorProps {
  className?: string;
}

export const TypingIndicator = forwardRef<HTMLDivElement, TypingIndicatorProps>(
  function TypingIndicator({ className }, ref) {
    return (
      <motion.div
        ref={ref}
        variants={messageVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className={cn(
          "flex items-start gap-3 max-w-[85%]",
          className
        )}
        role="status"
        aria-label="AI is typing a response"
        data-testid="typing-indicator"
      >
        <div className="flex items-center gap-1 px-4 py-3 rounded-2xl rounded-tl-md bg-card border border-card-border">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              custom={i}
              variants={typingDotVariants}
              initial="initial"
              animate="animate"
              className="w-1.5 h-1.5 rounded-full bg-muted-foreground"
            />
          ))}
        </div>
      </motion.div>
    );
  }
);
