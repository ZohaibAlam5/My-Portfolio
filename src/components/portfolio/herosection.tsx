"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ArrowDown, Mail } from "lucide-react";
import { IconBrandFacebook, IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { FloatingDock } from "@/components/ui/floating-dock";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

/* ═══════════════════════════════════════════
   ANIMATED PROFILE PICTURE — AR holographic frame
   ═══════════════════════════════════════════ */
const ProfileAvatar = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotX = useSpring(0, { stiffness: 80, damping: 20 });
  const rotY = useSpring(0, { stiffness: 80, damping: 20 });

  const handleMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      rotY.set(x * 25);
      rotX.set(-y * 25);
    },
    [rotX, rotY]
  );

  const handleLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
      // TIGHTENED MARGIN: Exactly enough to clear the 40px (-inset-10) rings, no wasted space
      className="flex justify-center my-8 md:my-10"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onTouchMove={handleMove}
        onTouchEnd={handleLeave}
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
        className="relative"
      >
        {/* Outer rotating conic ring */}
        <div className="absolute -inset-3 md:-inset-4 rounded-full ar-focus-ring" />

        {/* Pulsing glow behind avatar */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-6 md:-inset-10 rounded-full"
          style={{
            background:
              "radial-gradient(circle, hsl(var(--primary) / 0.2) 0%, transparent 70%)",
          }}
        />

        {/* Orbiting ring 1 */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-5 md:-inset-7 rounded-full border border-primary/15"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(65deg)" }}
        />

        {/* Orbiting ring 2 */}
        <motion.div
          animate={{ rotateZ: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-8 md:-inset-10 rounded-full border border-accent/10"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(75deg) rotateY(20deg)" }}
        />

        {/* The actual image */}
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full overflow-hidden border-2 border-primary/30">
          <img
            src="/photo.jpg"
            alt="Profile"
            className="w-full h-full object-cover"
          />
          {/* AR scan bar effect */}
          <div className="absolute inset-0 ar-scan-bar" />
          {/* Holographic shimmer */}
          <div className="absolute inset-0 holo-shimmer" />
        </div>

        {/* Floating data tags */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-14 md:-right-20 top-1/2 -translate-y-1/2 px-2 py-1 rounded border border-primary/20 bg-card/80 backdrop-blur-sm text-[9px] md:text-[10px] font-mono text-primary/70 hidden sm:block"
          style={{ transform: "translateZ(30px)" }}
        >
          ID:VERIFIED
        </motion.div>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -left-14 md:-left-20 top-1/2 -translate-y-1/2 px-2 py-1 rounded border border-accent/20 bg-card/80 backdrop-blur-sm text-[9px] md:text-[10px] font-mono text-accent/70 hidden sm:block"
          style={{ transform: "translateZ(20px)" }}
        >
          5+ YRS EXP
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════════
   HOLOGRAPHIC BACKGROUND SCENE
   ═══════════════════════════════════════════ */
const HolographicBg = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bgRotX = useSpring(0, { stiffness: 20, damping: 30 });
  const bgRotY = useSpring(0, { stiffness: 20, damping: 30 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      bgRotY.set(((e.clientX - cx) / cx) * 6);
      bgRotX.set(-((e.clientY - cy) / cy) * 6);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY, bgRotX, bgRotY]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ perspective: "1200px" }}>
      <motion.div
        style={{ rotateX: bgRotX, rotateY: bgRotY, transformStyle: "preserve-3d" }}
        className="absolute inset-0"
      >
        {/* Hexagon wireframes */}
        {[
          { size: 500, dur: 40, op: 0.12, dash: "none" },
          { size: 400, dur: 30, op: 0.08, dash: "10 5" },
          { size: 600, dur: 50, op: 0.06, dash: "none" },
        ].map((hex, i) => (
          <motion.div
            key={i}
            animate={{ rotateZ: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: hex.dur, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <svg width={hex.size} height={hex.size} viewBox="0 0 200 200" className="w-full h-full">
              <polygon
                points="100,5 185,50 185,150 100,195 15,150 15,50"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="0.4"
                opacity={hex.op}
                strokeDasharray={hex.dash}
              />
            </svg>
          </motion.div>
        ))}

        {/* 3D tilted rings */}
        {[
          { w: "w-[350px] md:w-[550px]", h: "h-[350px] md:h-[550px]", rx: 70, dur: 14, color: "--primary", op: 0.15 },
          { w: "w-[380px] md:w-[600px]", h: "h-[380px] md:h-[600px]", rx: -50, dur: 20, color: "--secondary", op: 0.1 },
          { w: "w-[320px] md:w-[500px]", h: "h-[320px] md:h-[500px]", rx: 55, dur: 25, color: "--accent", op: 0.08 },
        ].map((ring, i) => (
          <motion.div
            key={`ring-${i}`}
            animate={{ rotateY: 360 }}
            transition={{ duration: ring.dur, repeat: Infinity, ease: "linear" }}
            className={`absolute ${ring.w} ${ring.h} rounded-full border top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
            style={{
              borderColor: `hsl(var(${ring.color}) / ${ring.op})`,
              transformStyle: "preserve-3d",
              transform: `rotateX(${ring.rx}deg)`,
            }}
          />
        ))}

        {/* Orbiting particles */}
        {[
          { dur: 7, size: "w-[400px] md:w-[580px] h-[400px] md:h-[580px]", color: "--primary" },
          { dur: 11, size: "w-[340px] md:w-[520px] h-[340px] md:h-[520px]", color: "--accent" },
          { dur: 16, size: "w-[450px] md:w-[640px] h-[450px] md:h-[640px]", color: "--secondary" },
        ].map((orb, i) => (
          <motion.div
            key={`p-${i}`}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: orb.dur, repeat: Infinity, ease: "linear" }}
            className={`absolute ${orb.size} top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
          >
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
              style={{
                backgroundColor: `hsl(var(${orb.color}))`,
                boxShadow: `0 0 12px 4px hsl(var(${orb.color}) / 0.6)`,
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   3D FLOATING WIREFRAME SHAPES — ambient hero bg
   ═══════════════════════════════════════════ */
const WireframeShapes = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ perspective: "1000px" }}>
    {/* Rotating wireframe cube — top-left area */}
    <motion.div
      animate={{ rotateX: 360, rotateY: 360, rotateZ: 180 }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-[12%] left-[8%] sm:left-[12%]"
      style={{ transformStyle: "preserve-3d" }}
    >
      {[
        { transform: "translateZ(30px)" },
        { transform: "rotateY(180deg) translateZ(30px)" },
        { transform: "rotateY(90deg) translateZ(30px)" },
        { transform: "rotateY(-90deg) translateZ(30px)" },
        { transform: "rotateX(90deg) translateZ(30px)" },
        { transform: "rotateX(-90deg) translateZ(30px)" },
      ].map((face, i) => (
        <div
          key={i}
          className="absolute rounded-sm"
          style={{
            width: 60,
            height: 60,
            top: -30,
            left: -30,
            ...face,
            border: "1px solid hsl(var(--primary) / 0.12)",
            backfaceVisibility: "visible",
          }}
        />
      ))}
    </motion.div>

    {/* Rotating wireframe octahedron (diamond) — top-right */}
    <motion.div
      animate={{ rotateY: 360, rotateX: 180 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-[18%] right-[10%] sm:right-[15%]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <svg width="50" height="50" viewBox="0 0 100 100" className="opacity-[0.12]">
        <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="hsl(var(--accent))" strokeWidth="1" />
        <line x1="50" y1="5" x2="50" y2="95" stroke="hsl(var(--accent))" strokeWidth="0.5" />
        <line x1="5" y1="50" x2="95" y2="50" stroke="hsl(var(--accent))" strokeWidth="0.5" />
      </svg>
    </motion.div>

    {/* Spinning triangle — bottom-left */}
    <motion.div
      animate={{ rotateZ: -360, rotateX: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-[20%] left-[6%] sm:left-[10%]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <svg width="45" height="45" viewBox="0 0 100 100" className="opacity-[0.1]">
        <polygon points="50,10 90,85 10,85" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1.2" />
      </svg>
    </motion.div>

    {/* Double rotating rings — center-left */}
    <motion.div
      animate={{ rotateY: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute top-[40%] left-[3%] w-20 h-20 rounded-full border border-primary/[0.07]"
      style={{ transformStyle: "preserve-3d", transform: "rotateX(70deg)" }}
    />
    <motion.div
      animate={{ rotateY: -360 }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      className="absolute top-[55%] right-[5%] w-16 h-16 rounded-full border border-accent/[0.08]"
      style={{ transformStyle: "preserve-3d", transform: "rotateX(60deg) rotateZ(30deg)" }}
    />

    {/* Floating dots that orbit slowly */}
    {[
      { x: "20%", y: "30%", dur: 6, color: "--primary" },
      { x: "75%", y: "25%", dur: 8, color: "--accent" },
      { x: "85%", y: "65%", dur: 5, color: "--secondary" },
      { x: "15%", y: "60%", dur: 7, color: "--primary" },
    ].map((dot, i) => (
      <motion.div
        key={`dot-${i}`}
        className="absolute w-1 h-1 rounded-full"
        style={{
          left: dot.x,
          top: dot.y,
          backgroundColor: `hsl(var(${dot.color}))`,
          boxShadow: `0 0 6px hsl(var(${dot.color}) / 0.5)`,
        }}
        animate={{ y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: dot.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
      />
    ))}
  </div>
);

/* ═══════════════════════════════════════════
   HUD DATA STRIPS
   ═══════════════════════════════════════════ */
const HudStrip = ({ side, items }: { side: "left" | "right"; items: string[] }) => (
  <motion.div
    initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1, delay: 2.5 }}
    className={`absolute top-1/2 -translate-y-1/2 ${
      side === "left" ? "left-4 md:left-8" : "right-4 md:right-8"
    } hidden lg:flex flex-col gap-3 text-[10px] font-mono uppercase tracking-widest 
    text-cyan-400`} // 1. CHANGED: Now uses Tailwind's cyan-400
  >
    {items.map((item, i) => (
      <motion.span
        key={item}
        animate={{ 
          opacity: [0.5, 1, 0.5],
          textShadow: [
            "0 0 2px transparent", 
            "0 0 8px #22d3ee", // 2. CHANGED: HEX code for cyan-400 glow
            "0 0 2px transparent"
          ]
        }}
        transition={{ duration: 2 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {item}
      </motion.span>
    ))}
  </motion.div>
);
/* ═══════════════════════════════════════════
   TYPEWRITER — fixed with useRef to avoid stale closure
   ═══════════════════════════════════════════ */
const TypeWriter = ({ words, className }: { words: string[]; className?: string }) => {
  const [display, setDisplay] = useState("");
  const stateRef = useRef({ wordIdx: 0, charIdx: 0, deleting: false, pauseUntil: 0 });

  useEffect(() => {
    let raf: number;
    let lastTime = 0;

    const tick = (time: number) => {
      const s = stateRef.current;
      const word = words[s.wordIdx];
      const speed = s.deleting ? 35 : 70;

      if (time < s.pauseUntil) {
        raf = requestAnimationFrame(tick);
        return;
      }

      if (time - lastTime < speed) {
        raf = requestAnimationFrame(tick);
        return;
      }
      lastTime = time;

      if (!s.deleting) {
        s.charIdx++;
        setDisplay(word.slice(0, s.charIdx));
        if (s.charIdx === word.length) {
          s.deleting = true;
          s.pauseUntil = time + 1800;
        }
      } else {
        s.charIdx--;
        setDisplay(word.slice(0, s.charIdx));
        if (s.charIdx === 0) {
          s.deleting = false;
          s.wordIdx = (s.wordIdx + 1) % words.length;
          s.pauseUntil = time + 300;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [words]);

  return (
    <span className={className}>
      {display}
      <span className="typing-cursor" />
    </span>
  );
};

/* ═══════════════════════════════════════════
   MAIN HERO SECTION
   ═══════════════════════════════════════════ */
export const HeroSection = () => {
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, {
      boxShadow: "0 0 30px hsl(var(--primary) / 0.8)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
  }, []);

  const scrollToAbout = () => scrollTo("#about", { offset: -40 });

  const socialLinks = [
    { title: "GitHub", icon: <IconBrandGithub className="h-6 w-6" />, href: "https://github.com/ZohaibAlam5" },
    { title: "LinkedIn", icon: <IconBrandLinkedin className="h-6 w-6" />, href: "https://www.linkedin.com/in/zohaib-alam-0231592b5?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
    { title: "Email", icon: <Mail className="h-6 w-6" />, href: "mailto:zohaibdeveloper555@gmail.com" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background scanlines"
    >
      {/* VR grid floor */}
      <div className="absolute inset-0 vr-grid opacity-40" />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, hsl(var(--background)) 70%)",
        }}
      />

      {/* 3D Holographic Background */}
      <HolographicBg />

      {/* 3D Wireframe Shapes */}
      <WireframeShapes />

{/* ── LEFT WATERFALL (MIRRORED) ── */}
      <div className="absolute left-0 top-0 bottom-0 w-full lg:w-[40%] pointer-events-none opacity-50 lg:opacity-85 transition-opacity duration-1000 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/40 to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
        {/* CHANGED: Reverted to mix-blend-overlay to keep the darks truly dark */}
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />

        <video
          autoPlay
          loop
          muted
          playsInline
          // CHANGED: Removed brightness, cranked contrast to 150 (or contrast-[1.2] if 150 is too harsh)
          className="w-full h-full object-cover scale-x-[-1] contrast-150"
          src="/waterfall.mp4" 
        />
      </div>

{/* ── RIGHT WATERFALL (STANDARD) ── */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[40%] pointer-events-none opacity-50 lg:opacity-85 transition-opacity duration-1000 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/40 to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
        {/* CHANGED: Reverted to mix-blend-overlay */}
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />

        <video
          autoPlay
          loop
          muted
          playsInline
          // CHANGED: Removed brightness, cranked contrast
          className="w-full h-full object-cover contrast-150"
          src="/waterfall.mp4" 
        />
      </div>

      {/* HUD Side Strips */}
      <HudStrip side="left" items={["SYS:ONLINE", "PYTHON 3.12", "DJANGO 5.0", "TF 2.16"]} />
      <HudStrip side="right" items={["LAT: 37.77", "LNG: -122.41", "UPTIME: 99.9%", "STATUS: OK"]} />

      {/* ── MAIN CONTENT (CENTERED) ── */}
      <div className="relative z-20 text-center px-4 sm:px-6 max-w-3xl w-full pt-16 sm:pt-8 lg:pt-2">
        
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mb-4 lg:mb-2"
        >
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[10px] sm:text-xs text-primary font-mono bg-background/80 backdrop-blur-md">
            <motion.div
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]"
            />
            AVAILABLE FOR WORK
          </div>
        </motion.div>

        {/* Animated Profile Picture */}
        <ProfileAvatar />

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold mt-4 lg:mt-6 mb-2 drop-shadow-lg"
          style={{
            background: "linear-gradient(270deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--secondary)), hsl(var(--primary)))",
            backgroundSize: "300% 100%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "name-color-shift 5s ease-in-out infinite",
          }}
        >
          Zohaib Alam
        </motion.h1>

        {/* Typing role with HUD box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex justify-center mb-4 lg:mb-3"
        >
          <div className="relative px-4 sm:px-6 py-2 lg:py-1.5 border border-white/[0.06] rounded-lg bg-background/60 backdrop-blur-md">
            <div className="hud-corner hud-corner-tl" />
            <div className="hud-corner hud-corner-tr" />
            <div className="hud-corner hud-corner-bl" />
            <div className="hud-corner hud-corner-br" />
            <p className="text-sm sm:text-base md:text-xl font-mono text-muted-foreground tracking-wider">
              {">> "}
              <TypeWriter
                words={[
                  "Python Developer",
                  "AI Enthusiast",
                  "Full Stack Engineer",
                  "Problem Solver",
                ]}
                className="text-primary"
              />
            </p>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl mx-auto mb-6 lg:mb-4 leading-relaxed px-2 bg-background/40 backdrop-blur-sm rounded-lg py-2"
        >
          Building high-performance systems, AI-powered applications, and
          crafting digital experiences that push boundaries.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-5 lg:mb-4 px-4"
        >
          <Button
            ref={ctaRef}
            size="lg"
            className="w-full sm:w-auto bg-primary hover:bg-primary/80 text-primary-foreground px-6 sm:px-8 py-5 sm:py-5 lg:py-4 text-sm sm:text-base rounded-full transition-all duration-300 hover:scale-105 font-mono"
            onClick={scrollToAbout}
          >
            EXPLORE.work()
            <ArrowDown className="ml-2 h-4 w-4 sm:h-5 sm:w-5 animate-bounce" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground px-6 sm:px-8 py-5 sm:py-5 lg:py-4 text-sm sm:text-base rounded-full transition-all duration-300 hover:scale-105 font-mono bg-background/50 backdrop-blur-md"
            onClick={() => scrollTo("#contact", { offset: -40 })}
          >
            INIT.contact()
          </Button>
        </motion.div>

        {/* Social Dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.2 }}
          className="flex justify-center mb-4 lg:mb-2"
        >
          <FloatingDock items={socialLinks} desktopClassName="" mobileClassName="" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.5 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[9px] font-mono text-muted-foreground/40 uppercase tracking-[0.3em]">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-muted-foreground/40 cursor-pointer"
            onClick={scrollToAbout}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};