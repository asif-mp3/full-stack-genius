import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { EASING, DURATION, micRingVariants, waveformBarVariants } from '@/lib/motion';

interface VoiceRecorderProps {
  isRecording: boolean;
  isTranscribing: boolean;
  audioLevel: number;
  onStartRecording: () => void;
  onStopRecording: () => void;
  disabled?: boolean;
  className?: string;
}

export function VoiceRecorder({
  isRecording,
  isTranscribing,
  audioLevel,
  onStartRecording,
  onStopRecording,
  disabled = false,
  className,
}: VoiceRecorderProps) {
  const handleClick = () => {
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <AnimatePresence>
        {isRecording && (
          <>
            <motion.div
              key="ring-outer"
              variants={micRingVariants}
              initial="hidden"
              animate="pulsing"
              exit="hidden"
              className="absolute inset-0 rounded-full border-2 border-destructive/30"
              style={{ margin: '-8px' }}
            />
            <motion.div
              key="ring-inner"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 0.4 + audioLevel * 0.6, 
                scale: 1 + audioLevel * 0.2 
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.1,
                ease: EASING.fast 
              }}
              className="absolute inset-0 rounded-full bg-destructive/20"
              style={{ margin: '-4px' }}
            />
          </>
        )}
      </AnimatePresence>

      <Button
        type="button"
        size="icon"
        variant={isRecording ? "destructive" : "ghost"}
        onClick={handleClick}
        disabled={disabled || isTranscribing}
        aria-label={isRecording ? "Stop recording" : "Start voice recording"}
        aria-pressed={isRecording}
        data-testid="button-voice-record"
        className={cn(
          "relative z-10 transition-colors",
          isRecording && "bg-destructive text-destructive-foreground"
        )}
      >
        <motion.div
          animate={isRecording ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={{ 
            duration: 2, 
            ease: EASING.primary, 
            repeat: isRecording ? Infinity : 0 
          }}
        >
          {isRecording ? (
            <Square className="w-4 h-4 fill-current" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </motion.div>
      </Button>

      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: DURATION.fast, ease: EASING.primary }}
            className="flex items-center gap-0.5 ml-2 overflow-hidden"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={waveformBarVariants}
                initial="idle"
                animate="active"
                className="w-0.5 rounded-full bg-destructive"
                style={{
                  height: 4 + audioLevel * 12 * Math.sin((i + 1) * 0.8),
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
