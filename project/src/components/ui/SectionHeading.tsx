import { motion } from 'framer-motion';
import { useRef, useEffect, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string | ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      onEnter: () => setIsInView(true),
      once: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div ref={ref} className={`${alignmentClasses[align]} max-w-3xl ${className}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span className="w-12 h-px bg-gradient-to-r from-accent-cyan to-transparent" />
          <span className="font-body text-sm tracking-[0.2em] uppercase text-accent-cyan">
            {label}
          </span>
          <span className="w-12 h-px bg-gradient-to-l from-accent-cyan to-transparent" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-dark-300">
          {title}
        </span>
      </motion.h2>
      {description && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-body text-lg text-dark-300 leading-relaxed"
        >
          {description}
        </motion.div>
      )}
    </div>
  );
}
