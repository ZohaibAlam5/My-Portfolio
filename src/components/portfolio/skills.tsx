"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  IconBrandPython,
  IconBrandTypescript,
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandTailwind,
  IconBrandNextjs,
  IconBrandReact,
  IconDatabase,
  IconBrain,
  IconBug,
  IconApps,
  IconPalette,
  IconChartBar,
} from "@tabler/icons-react";

/* ═══════════ SKILL DATA ═══════════ */
interface Skill {
  name: string;
  icon: React.ElementType;
  level: number; // 0-100
  color: string; // hsl or hex
  category: "language" | "framework" | "tool" | "library";
}

const skills: Skill[] = [
  // Languages
  { name: "Python", icon: IconBrandPython, level: 95, color: "hsl(var(--primary))", category: "language" },
  { name: "TypeScript", icon: IconBrandTypescript, level: 85, color: "hsl(var(--accent))", category: "language" },
  { name: "HTML5", icon: IconBrandHtml5, level: 90, color: "#e34f26", category: "language" },
  { name: "CSS", icon: IconBrandCss3, level: 88, color: "#264de4", category: "language" },
  // Frameworks
  { name: "Next.js", icon: IconBrandNextjs, level: 82, color: "hsl(var(--foreground))", category: "framework" },
  { name: "React", icon: IconBrandReact, level: 80, color: "#61dafb", category: "framework" },
  { name: "Tailwind CSS", icon: IconBrandTailwind, level: 90, color: "#38bdf8", category: "framework" },
  { name: "TKinter", icon: IconApps, level: 70, color: "hsl(var(--secondary))", category: "framework" },
  // Tools & Libraries
  { name: "Sanity CMS", icon: IconDatabase, level: 75, color: "#f03e2f", category: "tool" },
  { name: "OpenAI Agents SDK", icon: IconBrain, level: 78, color: "hsl(var(--accent))", category: "tool" },
  { name: "Selenium", icon: IconBug, level: 72, color: "#43b02a", category: "tool" },
  // Libraries
  { name: "Pandas", icon: IconChartBar, level: 85, color: "#150458", category: "library" },
  { name: "Python Turtle", icon: IconPalette, level: 80, color: "hsl(var(--primary))", category: "library" },
];

const categories = [
  { key: "all", label: "All Skills" },
  { key: "language", label: "Languages" },
  { key: "framework", label: "Frameworks" },
  { key: "tool", label: "Tools" },
  { key: "library", label: "Libraries" },
];

/* ═══════════ HEX SKILL CARD ═══════════ */
const SkillOrb = ({ skill, index }: { skill: Skill; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        type: "spring",
        stiffness: 150,
        damping: 15,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative"
    >
      <motion.div
        animate={
          hovered
            ? { scale: 1.08, y: -8 }
            : { scale: 1, y: 0 }
        }
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative flex flex-col items-center"
      >
        {/* Glowing ring behind the orb */}
        <motion.div
          animate={
            hovered
              ? { opacity: 0.6, scale: 1.2 }
              : { opacity: 0, scale: 0.8 }
          }
          transition={{ duration: 0.3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-xl pointer-events-none"
          style={{ backgroundColor: skill.color }}
        />

        {/* Card */}
        <div
          className="relative w-28 sm:w-32 p-4 sm:p-5 rounded-2xl border bg-card/85 flex flex-col items-center gap-3 transition-all duration-300 cursor-default gpu-layer"
          style={{
            borderColor: hovered
              ? `${skill.color}`
              : "rgba(255,255,255,0.06)",
            boxShadow: hovered
              ? `0 0 25px ${skill.color}40, 0 8px 30px rgba(0,0,0,0.3)`
              : "none",
          }}
        >
          {/* Icon */}
          <motion.div
            animate={hovered ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 0.6 }}
          >
            <skill.icon
              className="h-8 w-8 sm:h-9 sm:w-9 transition-colors duration-300"
              style={{ color: hovered ? skill.color : "hsl(var(--muted-foreground))" }}
            />
          </motion.div>

          {/* Name */}
          <span className="text-xs sm:text-sm font-semibold text-foreground text-center leading-tight">
            {skill.name}
          </span>

          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-background/80 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.06 + 0.3, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ backgroundColor: skill.color }}
            />
          </div>

          {/* Level number */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            className="text-[10px] font-mono absolute -top-2 -right-1 px-1.5 py-0.5 rounded-md border border-white/[0.1] bg-card text-foreground"
          >
            {skill.level}%
          </motion.span>

          {/* HUD corners */}
          <div className="hud-corner hud-corner-tl" />
          <div className="hud-corner hud-corner-tr" />
          <div className="hud-corner hud-corner-bl" />
          <div className="hud-corner hud-corner-br" />
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ═══════════ ORBITING PARTICLES ═══════════ */
const OrbitingDot = ({ delay, radius, duration, color }: { delay: number; radius: number; duration: number; color: string }) => (
  <motion.div
    className="absolute top-1/2 left-1/2 pointer-events-none"
    style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
    animate={{ rotate: 360 }}
    transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
  >
    <div
      className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full -translate-x-1/2"
      style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
    />
  </motion.div>
);

/* ═══════════ MAIN COMPONENT ═══════════ */
export const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden py-14 md:py-20 bg-card/40 scroll-isolate"
    >
      {/* Parallax grid */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-[0.02] gpu-layer"
      >
        <div
          className="w-full h-[120%]"
          style={{
            backgroundImage:
              "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      {/* Orbiting decorative particles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 pointer-events-none">
        <OrbitingDot delay={0} radius={200} duration={20} color="hsl(var(--primary))" />
        <OrbitingDot delay={2} radius={280} duration={28} color="hsl(var(--secondary))" />
        <OrbitingDot delay={4} radius={350} duration={35} color="hsl(var(--accent))" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary mb-6"
          >
            TECH_STACK
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold gradient-text mb-4"
          >
            Skills & Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            Technologies I work with to bring ideas to life.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-mono transition-all duration-300 border ${
                activeCategory === cat.key
                  ? "bg-primary/15 border-primary/40 text-primary shadow-[0_0_15px_hsl(var(--primary)/0.2)]"
                  : "border-white/[0.06] text-muted-foreground hover:border-primary/20 hover:text-foreground"
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-5xl mx-auto"
        >
          {filteredSkills.map((skill, i) => (
            <SkillOrb key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* Total count */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-14"
        >
          <span className="text-xs font-mono text-muted-foreground/50">
            [ {filteredSkills.length} / {skills.length} SKILLS DISPLAYED ]
          </span>
        </motion.div>
      </div>
    </section>
  );
};
