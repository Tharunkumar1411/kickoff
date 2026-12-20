"use client";

import { motion, useReducedMotion } from "framer-motion";
import { dur, ease, viewportOnce } from "./variants";

interface AnimatedBarProps {
  value: number;
  className?: string;
  delay?: number;
}

/**
 * Horizontal bar that animates width from 0% → `value`% when scrolled in.
 * Caller provides the track container class.
 */
export function AnimatedBar({
  value,
  className,
  delay = 0,
}: AnimatedBarProps) {
  const reduce = useReducedMotion();
  const target = Math.max(0, Math.min(100, value));

  return (
    <motion.div
      className={className}
      initial={reduce ? { width: `${target}%` } : { width: "0%" }}
      whileInView={{ width: `${target}%` }}
      viewport={viewportOnce}
      transition={{ duration: dur.lg, ease: ease.out, delay }}
    />
  );
}
