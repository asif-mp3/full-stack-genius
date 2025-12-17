# Design Guidelines: Premium AI Chat Interface

## Product Vision & Feel
A **secure internal AI analyst interface** that feels:
- Premium, calm, intelligent, deliberate, human, trustworthy
- Like an internal tool used by executives
- Quiet, expensive, safe, and intentional

**Visual Inspiration**: Linear, Notion AI, Arc Browser, Apple Human Interface, Antigravity design systems

**No**: Flashy UI, dashboards, unnecessary graphics, heavy shadows, gradients, glassmorphism, neon effects

---

## Color System
- **Background**: Pure white `#ffffff`
- **Surface cards**: Slightly off-white `#fafafa`
- **Borders**: Neutral gray `#e5e7eb`
- **Text primary**: Near-black `#0f172a`
- **Text secondary**: Muted gray `#64748b`
- **Accent**: Subtle neutral blue/gray (never saturated)

---

## Typography
- **Font**: Inter with system fallback
- **Message text**: 14px–16px
- **Hierarchy**: Use weight and size subtly, never aggressively

---

## Layout Structure
- **Full viewport height** conversation
- **Centered column**: Max-width 720px
- **Horizontal padding**: 24px
- **Vertical rhythm**: Generous spacing throughout
- **No header bar, footer, or sidebar** - the entire screen is the conversation

---

## Motion System (Antigravity Feel)
**Principles**: Slow, grounded, confident, physics-inspired animations

**Rules**:
- Never snap or bounce aggressively
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` for all animations
- Respect reduced motion preferences

**Motion used for**:
- Message entry (fade in + 4–6px slide up)
- Input focus (smooth glow)
- Mic activation (pulsing ring + breathing effect)
- Typing indicator
- Page load

---

## Chat Experience Components

### Message Area
- **Scrollable** full-height container
- **User messages**: Right-aligned, slightly darker surface
- **AI messages**: Left-aligned, softer background
- **Bubbles**: Rounded corners (not pill), subtle shadow on hover only
- **Animations**: Each message fades in and slides up 4–6px

### Message Metadata (Subtle)
- **Language badge**: Small pill showing "EN" or "தமிழ்"
- **Timestamp**: Tiny, visible only on hover
- **Soft dividers** between responses
- These elements must NEVER distract from reading

---

## Input Bar (Critical)
**Placement**: Sticky to bottom, floats above content, elevated with soft shadow, rounded container

**Components**:
1. Multiline text input (auto-resize height)
2. Voice mic button
3. Send button (disabled when empty)

**Behavior**:
- Enter → send
- Shift+Enter → newline
- Smooth focus glow on interaction

**Placeholder**: "Ask about sales, attendance, procurement… (English / தமிழ்)"

---

## Voice Input UX
### Mic Interaction
- Click mic → recording state
- **Recording indicators**:
  - Pulsing ring animation
  - Soft breathing animation
  - Subtle waveform visualization
- State must feel "alive" during recording

### Post-Recording
- Transcribed text appears in input field
- User can edit before sending

---

## Accessibility (Non-Negotiable)
- Full keyboard navigation
- Visible focus states throughout
- ARIA labels for interactive elements (especially mic button)
- Screen-reader friendly message order
- Reduced-motion support for all animations

---

## Images
**No images** in this application - it's a text-based chat interface focused entirely on the conversation experience.
