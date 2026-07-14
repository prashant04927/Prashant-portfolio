import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  tiltMagnitude?: number;
  showGlow?: boolean;
}

export function GlassmorphicCard({
  children,
  className = '',
  glowColor = 'rgba(0, 245, 255, 0.15)',
  tiltMagnitude = 15,
  showGlow = true,
}: GlassmorphicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * tiltMagnitude;
    const rotateY = ((centerX - x) / centerX) * tiltMagnitude;

    setTransform({ rotateX: -rotateX, rotateY });
    setGlowPosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      ref={ref}
      className={cn(
        'relative rounded-2xl overflow-hidden',
        'bg-gradient-to-br from-white/[0.08] to-white/[0.02]',
        'border border-white/[0.1]',
        'backdrop-blur-xl',
        'transition-shadow duration-300',
        isHovered && 'shadow-[0_8px_32px_rgba(0,0,0,0.3)]',
        className
      )}
      style={{
        transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
    >
      {showGlow && (
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, ${glowColor}, transparent 60%)`,
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
