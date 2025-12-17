import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { VoiceRecorder } from './VoiceRecorder';
import { useAutoResize } from '@/hooks/useAutoResize';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { EASING, DURATION, inputFocusVariants } from '@/lib/motion';

interface InputBarProps {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function InputBar({ onSendMessage, isLoading = false, className }: InputBarProps) {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { textareaRef, handleInput, reset } = useAutoResize({ minHeight: 44, maxHeight: 160 });
  const {
    isRecording,
    isTranscribing,
    audioLevel,
    startRecording,
    stopRecording
  } = useSpeechRecognition();

  const canSend = message.trim().length > 0 && !isLoading && !isTranscribing;

  const handleSend = useCallback(() => {
    if (!canSend) return;
    onSendMessage(message.trim());
    setMessage('');
    reset();
  }, [canSend, message, onSendMessage, reset]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    handleInput();
  }, [handleInput]);

  const handleStopRecording = useCallback(async () => {
    const transcribedText = await stopRecording();
    if (transcribedText && transcribedText.trim()) {
      // Auto-submit the transcribed text immediately
      onSendMessage(transcribedText.trim());
    }
  }, [stopRecording, onSendMessage]);

  // Focus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, [textareaRef]);

  // Handle reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION.slow, ease: EASING.primary }}
      className={cn(
        "sticky bottom-0 w-full px-4 pb-6 pt-4",
        "bg-gradient-to-t from-background via-background to-transparent",
        className
      )}
    >
      <motion.div
        variants={inputFocusVariants}
        animate={isFocused ? 'focused' : 'unfocused'}
        className={cn(
          "relative flex items-end gap-2 p-2 rounded-2xl",
          "bg-card border border-card-border",
          "shadow-md",
          "transition-colors duration-200"
        )}
      >
        <VoiceRecorder
          isRecording={isRecording}
          isTranscribing={isTranscribing}
          audioLevel={audioLevel}
          onStartRecording={startRecording}
          onStopRecording={handleStopRecording}
          disabled={isLoading}
          className="flex-shrink-0"
        />

        <div className="relative flex-1 min-w-0">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask about sales, attendance, procurement... (English / தமிழ்)"
            disabled={isLoading || isRecording}
            className={cn(
              "w-full min-h-[44px] max-h-[160px] py-3 px-3",
              "bg-transparent border-0 resize-none",
              "text-[15px] leading-relaxed placeholder:text-muted-foreground/60",
              "focus-visible:ring-0 focus-visible:ring-offset-0",
              "scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent"
            )}
            rows={1}
            aria-label="Type your message"
            data-testid="input-message"
          />

          <AnimatePresence>
            {isTranscribing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2 text-muted-foreground"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-xs">Transcribing...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Button
          type="button"
          size="icon"
          onClick={handleSend}
          disabled={!canSend}
          aria-label="Send message"
          data-testid="button-send"
          className={cn(
            "flex-shrink-0 transition-all duration-200",
            canSend
              ? "opacity-100"
              : "opacity-40"
          )}
        >
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <Loader2 className="w-4 h-4 animate-spin" />
              </motion.div>
            ) : (
              <motion.div
                key="send"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <Send className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      <p className="mt-2 text-center text-[11px] text-muted-foreground/50">
        Press Enter to send, Shift+Enter for new line
      </p>
    </motion.div>
  );
}
