"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import type { ReactNode } from "react";
import {
  revealGroupVariants,
  revealItemVariants,
  viewportOnce,
} from "./variants";

type Tag = "div" | "ul" | "ol" | "section" | "article" | "dl";
type ItemTag = "div" | "li" | "article" | "section" | "span";

interface RevealGroupProps {
  children: ReactNode;
  as?: Tag;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

/**
 * Container that orchestrates stagger — children should be RevealItem.
 * Use this on grids/lists instead of per-item delay math.
 */
export function RevealGroup({
  children,
  as = "div",
  className,
  stagger,
  delayChildren,
}: RevealGroupProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants =
    stagger === undefined && delayChildren === undefined
      ? revealGroupVariants
      : {
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger ?? 0.08,
              delayChildren: delayChildren ?? 0.05,
            },
          },
        };

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  as?: ItemTag;
  className?: string;
}

export function RevealItem({
  children,
  as = "div",
  className,
}: RevealItemProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} variants={revealItemVariants}>
      {children}
    </MotionTag>
  );
}
