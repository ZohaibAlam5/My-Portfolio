"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Timeline } from "@/components/ui/timeline";
import {
  IconCode,
  IconSchool,
} from "@tabler/icons-react";

/* ═══════════ 3D TILT WRAPPER ═══════════ */
const Tilt3D = ({
  children,
  className = "",
  intensity = 10,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateX(-y * intensity);
    setRotateY(x * intensity);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ perspective: "800px", transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ═══════════ FLOATING 3D ELEMENT ═══════════ */
const FloatingShape = ({
  x,
  y,
  size,
  delay,
  color,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
  color: string;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y, perspective: "400px" }}
    animate={{ y: [0, -15, 0], rotateY: [0, 360] }}
    transition={{
      y: { duration: 4, delay, repeat: Infinity, ease: "easeInOut" },
      rotateY: { duration: 10, delay, repeat: Infinity, ease: "linear" },
    }}
  >
    <div
      className="rounded-lg border opacity-20"
      style={{
        width: size,
        height: size,
        borderColor: color,
        backgroundColor: `${color}08`,
      }}
    />
  </motion.div>
);

/* ═══════════ MAIN COMPONENT ═══════════ */
export const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const bio = {
    title: "About Me",
    description:
      "I am John Developer, a dedicated Python developer with over 5 years of experience in building scalable web applications, data pipelines, and AI models. Passionate about clean code, automation, and solving real-world problems with technology.",
  };

  const experienceData = [
    {
      title: "Senior Python Developer",
      content: (
        <div className="text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Tech Corp | 2022 - Present</p>
          <p>
            Led development of AI-powered recommendation system using TensorFlow
            and Django, improving user engagement by 30%.
          </p>
        </div>
      ),
    },
    {
      title: "Python Engineer",
      content: (
        <div className="text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Data Solutions | 2020 - 2022</p>
          <p>
            Built data pipelines with Pandas and Airflow, processing terabytes
            of data daily for analytics.
          </p>
        </div>
      ),
    },
    {
      title: "Junior Developer",
      content: (
        <div className="text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Startup Inc | 2018 - 2020</p>
          <p>
            Developed web apps with Flask and integrated ML models for
            predictive analytics.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex flex-col bg-card/40 overflow-hidden py-14 md:py-20 scroll-isolate"
    >
      {/* ── Floating 3D Shapes (ambient decoration) ── */}
      <FloatingShape x="5%" y="10%" size={24} delay={0} color="hsl(var(--primary))" />
      <FloatingShape x="90%" y="15%" size={18} delay={1.5} color="hsl(var(--secondary))" />
      <FloatingShape x="80%" y="60%" size={22} delay={3} color="hsl(var(--accent))" />
      <FloatingShape x="10%" y="70%" size={16} delay={2} color="hsl(var(--primary))" />
      <FloatingShape x="50%" y="5%" size={20} delay={4} color="hsl(var(--secondary))" />

      {/* ── Parallax dot grid ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-[0.03] gpu-layer"
      >
        <div
          className="w-full h-[120%]"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-4"
      >
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary mb-6"
          >
            WHO_AM_I
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold gradient-text mb-4"
          >
            About Me
          </motion.h2>
        </motion.div>

        {/* Bento Grid — Bio + Education with 3D tilt */}
        <BentoGrid className="max-w-5xl mx-auto mb-14">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2"
            style={{ perspective: "800px" }}
          >
            <Tilt3D className="h-full">
              <div className="relative h-full">
                <BentoGridItem
                  title={bio.title}
                  description={bio.description}
                  className="h-full"
                  icon={<IconCode className="h-6 w-6 text-primary" />}
                />
                <div className="hud-corner hud-corner-tl" />
                <div className="hud-corner hud-corner-tr" />
                <div className="hud-corner hud-corner-bl" />
                <div className="hud-corner hud-corner-br" />
              </div>
            </Tilt3D>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-1"
            style={{ perspective: "800px" }}
          >
            <Tilt3D className="h-full">
              <div className="relative h-full">
                <BentoGridItem
                  title="Education"
                  description="B.Sc. Computer Science from University of Tech (2014 - 2018). Specialized in AI and Software Engineering."
                  className="h-full"
                  icon={<IconSchool className="h-6 w-6 text-primary" />}
                />
                <div className="hud-corner hud-corner-tl" />
                <div className="hud-corner hud-corner-tr" />
                <div className="hud-corner hud-corner-bl" />
                <div className="hud-corner hud-corner-br" />
              </div>
            </Tilt3D>
          </motion.div>
        </BentoGrid>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
            Experience
          </h3>
          <Timeline data={experienceData} />
        </motion.div>
      </motion.div>
    </section>
  );
};
