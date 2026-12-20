"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin accent bar fixed under the header that fills as the user scrolls.
 * No-op visually at the top of the page.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 z-[60] h-[2px] w-full bg-accent"
    />
  );
}
