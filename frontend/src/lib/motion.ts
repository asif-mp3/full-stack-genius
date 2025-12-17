// Antigravity motion system
// Animations should feel: slow, grounded, confident, physics-inspired

export const EASING = {
  // Primary easing for all UI animations
  primary: [0.22, 1, 0.36, 1] as const,
  // Slightly faster for micro-interactions
  fast: [0.25, 0.46, 0.45, 0.94] as const,
  // Slower for emphasis
  slow: [0.16, 1, 0.3, 1] as const,
};

export const DURATION = {
  instant: 0.15,
  fast: 0.25,
  normal: 0.4,
  slow: 0.6,
  emphasis: 0.8,
};

// Message entry animation
export const messageVariants = {
  hidden: {
    opacity: 0,
    y: 6,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.normal,
      ease: EASING.primary,
    },
  },
};

// Input focus animation
export const inputFocusVariants = {
  unfocused: {
    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
  },
  focused: {
    boxShadow: '0 0 0 3px rgba(100, 116, 139, 0.1)',
    transition: {
      duration: DURATION.fast,
      ease: EASING.primary,
    },
  },
};

// Mic button pulsing animation
export const micPulseVariants = {
  idle: {
    scale: 1,
  },
  recording: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      ease: EASING.primary,
      repeat: Infinity,
    },
  },
};

// Mic ring animation
export const micRingVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATION.normal,
      ease: EASING.primary,
    },
  },
  pulsing: {
    scale: [1, 1.2, 1],
    opacity: [1, 0.5, 1],
    transition: {
      duration: 1.5,
      ease: EASING.primary,
      repeat: Infinity,
    },
  },
};

// Page load animation
export const pageLoadVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: DURATION.slow,
      ease: EASING.primary,
    },
  },
};

// Stagger children animation
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

// Typing indicator dot animation
export const typingDotVariants = {
  initial: {
    opacity: 0.3,
    y: 0,
  },
  animate: (i: number) => ({
    opacity: [0.3, 1, 0.3],
    y: [0, -3, 0],
    transition: {
      duration: 1.2,
      ease: EASING.primary,
      repeat: Infinity,
      delay: i * 0.15,
    },
  }),
};

// Waveform bar animation
export const waveformBarVariants = {
  idle: {
    height: 4,
  },
  active: (i: number) => ({
    height: [4, 16, 4],
    transition: {
      duration: 0.6,
      ease: EASING.primary,
      repeat: Infinity,
      delay: i * 0.08,
    },
  }),
};
