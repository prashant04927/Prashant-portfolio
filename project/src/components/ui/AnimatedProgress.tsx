import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../utils';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedProgressProps {
  value: number;
  label: string;
  className?: string;
  color?: string;
  delay?: number;
}

export function AnimatedProgress({
  value,
  label,
  className = '',
  color = '#00f5ff',
  delay = 0,
}: AnimatedProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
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

  useEffect(() => {
    if (!isInView) return;

    const obj = { value: 0 };
    gsap.to(obj, {
      value,
      duration: 1.5,
      delay,
      ease: 'power3.out',
      onUpdate: () => {
        setDisplayValue(Math.round(obj.value));
      },
    });
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-body text-sm md:text-base text-dark-200">{label}</span>
        <span
          className="font-display font-bold text-lg"
          style={{ color }}
        >
          {displayValue}%
        </span>
      </div>
      <div className="relative h-2 bg-dark-800/50 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
            boxShadow: `0 0 10px ${color}40`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          style={{
            transform: 'translateX(-100%)',
            animation: isInView ? 'shimmer 2s ease-in-out infinite' : 'none',
            animationDelay: `${delay + 1.5}s`,
          }}
        />
      </div>
    </div>
  );
}
