"use client";

import { motion } from "framer-motion";

/**
 * Ambient background layer — slow-moving gradient orbs and subtle
 * light streaks that drift across the viewport. Fixed position,
 * sits behind all content but adds depth and life to the page.
 */
export const AmbientBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    {/* Large slow-drifting gradient orbs */}
    <motion.div
      animate={{
        x: ["-10%", "15%", "-5%"],
        y: ["-5%", "10%", "-8%"],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full opacity-[0.035]"
      style={{
        background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)",
      }}
    />
    <motion.div
      animate={{
        x: ["10%", "-15%", "8%"],
        y: ["5%", "-12%", "5%"],
      }}
      transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -bottom-[15%] -right-[10%] w-[45vw] h-[45vw] rounded-full opacity-[0.03]"
      style={{
        background: "radial-gradient(circle, hsl(var(--secondary)), transparent 70%)",
      }}
    />
    <motion.div
      animate={{
        x: ["-5%", "12%", "-8%"],
        y: ["8%", "-5%", "10%"],
      }}
      transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[30%] left-[40%] w-[35vw] h-[35vw] rounded-full opacity-[0.02]"
      style={{
        background: "radial-gradient(circle, hsl(var(--accent)), transparent 70%)",
      }}
    />

    {/* Slow horizontal light streak */}
    <motion.div
      animate={{ x: ["-100%", "200%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-[25%] left-0 w-[40vw] h-[1px] opacity-[0.04]"
      style={{
        background: "linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)",
      }}
    />
    <motion.div
      animate={{ x: ["200%", "-100%"] }}
      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      className="absolute top-[65%] left-0 w-[30vw] h-[1px] opacity-[0.03]"
      style={{
        background: "linear-gradient(90deg, transparent, hsl(var(--accent)), transparent)",
      }}
    />
  </div>
);
