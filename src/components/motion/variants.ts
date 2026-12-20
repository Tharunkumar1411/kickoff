import type { Variants, Transition, Easing } from "framer-motion";

/**
 * Motion tokens — mirror of CSS custom properties in globals.css.
 * Keeping these in one place so entrances, hovers and CSS keep the same language.
 */
export const dur = {
  xs: 0.18,
  sm: 0.28,
  md: 0.5,
  lg: 0.8,
} as const;

export const ease = {
  out: [0.22, 1, 0.36, 1] as Easing,
  io: [0.65, 0, 0.35, 1] as Easing,
  standard: [0.4, 0, 0.2, 1] as Easing,
};

export const viewportOnce = { once: true, margin: "-80px" } as const;

/** Generic reveal — fade + translate Y */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.md, ease: ease.out },
  },
};

/** Parent container that staggers its RevealItem children */
export const revealGroupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

/** Child item inside a RevealGroup */
export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.md, ease: ease.out },
  },
};

/** Word-by-word for headlines */
export const wordParentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

export const wordChildVariants: Variants = {
  hidden: { opacity: 0, y: "0.5em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: dur.md, ease: ease.out },
  },
};

export const defaultTransition: Transition = {
  duration: dur.md,
  ease: ease.out,
};
