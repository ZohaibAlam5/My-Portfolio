"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Cinematic section divider — compact glowing line between sections.
 */
export const SectionReveal = ({
  direction = "up",
}: {
  direction?: "up" | "down" | "split";
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  const yRange: [number, number] =
    direction === "up" ? [20, -20] : direction === "down" ? [-20, 20] : [0, 0];
  const lineY = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <div ref={ref} className="relative h-10 sm:h-14 overflow-hidden pointer-events-none">
      <motion.div
        style={{ opacity, scaleX, y: lineY }}
        className="absolute top-1/2 left-0 right-0 h-[1px] origin-center"
      >
        <div className="w-full h-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-6 rounded-full bg-primary/10 blur-xl" />
      </motion.div>
    </div>
  );
};

/**
 * Wraps a section with subtle scroll-driven parallax (reduced displacement).
 */
export const CinematicReveal = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [30, 0, 0, -30]);
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, opacity }}>
        {children}
      </motion.div>
    </div>
  );
};
