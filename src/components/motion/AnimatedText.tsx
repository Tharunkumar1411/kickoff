"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  viewportOnce,
  wordChildVariants,
  wordParentVariants,
} from "./variants";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /**
   * Optional element rendered as the final "word" — useful for mixed markup
   * like coloured accent fragments inside a headline.
   */
  trailing?: ReactNode;
  /**
   * When true, this instance animates when it mounts instead of on viewport.
   * Use for above-the-fold headings.
   */
  immediate?: boolean;
  id?: string;
}

export function AnimatedText({
  text,
  className,
  as = "h1",
  trailing,
  immediate = false,
  id,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];
  const words = text.split(" ");

  if (reduce) {
    return (
      <MotionTag className={className} id={id}>
        {text}
        {trailing ? <> {trailing}</> : null}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={className}
      variants={wordParentVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: viewportOnce })}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-baseline"
        >
          <motion.span
            variants={wordChildVariants}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
            {i < words.length - 1 || trailing ? " " : ""}
          </motion.span>
        </span>
      ))}
      {trailing ? (
        <span className="inline-block overflow-hidden align-baseline">
          <motion.span
            variants={wordChildVariants}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {trailing}
          </motion.span>
        </span>
      ) : null}
    </MotionTag>
  );
}
