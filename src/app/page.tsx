"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleBackground } from "@/components/portfolio/particlebg";
import { Navigation } from "@/components/portfolio/navigation";
import { HeroSection } from "@/components/portfolio/herosection";
import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect";
import { useScroll, useTransform } from "framer-motion";
import { AboutSection } from "@/components/portfolio/aboutme";
import { ProjectsSection } from "@/components/portfolio/projects";
import { SkillsSection } from "@/components/portfolio/skills";
import { ContactSection } from "@/components/portfolio/contact";
import { SectionReveal, CinematicReveal } from "@/components/portfolio/section-reveal";
import { AmbientBackground } from "@/components/portfolio/ambient-bg";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const { scrollYProgress } = useScroll();

  // map scroll progress — fully drawn by end of Skills section
  const path1 = useTransform(scrollYProgress, [0, 0.82], [0, 1]);
  const path2 = useTransform(scrollYProgress, [0, 0.82], [0, 1]);
  const path3 = useTransform(scrollYProgress, [0, 0.82], [0, 1]);
  const path4 = useTransform(scrollYProgress, [0, 0.82], [0, 1]);
  const path5 = useTransform(scrollYProgress, [0, 0.82], [0, 1]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ParticleBackground />
      <AmbientBackground />

      {/* Gemini Effect — fixed background, centered on screen */}
      <div className="fixed inset-0 w-screen h-screen z-0 pointer-events-none">
        <GoogleGeminiEffect
          pathLengths={[path1, path2, path3, path4, path5]}
          title=""
          description=""
        />
      </div>

      <Navigation />
      <HeroSection />

      {/* ── Transition: Hero → About ── */}
      <SectionReveal direction="up" />

      {/* About Section */}
      <CinematicReveal>
        <AboutSection />
      </CinematicReveal>

      {/* ── Transition: About → Projects ── */}
      <SectionReveal direction="split" />

      {/* Projects Section */}
      <CinematicReveal>
        <ProjectsSection />
      </CinematicReveal>

      {/* ── Transition: Projects → Skills ── */}
      <SectionReveal direction="down" />

      {/* Skills Section */}
      <CinematicReveal>
        <SkillsSection />
      </CinematicReveal>

      {/* ── Transition: Skills → Contact ── */}
      <SectionReveal direction="up" />

      {/* Contact & Footer */}
      <ContactSection />
    </div>
  );
};

export default Index;
