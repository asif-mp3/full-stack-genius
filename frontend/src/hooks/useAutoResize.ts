import { useCallback, useEffect, useRef } from 'react';

interface UseAutoResizeOptions {
  minHeight?: number;
  maxHeight?: number;
}

export function useAutoResize(
  options: UseAutoResizeOptions = {}
) {
  const { minHeight = 44, maxHeight = 200 } = options;
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resize = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Reset height to calculate actual content height
    textarea.style.height = 'auto';
    
    // Calculate new height with constraints
    const scrollHeight = textarea.scrollHeight;
    const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
    
    textarea.style.height = `${newHeight}px`;
    
    // Enable scrolling if content exceeds max height
    textarea.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [minHeight, maxHeight]);

  // Resize on mount and when dependencies change
  useEffect(() => {
    resize();
  }, [resize]);

  const handleInput = useCallback(() => {
    resize();
  }, [resize]);

  const reset = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    textarea.style.height = `${minHeight}px`;
    textarea.style.overflowY = 'hidden';
  }, [minHeight]);

  return {
    textareaRef,
    handleInput,
    reset,
    resize,
  };
}
