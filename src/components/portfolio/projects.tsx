"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  IconExternalLink,
  IconBrandGithub,
  IconPlayerPlay,
  IconX,
} from "@tabler/icons-react";

/* ═══════════ TYPES ═══════════ */
interface Project {
  title: string;
  description: string;
  videoUrl?: string;       // YouTube embed URL or local video path
  thumbnail?: string;      // fallback image if no video
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

/* ═══════════ PROJECT DATA — EDIT THIS ARRAY ═══════════ */
const projects: Project[] = [
  {
    title: "AI Chat Assistant",
    description:
      "A conversational AI chatbot built with OpenAI Agents SDK and Next.js. Features real-time streaming responses, context memory, and a futuristic UI.",
    videoUrl: "",
    thumbnail: "",
    tags: ["Next.js", "OpenAI SDK", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Data Analytics Dashboard",
    description:
      "Interactive dashboard for visualizing large datasets using Pandas and React. Supports CSV/Excel import, real-time charts, and exportable reports.",
    videoUrl: "",
    thumbnail: "",
    tags: ["Python", "Pandas", "React", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce with Sanity CMS as headless backend. Features product management, cart, Stripe payments, and responsive design.",
    videoUrl: "",
    thumbnail: "",
    tags: ["Next.js", "Sanity CMS", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Web Scraping Automation",
    description:
      "Automated web scraping tool built with Selenium and Python. Extracts, transforms, and loads data into structured formats for analysis.",
    videoUrl: "",
    thumbnail: "",
    tags: ["Python", "Selenium", "Pandas", "Automation"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

/* ═══════════ VIDEO MODAL ═══════════ */
const VideoModal = ({
  videoUrl,
  onClose,
}: {
  videoUrl: string;
  onClose: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative w-[90vw] max-w-4xl aspect-video rounded-2xl overflow-hidden border border-white/[0.1] shadow-[0_0_60px_hsl(var(--primary)/0.3)]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/80 border border-white/[0.1] text-foreground hover:text-primary transition-colors"
      >
        <IconX className="h-5 w-5" />
      </button>
      <iframe
        src={videoUrl}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Project Video"
      />
    </motion.div>
  </motion.div>
);

/* ═══════════ 3D PROJECT CARD ═══════════ */
const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltX(-y * 12);
    setTiltY(x * 12);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
  };

  const isFromLeft = index % 2 === 0;

  return (
    <>
      {/* Outer wrapper for scroll entrance animation */}
      <motion.div
        initial={{ opacity: 0, x: isFromLeft ? -80 : 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
        style={{ perspective: "1000px" }}
      >
      {/* Inner card with 3D tilt on hover */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tiltX, rotateY: tiltY }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="group relative rounded-2xl border border-white/[0.06] bg-card/80 overflow-hidden hover:border-primary/30 transition-colors duration-500 gpu-layer"
      >
        {/* Video / Thumbnail Area */}
        <div className="relative aspect-video bg-background/50 overflow-hidden">
          {/* Gradient placeholder when no video/thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />

          {/* Scan line effect */}
          <motion.div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent pointer-events-none"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />

          {/* Play button — only if video URL exists */}
          {project.videoUrl && (
            <motion.button
              onClick={() => setShowVideo(true)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="absolute inset-0 flex items-center justify-center z-10"
            >
              <div className="p-4 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm group-hover:bg-primary/30 group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] transition-all duration-300">
                <IconPlayerPlay className="h-8 w-8 text-primary" />
              </div>
            </motion.button>
          )}

          {/* Project number badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-background/70 border border-white/[0.08] backdrop-blur-sm text-[10px] font-mono text-primary">
            PROJECT_{String(index + 1).padStart(2, "0")}
          </div>
        </div>

        {/* Info section */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-[10px] font-mono rounded-full border border-primary/20 bg-primary/5 text-primary"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-semibold hover:bg-primary/20 hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] transition-all duration-300"
              >
                <IconExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/[0.08] text-muted-foreground text-xs font-semibold hover:border-primary/30 hover:text-primary transition-all duration-300"
              >
                <IconBrandGithub className="h-3.5 w-3.5" />
                Source
              </motion.a>
            )}
          </div>
        </div>

        {/* HUD corners */}
        {/* Hover glow effect */}
        <motion.div
          animate={{ opacity: tiltX !== 0 || tiltY !== 0 ? 0.15 : 0 }}
          className="absolute inset-0 pointer-events-none rounded-2xl"
          style={{
            background: "radial-gradient(circle at 50% 50%, hsl(var(--primary)), transparent 70%)",
          }}
        />

        {/* HUD corners */}
        <div className="hud-corner hud-corner-tl" />
        <div className="hud-corner hud-corner-tr" />
        <div className="hud-corner hud-corner-bl" />
        <div className="hud-corner hud-corner-br" />
      </motion.div>
      </motion.div>

      {/* Video Modal */}
      {showVideo && project.videoUrl && (
        <VideoModal
          videoUrl={project.videoUrl}
          onClose={() => setShowVideo(false)}
        />
      )}
    </>
  );
};

/* ═══════════ MAIN COMPONENT ═══════════ */
export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden py-14 md:py-20 bg-background/80 scroll-isolate"
    >
      {/* Parallax grid bg */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-[0.025] gpu-layer"
      >
        <div
          className="w-full h-[120%]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </motion.div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-mono text-primary mb-6"
          >
            FEATURED_WORK
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold gradient-text mb-4"
          >
            Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >
            A collection of projects that showcase my skills in building
            real-world applications.
          </motion.p>
        </motion.div>

        {/* Project grid — auto adjusts to number of projects */}
        <div
          className={`grid gap-6 md:gap-8 max-w-6xl mx-auto ${
            projects.length === 1
              ? "grid-cols-1 max-w-2xl"
              : projects.length === 2
              ? "grid-cols-1 md:grid-cols-2 max-w-4xl"
              : projects.length === 3
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Bottom count indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <span className="text-xs font-mono text-muted-foreground/50">
            [ {projects.length} PROJECTS LOADED ]
          </span>
        </motion.div>
      </div>
    </section>
  );
};
