"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  /** Skip entrance animation — use for above-the-fold / LCP content. */
  eager?: boolean;
};

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.35,
  yOffset = 10,
  eager = false,
}: BlurFadeProps) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-48px" });

  if (eager || reduceMotion) {
    return (
      <div ref={ref} data-blur-fade="" className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{ delay, duration, ease: "easeOut" }}
      data-blur-fade=""
      className={className}
    >
      {children}
    </motion.div>
  );
}
