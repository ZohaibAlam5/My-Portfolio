import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create particles
    const particles: HTMLDivElement[] = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute w-1 h-1 bg-primary rounded-full opacity-20';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      containerRef.current.appendChild(particle);
      particles.push(particle);

      // Animate particles
      gsap.to(particle, {
        y: -50,
        x: Math.random() * 100 - 50,
        opacity: 0,
        duration: Math.random() * 3 + 2,
        repeat: -1,
        delay: Math.random() * 2,
        ease: "none"
      });
    }

    // Code snippets floating
    const codeSnippets = [
      'const dev = "awesome";',
      'function magic() { return true; }',
      'npm install creativity',
      'git commit -m "Dreams"',
      'React.useEffect(() => {});',
      'async/await paradise',
      'TypeScript = ❤️'
    ];

    codeSnippets.forEach((code, index) => {
      const codeElement = document.createElement('div');
      codeElement.className = 'absolute text-xs font-mono text-accent opacity-10 pointer-events-none';
      codeElement.textContent = code;
      codeElement.style.left = Math.random() * 80 + 10 + '%';
      codeElement.style.top = Math.random() * 80 + 10 + '%';
      
      containerRef.current?.appendChild(codeElement);

      gsap.to(codeElement, {
        y: -100,
        x: Math.random() * 50 - 25,
        rotation: Math.random() * 20 - 10,
        opacity: 0,
        duration: Math.random() * 5 + 3,
        repeat: -1,
        delay: index * 0.5,
        ease: "none"
      });
    });

    const container = containerRef.current;
    return () => {
      particles.forEach(particle => particle.remove());
      container?.querySelectorAll('div').forEach(el => el.remove());
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="particles-bg fixed inset-0 overflow-hidden pointer-events-none z-0"
    />
  );
};