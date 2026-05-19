// All Framer Motion animation variants for Khanna Fabrics

const easing    = [0.25, 0.1, 0.25, 1];   // cubic ease
const easingOut = [0, 0, 0.2, 1];          // decelerate

// ─── Page transition ───────────────────────────────────────────────
export const pageVariants = {
  initial:   { opacity: 0, y: 20 },
  animate:   { opacity: 1, y: 0,  transition: { duration: 0.45, ease: easing } },
  exit:      { opacity: 0, y: -12, transition: { duration: 0.3,  ease: easing } },
};

// ─── Fade up (standard reveal) ─────────────────────────────────────
export const fadeUp = {
  initial:   { opacity: 0, y: 32 },
  animate:   { opacity: 1, y: 0,  transition: { duration: 0.6, ease: easing } },
};

export const fadeUpDelayed = (delay = 0) => ({
  initial:   { opacity: 0, y: 32 },
  animate:   { opacity: 1, y: 0,  transition: { duration: 0.6, ease: easing, delay } },
});

// ─── Stagger container ─────────────────────────────────────────────
export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

export const staggerContainerFast = {
  animate: { transition: { staggerChildren: 0.05 } },
};

// ─── Image reveal ──────────────────────────────────────────────────
export const imageReveal = {
  initial:   { scale: 1.08, opacity: 0 },
  animate:   { scale: 1,    opacity: 1, transition: { duration: 0.9, ease: easingOut } },
};

// ─── Cart drawer ───────────────────────────────────────────────────
export const cartDrawerVariants = {
  initial:   { x: '100%' },
  animate:   { x: 0,      transition: { duration: 0.35, ease: easing } },
  exit:      { x: '100%', transition: { duration: 0.3,  ease: easing } },
};

// ─── Bottom sheet (mobile filters) ────────────────────────────────
export const bottomSheetVariants = {
  initial:   { y: '100%' },
  animate:   { y: 0,       transition: { duration: 0.35, ease: easing } },
  exit:      { y: '100%',  transition: { duration: 0.3,  ease: easing } },
};

// ─── Mobile menu overlay ───────────────────────────────────────────
export const mobileMenuVariants = {
  initial:   { opacity: 0, x: '-100%' },
  animate:   { opacity: 1, x: 0,       transition: { duration: 0.35, ease: easing } },
  exit:      { opacity: 0, x: '-100%', transition: { duration: 0.3,  ease: easing } },
};

// ─── Modal ─────────────────────────────────────────────────────────
export const modalOverlay = {
  initial:  { opacity: 0 },
  animate:  { opacity: 1, transition: { duration: 0.25 } },
  exit:     { opacity: 0, transition: { duration: 0.2  } },
};

export const modalContent = {
  initial:  { opacity: 0, scale: 0.94, y: 20 },
  animate:  { opacity: 1, scale: 1,    y: 0,   transition: { duration: 0.3, ease: easing } },
  exit:     { opacity: 0, scale: 0.96, y: 12,  transition: { duration: 0.2, ease: easing } },
};

// ─── Accordion ─────────────────────────────────────────────────────
export const accordionContent = {
  initial:   { height: 0, opacity: 0 },
  animate:   { height: 'auto', opacity: 1, transition: { duration: 0.3, ease: easing } },
  exit:      { height: 0, opacity: 0,      transition: { duration: 0.25, ease: easing } },
};

// ─── Card hover ────────────────────────────────────────────────────
export const cardHover = {
  whileHover: { y: -4 },
  transition:  { duration: 0.25, ease: easing },
};

// ─── Fade in (simple) ──────────────────────────────────────────────
export const fadeIn = {
  initial:  { opacity: 0 },
  animate:  { opacity: 1, transition: { duration: 0.5 } },
};

// ─── whileInView helper props ──────────────────────────────────────
export const inViewProps = {
  initial:    'initial',
  whileInView:'animate',
  viewport:   { once: true, margin: '-60px' },
};
