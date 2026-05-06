import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  split?: boolean;
  gradient?: boolean;
}

export const AnimatedText = ({ 
  text, 
  className, 
  delay = 0, 
  split = false,
  gradient = false 
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current || !split) return;

    const chars = textRef.current.querySelectorAll('.char');
    
    gsap.fromTo(chars, 
      { 
        opacity: 0, 
        y: 50,
        rotationX: -90 
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.6,
        stagger: 0.05,
        delay,
        ease: "back.out(1.7)"
      }
    );
  }, [split, delay]);

  if (split) {
    return (
      <div 
        ref={textRef}
        className={cn(
          "inline-block",
          gradient && "gradient-text",
          className
        )}
      >
        {text.split('').map((char, index) => (
          <span 
            key={index} 
            className="char inline-block"
            style={{ transformOrigin: '50% 50% -50px' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={cn(
        gradient && "gradient-text",
        className
      )}
    >
      {text}
    </motion.div>
  );
};