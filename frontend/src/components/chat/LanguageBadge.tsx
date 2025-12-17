import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EASING, DURATION } from '@/lib/motion';

interface LanguageBadgeProps {
  language: 'en' | 'ta';
  className?: string;
}

export function LanguageBadge({ language, className }: LanguageBadgeProps) {
  const displayText = language === 'ta' ? 'தமிழ்' : 'EN';

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: DURATION.fast, 
        ease: EASING.primary 
      }}
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium tracking-wide uppercase",
        "bg-muted/50 text-muted-foreground",
        "select-none",
        className
      )}
      aria-label={`Language: ${language === 'ta' ? 'Tamil' : 'English'}`}
    >
      {displayText}
    </motion.span>
  );
}
